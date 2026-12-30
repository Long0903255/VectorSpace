/* VectorSpace Math (KaTeX) & Safe Markdown Renderer
   - Dynamically loads KaTeX (with graceful offline fallback so pages never break without internet)
   - Renders inline $...$ and display $$...$$ math in Lessons & AI Tutor chat bubbles
   - Safely formats Markdown (headings, bold, italic, code, lists) with full HTML escaping */
(function (global) {
  'use strict';

  const KATEX_CSS = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css';
  const KATEX_JS = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js';
  const KATEX_AUTO = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js';

  let loadPromise = null;
  let katexReady = false;
  const pendingRoots = new Set();

  function escapeHtmlSafe(str) {
    return String(str ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
      const s = document.createElement('script');
      s.src = src;
      s.defer = true;
      s.crossOrigin = 'anonymous';
      s.onload = () => resolve();
      s.onerror = () => reject(new Error('Failed to load ' + src));
      document.head.appendChild(s);
    });
  }

  function ensureKatex() {
    if (katexReady && typeof global.renderMathInElement === 'function') {
      return Promise.resolve(true);
    }
    if (loadPromise) return loadPromise;

    if (!document.querySelector(`link[href="${KATEX_CSS}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = KATEX_CSS;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    }

    loadPromise = loadScript(KATEX_JS)
      .then(() => loadScript(KATEX_AUTO))
      .then(() => {
        katexReady = typeof global.renderMathInElement === 'function';
        if (katexReady) {
          pendingRoots.forEach((el) => {
            if (document.contains(el)) applyKatex(el);
          });
          pendingRoots.clear();
        }
        return katexReady;
      })
      .catch(() => false);

    return loadPromise;
  }

  function applyKatex(root) {
    if (!root || typeof global.renderMathInElement !== 'function') return;
    try {
      global.renderMathInElement(root, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false,
        strict: false,
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option']
      });
    } catch {
      // Fallback to readable plain math text
    }
  }

  function renderIn(root = document.body) {
    if (!root) return;
    if (katexReady && typeof global.renderMathInElement === 'function') {
      applyKatex(root);
    } else {
      pendingRoots.add(root);
      ensureKatex();
    }
  }

  function renderMarkdown(rawText) {
    const src = String(rawText ?? '').replace(/\r\n/g, '\n');
    // Protect math segments ($$...$$ and $...$) from Markdown emphasis parsing
    const mathTokens = [];
    const masked = src.replace(/(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\n])+?\$)/g, (m) => {
      const idx = mathTokens.length;
      mathTokens.push(m);
      return `@@VSMATH${idx}@@`;
    });

    const lines = masked.split('\n');
    const out = [];
    let inUl = false;
    let inOl = false;

    const closeLists = () => {
      if (inUl) { out.push('</ul>'); inUl = false; }
      if (inOl) { out.push('</ol>'); inOl = false; }
    };

    const formatInline = (text) => {
      let s = escapeHtmlSafe(text);
      s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
      s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      s = s.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');
      s = s.replace(/@@VSMATH(\d+)@@/g, (_, i) => escapeHtmlSafe(mathTokens[Number(i)] || ''));
      return s;
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        closeLists();
        continue;
      }
      const hMatch = line.match(/^(#{1,4})\s+(.+)$/);
      if (hMatch) {
        closeLists();
        const level = Math.min(4, Math.max(3, hMatch[1].length + 2));
        out.push(`<h${level} class="ai-md-h">${formatInline(hMatch[2])}</h${level}>`);
        continue;
      }
      const ulMatch = line.match(/^[-*•]\s+(.+)$/);
      if (ulMatch) {
        if (inOl) { out.push('</ol>'); inOl = false; }
        if (!inUl) { out.push('<ul class="ai-md-list">'); inUl = true; }
        out.push(`<li>${formatInline(ulMatch[1])}</li>`);
        continue;
      }
      const olMatch = line.match(/^\d+[.)]\s+(.+)$/);
      if (olMatch) {
        if (inUl) { out.push('</ul>'); inUl = false; }
        if (!inOl) { out.push('<ol class="ai-md-list">'); inOl = true; }
        out.push(`<li>${formatInline(olMatch[1])}</li>`);
        continue;
      }
      closeLists();
      out.push(`<p>${formatInline(line)}</p>`);
    }
    closeLists();
    return out.join('');
  }

  // Kick off background KaTeX preload immediately
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => ensureKatex(), { once: true });
    } else {
      ensureKatex();
    }
  }

  global.VSMath = {
    ensureKatex,
    renderIn,
    renderMarkdown,
    isReady: () => katexReady
  };
})(window);
