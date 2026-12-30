'use strict';

/* VectorSpace Curriculum RAG Engine
   - Loads & chunks all 13 chapters directly from web/study-data.js, web/study-enrichment.js, web/thinking-data.js
   - Builds TF-IDF inverted index for fast, deterministic, zero-hallucination retrieval
   - Returns exact source citations (Chapter, Section, Source Type) without fabricating slide/page numbers */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

function normalizeText(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(str) {
  const stop = new Set([
    'la', 'cua', 'va', 'cac', 'cho', 'khi', 'nay', 'nhu', 'the', 'nao',
    'voi', 'mot', 'nhung', 'trong', 'tai', 'sao', 'em', 'toi', 'ban', 'co', 'khong', 'duoc'
  ]);
  return normalizeText(str)
    .split(' ')
    .filter((w) => w.length >= 2 && !stop.has(w));
}

function loadCurriculumData(webDir) {
  const sandbox = { window: {}, globalThis: {} };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  const ctx = vm.createContext(sandbox);

  const runFile = (name) => {
    const full = path.join(webDir, name);
    if (!fs.existsSync(full)) return;
    const code = fs.readFileSync(full, 'utf8');
    // Expose top-level const studyChapters onto sandbox
    const wrapped = name === 'study-data.js'
      ? code.replace(/^const\s+studyChapters\s*=/m, 'window.studyChapters =')
      : code;
    vm.runInContext(wrapped, ctx, { filename: name });
  };

  runFile('study-data.js');
  runFile('study-enrichment.js');
  runFile('thinking-data.js');

  return {
    chapters: Array.isArray(sandbox.studyChapters) ? sandbox.studyChapters : [],
    enrichment: sandbox.VSStudyEnrichment || {},
    thinking: sandbox.VSThinkingData || {}
  };
}

class CurriculumRAG {
  constructor(webDir) {
    this.chunks = [];
    this.df = new Map();
    this.loadAndIndex(webDir);
  }

  loadAndIndex(webDir) {
    const { chapters, enrichment, thinking } = loadCurriculumData(webDir);
    const chunks = [];

    chapters.forEach((ch, idx) => {
      const chNum = idx + 1;
      const chLabel = `Chương ${String(chNum).padStart(2, '0')}: ${ch.title}`;
      const enrich = enrichment[ch.id] || {};
      const think = thinking[ch.id] || {};

      const pushChunk = (section, sourceType, text) => {
        const clean = String(text || '').trim();
        if (clean.length < 15) return;
        const tokens = tokenize(`${ch.title} ${section} ${clean}`);
        chunks.push({
          id: `${ch.id}#${chunks.length}`,
          chapterId: ch.id,
          chapter: chLabel,
          section,
          sourceType,
          text: clean.slice(0, 950),
          tokens
        });
      };

      // 1. Original slide content from study-data.js (grouped by section/subsection)
      let currentSec = 'Nội dung bài giảng gốc';
      let buffer = [];
      const flush = () => {
        if (buffer.length) {
          pushChunk(currentSec, 'Giáo trình gốc', buffer.join('\n'));
          buffer = [];
        }
      };
      for (const item of ch.content || []) {
        if (item.type === 'section' || item.type === 'subsection') {
          flush();
          currentSec = item.text;
        } else if (item.type === 'paragraph' || item.type === 'formula' || item.type === 'example') {
          buffer.push(item.text);
          if (buffer.join('\n').length > 650) flush();
        }
      }
      flush();

      // 2. Definitions & Formula Examples from study-enrichment.js
      if (enrich.definitions?.length) {
        pushChunk('Định nghĩa trọng tâm', 'Giáo trình gốc', enrich.definitions.join('\n'));
      }
      if (enrich.formulaExamples?.length) {
        pushChunk(
          'Ví dụ minh họa & Trực giác hình học',
          'Giải thích bản chất',
          enrich.formulaExamples.map((e) => `${e.example} (${e.geometry})`).join('\n')
        );
      }

      // 3. Thinking-Based Pedagogy (Parts A–G) from thinking-data.js
      if (think.thinkFirst) {
        pushChunk(
          'Phần A · Khởi động tư duy',
          'Tư duy & Giải thích',
          `${think.thinkFirst.question}\nGợi ý: ${think.thinkFirst.hint}\nKhám phá: ${think.thinkFirst.discovery}`
        );
      }
      if (think.thinkingProcess) {
        pushChunk(
          'Phần B · Quy trình suy luận',
          'Tư duy & Giải thích',
          `${think.thinkingProcess.problem}\n` +
          think.thinkingProcess.steps.map((s) => `${s.title}: ${s.detail}`).join('\n')
        );
      }
      if (think.coreKnowledge) {
        pushChunk(
          'Phần C · Kiến thức cốt lõi & Bản chất',
          'Giải thích bản chất',
          `Cần nhớ: ${think.coreKnowledge.mustRemember.join(' ')}\nBản chất: ${think.coreKnowledge.mustUnderstand}`
        );
      }
      if (think.realWorldDeep?.length) {
        pushChunk(
          'Phần E · Ứng dụng thực tế AI / CNTT',
          'Kiến thức mở rộng',
          think.realWorldDeep.map((r) => `[${r.domain}] ${r.title}: ${r.explanation}`).join('\n')
        );
      }
      if (think.summaryDeep) {
        pushChunk(
          'Phần G · Tổng kết & Lỗi thường gặp',
          'Tư duy & Giải thích',
          `${think.summaryDeep.coreTakeaway}\nLỗi thường gặp: ${think.summaryDeep.commonMistakes.join(' ')}`
        );
      }
    });

    // Build IDF table
    const df = new Map();
    for (const c of chunks) {
      const uniq = new Set(c.tokens);
      for (const tok of uniq) df.set(tok, (df.get(tok) || 0) + 1);
    }

    this.chunks = chunks;
    this.df = df;
  }

  retrieve(query, lessonContext = {}, topK = 5) {
    const qTokens = tokenize(`${query} ${lessonContext.activeSection || ''}`);
    const N = Math.max(1, this.chunks.length);
    const activeChapterId = lessonContext.chapterId || '';

    const scored = this.chunks.map((chunk) => {
      const tf = new Map();
      for (const t of chunk.tokens) tf.set(t, (tf.get(t) || 0) + 1);

      let score = 0;
      for (const qt of qTokens) {
        const freq = tf.get(qt) || 0;
        if (freq > 0) {
          const idf = Math.log(1 + N / (1 + (this.df.get(qt) || 1)));
          score += (1 + Math.log(freq)) * idf;
        }
      }

      // Normalize slightly for length and prioritize current chapter context
      score = score / Math.sqrt(Math.max(12, chunk.tokens.length));
      if (activeChapterId && chunk.chapterId === activeChapterId) {
        score = score * 1.85 + 0.35;
      }

      return { chunk, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const top = scored.filter((x) => x.score > 0.12).slice(0, topK);

    // Ensure at least 2 chunks from active chapter if student asked a short context-dependent question like "vì sao cần hệ số?"
    if (activeChapterId && top.length < 2) {
      const fallback = this.chunks
        .filter((c) => c.chapterId === activeChapterId && !top.some((t) => t.chunk.id === c.id))
        .slice(0, 2 - top.length)
        .map((chunk) => ({ chunk, score: 0.25 }));
      top.push(...fallback);
    }

    return top.map((x) => x.chunk);
  }
}

module.exports = { CurriculumRAG };
