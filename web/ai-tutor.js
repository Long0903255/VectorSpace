/* VectorSpace Floating Draggable AI Tutor (Context-Aware + 4 Pedagogical Modes + Real API / Transparent Offline RAG Fallback) */
(function (global) {
  'use strict';

  const POS_KEY = 'vs-ai-tutor-pos';
  const HIST_KEY = 'vs-ai-tutor-history';
  const MODE_KEY = 'vs-ai-tutor-mode';
  const FAB_SIZE = 58;
  const MARGIN = 12;

  const MODES = [
    { id: 'socratic', label: 'Gợi mở tư duy', desc: 'Đặt câu hỏi dẫn dắt theo phương pháp Socrates' },
    { id: 'qa', label: 'Hỏi đáp', desc: 'Trả lời trực tiếp, chuẩn học thuật kèm nguồn giáo trình' },
    { id: 'eli5', label: 'Dễ hiểu', desc: 'Giải thích trực quan từ cơ bản đến công thức' },
    { id: 'practice', label: 'Luyện tập', desc: 'Tạo bài tập tư duy & nhận xét lời giải của bạn' }
  ];

  const ROBOT_SVG = `<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <line x1="18" y1="5" x2="18" y2="9.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="18" cy="4.2" r="2.2" fill="currentColor"/>
    <rect x="6.5" y="9.5" width="23" height="17.5" rx="7.5" stroke="currentColor" stroke-width="2.2" fill="rgba(255,255,255,0.12)"/>
    <circle cx="13.5" cy="17.5" r="2.3" fill="currentColor"/>
    <circle cx="22.5" cy="17.5" r="2.3" fill="currentColor"/>
    <path d="M13.5 22.6C15.1 24.1 20.9 24.1 22.5 22.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    <line x1="3.5" y1="18" x2="6.5" y2="18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="29.5" y1="18" x2="32.5" y2="18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`;

  const state = {
    open: false,
    expanded: false,
    thinking: false,
    mode: 'socratic',
    apiLive: false,
    apiChecked: false,
    apiInfo: '',
    messages: [],
    pos: null
  };

  let fabEl = null;
  let panelEl = null;

  function apiBase() {
    if (global.VS_AI_CONFIG?.endpoint) return global.VS_AI_CONFIG.endpoint;
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      return '/api/ai';
    }
    return '';
  }

  function escapeHtmlLocal(str) {
    return String(str ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // =========================================================================
  // 1. LIVE LESSON CONTEXT DETECTION (Automatic — student never retypes topic)
  // =========================================================================
  function detectLessonContext() {
    const pageName = (typeof active !== 'undefined' && Array.isArray(active) ? active[0] : '') ||
      (location.pathname.split('/').pop().replace(/\.html$/, '') || 'index');

    const article = document.querySelector('[data-lesson-chapter-id]');
    const urlParams = new URLSearchParams(location.search);
    const paramChapter = urlParams.get('bai') || urlParams.get('chuong');
    let chapterId = article?.dataset.lessonChapterId || paramChapter || '';

    const chapters = typeof studyChapters !== 'undefined' ? studyChapters : [];
    let chapter = chapters.find((c) => c.id === chapterId || (c.aliases || []).includes(chapterId)) || null;
    if (!chapter && (pageName === 'lesson-view' || pageName === 'matrix-practice') && typeof getStudyChapter === 'function') {
      chapter = getStudyChapter();
    }

    // Detect which pedagogical part (A–G) is currently in the viewport
    let activeSection = '';
    const sectionNodes = Array.from(document.querySelectorAll('[data-ai-section]'));
    if (sectionNodes.length) {
      const vh = window.innerHeight || 800;
      let best = sectionNodes[0];
      let bestDist = Infinity;
      for (const el of sectionNodes) {
        const r = el.getBoundingClientRect();
        if (r.bottom > 60 && r.top < vh * 0.72) {
          const dist = Math.abs(r.top - 120);
          if (dist < bestDist) { bestDist = dist; best = el; }
        }
      }
      activeSection = best?.dataset.aiSection || '';
    }

    const headingEl = document.querySelector('main h1');
    const pageTitle = headingEl?.textContent?.trim() || document.title || 'VectorSpace';

    if (chapter) {
      const idx = chapters.findIndex((c) => c.id === chapter.id);
      const enrich = typeof VSStudyEnrichment !== 'undefined' ? VSStudyEnrichment[chapter.id] : null;
      const think = typeof VSThinkingData !== 'undefined' ? VSThinkingData[chapter.id] : null;
      return {
        page: pageName,
        chapterId: chapter.id,
        chapterNumber: idx >= 0 ? idx + 1 : null,
        chapterTitle: chapter.title,
        chapterDescription: chapter.description,
        activeSection: activeSection || (pageName === 'matrix-practice' ? 'Bài tập trắc nghiệm cuối chương' : 'Nội dung bài giảng'),
        definitions: (enrich?.definitions || []).slice(0, 3),
        keyFormulas: (think?.summaryDeep?.keyFormulas || []).slice(0, 4),
        label: `Chương ${String(idx + 1).padStart(2, '0')} · ${chapter.title}${activeSection ? ' · ' + activeSection : ''}`
      };
    }

    return {
      page: pageName,
      chapterId: '',
      chapterNumber: null,
      chapterTitle: pageTitle,
      chapterDescription: '',
      activeSection: pageTitle,
      definitions: [],
      keyFormulas: [],
      label: `Trang: ${pageTitle}`
    };
  }

  // =========================================================================
  // 2. TRANSPARENT CLIENT-SIDE CURRICULUM LOOKUP (Used ONLY when backend/API key is absent)
  // =========================================================================
  function tokenizeVi(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 2);
  }

  function localCurriculumLookup(query, ctx, mode) {
    const chapters = typeof studyChapters !== 'undefined' ? studyChapters : [];
    const tokens = tokenizeVi(query);
    const candidates = [];

    chapters.forEach((ch, idx) => {
      const chNum = idx + 1;
      const boost = ctx.chapterId === ch.id ? 2.4 : 1.0;
      const enrich = typeof VSStudyEnrichment !== 'undefined' ? VSStudyEnrichment[ch.id] : null;
      const think = typeof VSThinkingData !== 'undefined' ? VSThinkingData[ch.id] : null;

      const addDoc = (section, sourceType, text) => {
        if (!text) return;
        const docTokens = tokenizeVi(ch.title + ' ' + section + ' ' + text);
        let hits = 0;
        for (const t of tokens) {
          if (docTokens.includes(t)) hits += 1;
        }
        const score = (hits + (ctx.chapterId === ch.id ? 0.6 : 0)) * boost;
        if (score > 0.5) {
          candidates.push({
            score,
            chapterId: ch.id,
            chapterLabel: `Chương ${String(chNum).padStart(2, '0')}: ${ch.title}`,
            section,
            sourceType,
            text
          });
        }
      };

      (enrich?.definitions || []).forEach((d) => addDoc('Định nghĩa trọng tâm', 'Giáo trình gốc', d));
      if (think?.thinkFirst) addDoc('Phần A · Khởi động tư duy', 'Tư duy & Giải thích', think.thinkFirst.question + ' ' + think.thinkFirst.discovery);
      if (think?.coreKnowledge) {
        addDoc('Phần C · Bản chất kiến thức', 'Tư duy & Giải thích', think.coreKnowledge.mustUnderstand + ' ' + think.coreKnowledge.mustRemember.join(' '));
      }
      (think?.realWorldDeep || []).forEach((r) => addDoc('Phần E · Ứng dụng: ' + r.title, 'Kiến thức mở rộng', r.explanation));
      (ch.content || []).forEach((blk) => {
        if (blk.type === 'paragraph' || blk.type === 'formula') {
          addDoc('Nội dung bài giảng gốc', 'Giáo trình gốc', blk.text);
        }
      });
    });

    candidates.sort((a, b) => b.score - a.score);
    const top = candidates.slice(0, 3);
    const sources = top.map((t) => ({
      chapter: t.chapterLabel,
      section: t.section,
      sourceType: t.sourceType
    }));

    const modeHint = mode === 'socratic'
      ? '**Câu hỏi gợi mở tự suy luận:** Trước khi xem công thức, hãy thử kiểm tra xem các đại lượng trong câu hỏi của bạn đóng vai trò hình học gì (hướng, độ dài, diện tích hay phép chiếu)?'
      : mode === 'practice'
        ? '**Gợi ý tự luyện:** Hãy chọn 1 ví dụ số nhỏ (cỡ $2\\times 2$ hoặc trong $\\mathbb{R}^2$), tự giải từng bước rồi đối chiếu với Phần D và Phần F trong bài giảng.'
        : '';

    const body = top.length
      ? top.map((t, i) => `${i + 1}. **${t.chapterLabel} — ${t.section}** _(${t.sourceType})_\n${t.text}`).join('\n\n')
      : 'Chưa tìm thấy đoạn giáo trình khớp trực tiếp với từ khóa vừa nhập trong 13 chương hiện có.';

    return {
      offline: true,
      reply:
        `**[Chế độ Tra cứu Giáo trình Offline — Chưa kết nối LLM Backend]**\n` +
        `Hệ thống hiện chưa kết nối máy chủ AI hoặc chưa cấu hình \`AI_API_KEY\` trong \`.env\`, nên đang thực hiện **truy xuất RAG cục bộ** từ học liệu gốc của VectorSpace (không giả lập AI tạo sinh).\n\n` +
        `### Nội dung liên quan truy xuất được\n${body}` +
        (modeHint ? `\n\n${modeHint}` : '') +
        `\n\n> Để bật **AI Tutor tạo sinh thật** (Gemini / OpenAI), hãy cấu hình file \`.env\` từ \`.env.example\` và chạy \`npm start\` trong thư mục \`VectorSpace\`.`,
      sources
    };
  }

  // =========================================================================
  // 3. BACKEND API HEALTH CHECK & CHAT REQUEST
  // =========================================================================
  async function checkApiHealth() {
    const base = apiBase();
    if (!base) {
      state.apiLive = false;
      state.apiChecked = true;
      state.apiInfo = 'Mở trực tiếp (Offline RAG)';
      updateStatusBadge();
      return;
    }
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 3500);
      const res = await fetch(`${base}/health`, { signal: ctrl.signal });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        state.apiLive = Boolean(data.configured);
        state.apiInfo = data.configured
          ? `AI thật (${data.provider || 'LLM'}) · ${data.indexedChunks || 0} đoạn RAG`
          : 'Backend chạy · Chưa có API key';
      } else {
        state.apiLive = false;
        state.apiInfo = 'Chưa kết nối AI Backend';
      }
    } catch {
      state.apiLive = false;
      state.apiInfo = 'Chưa chạy Backend AI (Tra cứu Offline)';
    }
    state.apiChecked = true;
    updateStatusBadge();
  }

  async function requestAiReply(userText) {
    const ctx = detectLessonContext();
    const base = apiBase();

    if (!navigator.onLine) {
      return {
        offline: true,
        reply: '**Bạn đang ngoại tuyến (mất kết nối mạng).** Dưới đây là kết quả tra cứu trực tiếp từ giáo trình lưu trong trình duyệt:\n\n' +
          localCurriculumLookup(userText, ctx, state.mode).reply,
        sources: localCurriculumLookup(userText, ctx, state.mode).sources
      };
    }

    if (!base) {
      return localCurriculumLookup(userText, ctx, state.mode);
    }

    const history = state.messages
      .filter((m) => !m.offline && !m.isWelcome)
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));

    const ctrl = new AbortController();
    const timeoutId = setTimeout(() => ctrl.abort(), 30000);
    try {
      const res = await fetch(`${base}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: ctrl.signal,
        body: JSON.stringify({
          message: userText,
          mode: state.mode,
          lessonContext: ctx,
          history
        })
      });
      clearTimeout(timeoutId);

      const data = await res.json().catch(() => ({}));
      if (res.status === 429) {
        return {
          offline: true,
          reply: '**Bạn đang gửi câu hỏi hơi nhanh (vượt giới hạn tốc độ).** Vui lòng đợi khoảng 30 giây rồi thử lại.',
          sources: []
        };
      }
      if (res.status === 503 || data.code === 'AI_NOT_CONFIGURED') {
        state.apiLive = false;
        state.apiInfo = 'Backend chạy · Chưa cấu hình AI_API_KEY';
        updateStatusBadge();
        return localCurriculumLookup(userText, ctx, state.mode);
      }
      if (!res.ok || !data.reply) {
        throw new Error(data.error || 'Lỗi phản hồi từ máy chủ AI.');
      }

      state.apiLive = true;
      state.apiInfo = `AI thật (${data.provider || 'LLM'})`;
      updateStatusBadge();
      return {
        offline: false,
        reply: data.reply,
        sources: Array.isArray(data.sources) ? data.sources : [],
        provider: data.provider,
        model: data.model
      };
    } catch (err) {
      clearTimeout(timeoutId);
      if (err?.name === 'AbortError') {
        return {
          offline: true,
          reply: '**Quá thời gian chờ phản hồi từ AI (timeout 30s).** Hãy thử gửi lại câu hỏi ngắn gọn hơn.',
          sources: []
        };
      }
      state.apiLive = false;
      state.apiInfo = 'Chưa chạy Backend AI (Tra cứu Offline)';
      updateStatusBadge();
      return localCurriculumLookup(userText, ctx, state.mode);
    }
  }

  // =========================================================================
  // 4. STORAGE & POSITION MANAGEMENT (Draggable Anywhere + Viewport Clamping)
  // =========================================================================
  function clampPos(x, y) {
    const maxX = Math.max(MARGIN, window.innerWidth - FAB_SIZE - MARGIN);
    const maxY = Math.max(MARGIN, window.innerHeight - FAB_SIZE - MARGIN);
    return {
      x: Math.min(Math.max(MARGIN, Math.round(x)), maxX),
      y: Math.min(Math.max(MARGIN, Math.round(y)), maxY)
    };
  }

  function loadPos() {
    try {
      const raw = JSON.parse(localStorage.getItem(POS_KEY) || 'null');
      if (raw && Number.isFinite(raw.x) && Number.isFinite(raw.y)) {
        return clampPos(raw.x, raw.y);
      }
    } catch {}
    return clampPos(window.innerWidth - FAB_SIZE - 22, window.innerHeight - FAB_SIZE - 24);
  }

  function savePos(pos) {
    try { localStorage.setItem(POS_KEY, JSON.stringify(pos)); } catch {}
  }

  function applyFabPos() {
    if (!fabEl) return;
    state.pos = clampPos(state.pos.x, state.pos.y);
    fabEl.style.left = state.pos.x + 'px';
    fabEl.style.top = state.pos.y + 'px';
    fabEl.classList.toggle('tip-right', state.pos.x < window.innerWidth * 0.38);
    if (state.open) positionPanelNearFab();
  }

  function positionPanelNearFab() {
    if (!panelEl || !state.open || window.innerWidth <= 640) return;
    const pw = panelEl.offsetWidth || 430;
    const ph = panelEl.offsetHeight || 600;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Prefer opening to the left of FAB if FAB is on right half, else to the right
    let left = state.pos.x > vw / 2 ? state.pos.x - pw - 14 : state.pos.x + FAB_SIZE + 14;
    if (left < MARGIN || left + pw > vw - MARGIN) {
      left = Math.min(Math.max(MARGIN, state.pos.x + FAB_SIZE - pw), vw - pw - MARGIN);
    }
    let top = state.pos.y + FAB_SIZE - ph;
    if (top < MARGIN) top = Math.min(Math.max(MARGIN, state.pos.y), vh - ph - MARGIN);
    top = Math.min(Math.max(MARGIN, top), Math.max(MARGIN, vh - ph - MARGIN));

    panelEl.style.left = Math.round(left) + 'px';
    panelEl.style.top = Math.round(top) + 'px';
  }

  function loadHistory() {
    try {
      const savedMode = localStorage.getItem(MODE_KEY);
      if (savedMode && MODES.some((m) => m.id === savedMode)) state.mode = savedMode;
      const raw = JSON.parse(sessionStorage.getItem(HIST_KEY) || 'null');
      if (Array.isArray(raw) && raw.length) {
        state.messages = raw;
        return;
      }
    } catch {}
    state.messages = [{
      role: 'assistant',
      isWelcome: true,
      mode: state.mode,
      content:
        'Xin chào! Mình là **VectorSpace AI Tutor** — người đồng hành tư duy Đại số tuyến tính.\n\n' +
        'Mình tự động nhận biết **chương & phần kiến thức bạn đang học**, và hỗ trợ 4 chế độ:\n' +
        '- **Gợi mở tư duy**: đặt câu hỏi Socrates giúp bạn tự suy luận.\n' +
        '- **Hỏi đáp**: giải thích chuẩn học thuật kèm trích dẫn giáo trình.\n' +
        '- **Dễ hiểu**: minh họa trực quan từ cơ bản đến công thức.\n' +
        '- **Luyện tập**: tạo câu hỏi mới và phản hồi lời giải của bạn.\n\n' +
        'Bạn đang thắc mắc điều gì ở bài học này?'
    }];
  }

  function saveHistory() {
    try { sessionStorage.setItem(HIST_KEY, JSON.stringify(state.messages.slice(-30))); } catch {}
  }

  // =========================================================================
  // 5. RENDER UI & INTERACTIONS
  // =========================================================================
  function updateStatusBadge() {
    if (!panelEl) return;
    const dot = panelEl.querySelector('[data-ai-dot]');
    const label = panelEl.querySelector('[data-ai-status-text]');
    if (dot) dot.classList.toggle('is-live', state.apiLive);
    if (label) label.textContent = state.apiInfo || 'Đang kiểm tra kết nối...';
  }

  function updateContextBanner() {
    if (!panelEl) return;
    const ctx = detectLessonContext();
    const el = panelEl.querySelector('[data-ai-context-label]');
    if (el) el.textContent = ctx.label;
  }

  function renderMessages() {
    const list = panelEl?.querySelector('[data-ai-messages]');
    if (!list) return;
    const modeMap = Object.fromEntries(MODES.map((m) => [m.id, m.label]));

    const html = state.messages.map((m) => {
      const rendered = typeof VSMath !== 'undefined'
        ? VSMath.renderMarkdown(m.content)
        : `<p>${escapeHtmlLocal(m.content).replace(/\n/g, '<br>')}</p>`;

      const srcHtml = m.sources?.length
        ? `<details class="vs-ai-sources"><summary>Nguồn tham chiếu (${m.sources.length})</summary><ul>${
            m.sources.map((s) => `<li><b>${escapeHtmlLocal(s.chapter)}</b> · ${escapeHtmlLocal(s.section)} <em>(${escapeHtmlLocal(s.sourceType || 'Giáo trình')})</em></li>`).join('')
          }</ul></details>`
        : '';

      const meta = m.role === 'assistant'
        ? `<div class="vs-ai-msg-meta">
            <span class="vs-ai-mode-tag">${escapeHtmlLocal(modeMap[m.mode] || 'AI Tutor')}</span>
            ${m.offline ? '<span class="vs-ai-offline-tag">Tra cứu Offline</span>' : (m.model ? `<span>${escapeHtmlLocal(m.model)}</span>` : '')}
          </div>`
        : '';

      return `<div class="vs-ai-msg is-${m.role}">
        ${meta}
        <div class="vs-ai-bubble">${rendered}${srcHtml}</div>
      </div>`;
    }).join('');

    const typing = state.thinking
      ? `<div class="vs-ai-msg is-assistant"><div class="vs-ai-bubble"><div class="vs-ai-typing" aria-label="AI đang suy nghĩ"><span></span><span></span><span></span></div></div></div>`
      : '';

    list.innerHTML = html + typing;
    if (typeof VSMath !== 'undefined') VSMath.renderIn(list);
    list.scrollTop = list.scrollHeight;
  }

  async function sendQuestion(text, overrideMode = null) {
    const clean = String(text || '').trim();
    if (!clean || state.thinking) return;
    if (overrideMode && MODES.some((m) => m.id === overrideMode)) {
      setMode(overrideMode);
    }

    state.messages.push({ role: 'user', content: clean, mode: state.mode });
    state.thinking = true;
    fabEl?.classList.add('is-thinking');
    saveHistory();
    renderMessages();

    const input = panelEl?.querySelector('[data-ai-input]');
    const sendBtn = panelEl?.querySelector('[data-ai-send]');
    if (input) { input.value = ''; input.style.height = 'auto'; }
    if (sendBtn) sendBtn.disabled = true;

    const result = await requestAiReply(clean);
    state.thinking = false;
    fabEl?.classList.remove('is-thinking');
    if (sendBtn) sendBtn.disabled = false;

    state.messages.push({
      role: 'assistant',
      content: result.reply,
      sources: result.sources || [],
      offline: Boolean(result.offline),
      model: result.model || '',
      mode: state.mode
    });
    saveHistory();
    renderMessages();
  }

  function setMode(modeId) {
    if (!MODES.some((m) => m.id === modeId)) return;
    state.mode = modeId;
    try { localStorage.setItem(MODE_KEY, modeId); } catch {}
    panelEl?.querySelectorAll('[data-ai-mode-btn]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.aiModeBtn === modeId);
      b.setAttribute('aria-pressed', String(b.dataset.aiModeBtn === modeId));
    });
  }

  function setOpen(open) {
    state.open = Boolean(open);
    if (!panelEl) return;
    panelEl.hidden = !state.open;
    fabEl?.setAttribute('aria-expanded', String(state.open));
    if (state.open) {
      updateContextBanner();
      renderMessages();
      positionPanelNearFab();
      if (!state.apiChecked) checkApiHealth();
      setTimeout(() => panelEl.querySelector('[data-ai-input]')?.focus(), 60);
    }
  }

  function bindDragging() {
    let pointerId = null;
    let startX = 0, startY = 0, origX = 0, origY = 0;
    let moved = false;

    fabEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      origX = state.pos.x;
      origY = state.pos.y;
      moved = false;
      fabEl.setPointerCapture(pointerId);
    });

    fabEl.addEventListener('pointermove', (e) => {
      if (pointerId !== e.pointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 6) {
        moved = true;
        fabEl.classList.add('is-dragging');
      }
      if (!moved) return;
      state.pos = clampPos(origX + dx, origY + dy);
      applyFabPos();
    });

    const endDrag = (e) => {
      if (pointerId !== e.pointerId) return;
      const wasDrag = moved;
      pointerId = null;
      moved = false;
      fabEl.classList.remove('is-dragging');
      if (wasDrag) {
        savePos(state.pos);
      } else {
        setOpen(!state.open);
      }
    };

    fabEl.addEventListener('pointerup', endDrag);
    fabEl.addEventListener('pointercancel', endDrag);
  }

  function mount() {
    if (document.getElementById('vs-ai-fab')) return;
    loadHistory();
    state.pos = loadPos();

    // 1. Floating Circular Robot Button
    fabEl = document.createElement('button');
    fabEl.id = 'vs-ai-fab';
    fabEl.type = 'button';
    fabEl.className = 'vs-ai-fab';
    fabEl.setAttribute('aria-label', 'Mở VectorSpace AI Tutor (kéo để di chuyển)');
    fabEl.setAttribute('aria-expanded', 'false');
    fabEl.innerHTML = `<span class="vs-ai-fab-ring" aria-hidden="true"></span>${ROBOT_SVG}<span class="vs-ai-fab-tip">AI Tutor · Kéo để di chuyển</span>`;
    document.body.appendChild(fabEl);

    // 2. Chat Panel
    panelEl = document.createElement('aside');
    panelEl.id = 'vs-ai-panel';
    panelEl.className = 'vs-ai-panel';
    panelEl.setAttribute('role', 'dialog');
    panelEl.setAttribute('aria-label', 'VectorSpace AI Tutor');
    panelEl.hidden = true;
    panelEl.innerHTML = `
      <header class="vs-ai-header">
        <div class="vs-ai-brand">
          <span class="vs-ai-avatar">${ROBOT_SVG}</span>
          <div class="vs-ai-title-wrap">
            <strong>VectorSpace AI Tutor</strong>
            <span class="vs-ai-status"><i class="vs-ai-dot" data-ai-dot></i><span data-ai-status-text>Đang kiểm tra kết nối...</span></span>
          </div>
        </div>
        <div class="vs-ai-head-actions">
          <button type="button" class="vs-ai-icon-btn" data-ai-expand title="Phóng rộng / Thu gọn">⤢</button>
          <button type="button" class="vs-ai-icon-btn" data-ai-clear title="Làm mới hội thoại">↺</button>
          <button type="button" class="vs-ai-icon-btn" data-ai-close title="Thu nhỏ">✕</button>
        </div>
      </header>
      <div class="vs-ai-context-bar" title="Ngữ cảnh bài học hiện tại tự động truyền cho AI">
        <span>Ngữ cảnh:</span><strong data-ai-context-label>Đang nhận diện...</strong>
      </div>
      <div class="vs-ai-modes" role="group" aria-label="Chế độ giảng dạy của AI">
        ${MODES.map((m) => `<button type="button" class="vs-ai-mode-btn${m.id === state.mode ? ' is-active' : ''}" data-ai-mode-btn="${m.id}" title="${escapeHtmlLocal(m.desc)}" aria-pressed="${m.id === state.mode}">${escapeHtmlLocal(m.label)}</button>`).join('')}
      </div>
      <div class="vs-ai-messages" data-ai-messages aria-live="polite"></div>
      <div class="vs-ai-chips" aria-label="Câu hỏi gợi ý nhanh">
        <button type="button" class="vs-ai-chip" data-ai-chip="Tại sao kiến thức này tồn tại và giải quyết vấn đề gì?">Tại sao cần học?</button>
        <button type="button" class="vs-ai-chip" data-ai-chip="Giải thích bản chất trực giác các công thức trong chương này">Trực giác công thức</button>
        <button type="button" class="vs-ai-chip" data-ai-chip="Kiến thức này liên hệ với AI / Machine Learning như thế nào?">Liên hệ AI / ML</button>
        <button type="button" class="vs-ai-chip" data-ai-chip="Hãy tạo cho tôi 1 câu hỏi tư duy ngắn cho chương này và chờ tôi trả lời.">Tạo bài tự luyện</button>
      </div>
      <form class="vs-ai-composer" data-ai-form>
        <textarea rows="1" data-ai-input placeholder="Đặt câu hỏi về bài học hiện tại (Enter để gửi)..."></textarea>
        <button type="submit" class="vs-ai-send" data-ai-send>Gửi</button>
      </form>
    `;
    document.body.appendChild(panelEl);

    applyFabPos();
    bindDragging();

    // Panel controls
    panelEl.querySelector('[data-ai-close]').addEventListener('click', () => setOpen(false));
    panelEl.querySelector('[data-ai-expand]').addEventListener('click', () => {
      state.expanded = !state.expanded;
      panelEl.classList.toggle('is-expanded', state.expanded);
      positionPanelNearFab();
    });
    panelEl.querySelector('[data-ai-clear]').addEventListener('click', () => {
      sessionStorage.removeItem(HIST_KEY);
      loadHistory();
      renderMessages();
    });
    panelEl.querySelectorAll('[data-ai-mode-btn]').forEach((b) => {
      b.addEventListener('click', () => setMode(b.dataset.aiModeBtn));
    });
    panelEl.querySelectorAll('[data-ai-chip]').forEach((b) => {
      b.addEventListener('click', () => sendQuestion(b.dataset.aiChip));
    });

    const input = panelEl.querySelector('[data-ai-input]');
    input.addEventListener('input', () => {
      input.style.height = 'auto';
      input.style.height = Math.min(110, input.scrollHeight) + 'px';
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendQuestion(input.value);
      }
    });
    panelEl.querySelector('[data-ai-form]').addEventListener('submit', (e) => {
      e.preventDefault();
      sendQuestion(input.value);
    });

    // Global inline triggers from lessons ([data-ai-ask])
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-ai-ask]');
      if (!trigger) return;
      e.preventDefault();
      setOpen(true);
      sendQuestion(trigger.dataset.aiAsk, trigger.dataset.aiMode || null);
    });

    // Keep context fresh when scrolling or navigating
    let scrollTick = null;
    window.addEventListener('scroll', () => {
      if (!state.open || scrollTick) return;
      scrollTick = setTimeout(() => { scrollTick = null; updateContextBanner(); }, 250);
    }, { passive: true });
    window.addEventListener('resize', () => applyFabPos(), { passive: true });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.open) setOpen(false);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }

  global.VSAITutor = {
    open: () => setOpen(true),
    close: () => setOpen(false),
    ask: (q, mode) => { setOpen(true); sendQuestion(q, mode); },
    getContext: detectLessonContext
  };
})(window);
