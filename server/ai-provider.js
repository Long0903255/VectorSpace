'use strict';

/* Provider-Agnostic AI Tutor Service (Gemini / OpenAI / OpenAI-Compatible Custom)
   - Enforces VectorSpace Thinking-Based & Socratic teaching philosophy
   - Injects live lesson context & RAG curriculum chunks
   - Strictly forbids fabricating citations, slide numbers, or ungrounded theorems */

const MODE_INSTRUCTIONS = {
  socratic:
    'CHẾ ĐỘ HIỆN TẠI: GỢI MỞ TƯ DUY (Socratic Teaching).\n' +
    '- Không đưa ngay toàn bộ đáp án cuối cùng nếu sinh viên chưa thử suy nghĩ.\n' +
    '- Bước 1: Ghi nhận điểm sinh viên đang vướng mắc.\n' +
    '- Bước 2: Giải thích ngắn gọn 1 trực giác hình học hoặc ví dụ siêu đơn giản.\n' +
    '- Bước 3: Đặt 1–2 câu hỏi gợi mở cụ thể để dẫn dắt sinh viên tự suy ra bước tiếp theo.\n' +
    '- Chỉ giải thích trọn vẹn ngay nếu sinh viên yêu cầu rõ "hãy giải thích trực tiếp".',

  qa:
    'CHẾ ĐỘ HIỆN TẠI: HỎI ĐÁP HỌC THUẬT.\n' +
    '- Trả lời trực tiếp, rõ ràng, chính xác về mặt toán học nhưng vẫn làm rõ BẢN CHẤT ("tại sao lại thế?").\n' +
    '- Giải thích rõ ý nghĩa từng ký hiệu khi viết công thức.\n' +
    '- Phân biệt rạch ròi giữa nội dung thuộc [Giáo trình gốc] và phần [Giải thích mở rộng].',

  eli5:
    'CHẾ ĐỘ HIỆN TẠI: GIẢI THÍCH DỄ HIỂU (Intuitive Explanation).\n' +
    '- Giải thích bằng ngôn ngữ đời thường, hình ảnh 2D/3D trực quan rồi mới kết nối sang công thức toán học.\n' +
    '- Dùng ví dụ số cực nhỏ (cỡ 2×2 hoặc trong ℝ²) để sinh viên tự kiểm chứng ngay bằng nhẩm.',

  practice:
    'CHẾ ĐỘ HIỆN TẠI: LUYỆN TẬP TƯ DUY.\n' +
    '- Nếu sinh viên chưa gửi lời giải: tạo 1 bài tập hoặc câu hỏi tư duy ngắn ("Tại sao?", "Điều gì xảy ra nếu?") bám sát chương hiện tại và chờ sinh viên trả lời.\n' +
    '- Nếu sinh viên đã gửi lời giải/câu trả lời: nhận xét chi tiết điểm đúng, chỉ ra chỗ hổng tư duy nếu có, gợi ý tự sửa và nêu cách kiểm chứng kết quả.'
};

function buildSystemPrompt(mode, lessonContext = {}, retrievedChunks = []) {
  const modeRule = MODE_INSTRUCTIONS[mode] || MODE_INSTRUCTIONS.socratic;

  const ctxLines = [
    `- Trang hiện tại: ${lessonContext.page || 'index'}`,
    lessonContext.chapterTitle ? `- Chương/Bài đang học: ${lessonContext.chapterLabel || lessonContext.chapterTitle}` : null,
    lessonContext.activeSection ? `- Phần kiến thức đang xem: ${lessonContext.activeSection}` : null,
    lessonContext.keyFormulas?.length ? `- Công thức trọng tâm liên quan: ${lessonContext.keyFormulas.join(' ; ')}` : null
  ].filter(Boolean).join('\n');

  const ragBlock = retrievedChunks.length
    ? retrievedChunks.map((c, i) => `[Tài liệu ${i + 1} | ${c.chapter} | ${c.section} | ${c.sourceType}]\n${c.text}`).join('\n\n')
    : 'Không tìm thấy đoạn tài liệu khớp trực tiếp trong 13 chương giáo trình hiện có.';

  return [
    'Bạn là **VectorSpace AI Tutor** — trợ giảng Đại số tuyến tính theo triết lý "Build for Understanding · Teach How to Think".',
    'NGUYÊN TẮC BẮT BUỘC:',
    '1. Giao tiếp bằng tiếng Việt tự nhiên, học thuật, thân thiện; thuật ngữ tiếng Anh chuyên ngành luôn kèm giải thích tiếng Việt.',
    '2. Viết công thức toán học bằng LaTeX chuẩn (`$...$` cho inline, `$$...$$` cho block).',
    '3. CHỐNG BỊA KIẾN THỨC: Ưu tiên trả lời dựa trên các đoạn tài liệu RAG bên dưới. Tuyệt đối KHÔNG tự bịa số trang, số slide hay trích dẫn không có trong tài liệu. Nếu tài liệu chưa đề cập đủ, hãy nói rõ phần nào thuộc giáo trình và phần nào là kiến thức mở rộng.',
    '4. Nếu câu hỏi hoàn toàn không liên quan tới Đại số tuyến tính hoặc ứng dụng toán học/CNTT, lịch sự từ chối gán ghép và hướng sinh viên quay lại bài học.',
    '',
    modeRule,
    '',
    'NGỮ CẢNH BÀI HỌC HIỆN TẠI CỦA SINH VIÊN:',
    ctxLines,
    '',
    'TÀI LIỆU TRUY XUẤT TỪ GIÁO TRÌNH VECTORSPACE (RAG):',
    ragBlock
  ].join('\n');
}

async function callGemini({ apiKey, model, systemPrompt, history, userMessage, signal }) {
  const m = model || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = [];
  for (const turn of history || []) {
    if (!turn?.content) continue;
    contents.push({
      role: turn.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(turn.content).slice(0, 3000) }]
    });
  }
  contents.push({ role: 'user', parts: [{ text: userMessage }] });

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: { temperature: 0.45, maxOutputTokens: 1200 }
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error?.message || `Gemini API HTTP ${res.status}`);
  }
  const reply = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('')?.trim();
  if (!reply) throw new Error('Gemini API không trả về nội dung văn bản.');
  return { reply, provider: 'gemini', model: m };
}

async function callOpenAICompatible({ apiKey, model, baseUrl, providerName, systemPrompt, history, userMessage, signal }) {
  const m = model || 'gpt-4o-mini';
  const endpoint = `${(baseUrl || 'https://api.openai.com/v1').replace(/\/+$/, '')}/chat/completions`;

  const messages = [{ role: 'system', content: systemPrompt }];
  for (const turn of history || []) {
    if (!turn?.content) continue;
    messages.push({
      role: turn.role === 'assistant' ? 'assistant' : 'user',
      content: String(turn.content).slice(0, 3000)
    });
  }
  messages.push({ role: 'user', content: userMessage });

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    signal,
    body: JSON.stringify({
      model: m,
      messages,
      temperature: 0.45,
      max_tokens: 1200
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error?.message || `${providerName} HTTP ${res.status}`);
  }
  const reply = data?.choices?.[0]?.message?.content?.trim();
  if (!reply) throw new Error(`${providerName} không trả về nội dung văn bản.`);
  return { reply, provider: providerName, model: m };
}

async function generateTutorReply({ config, mode, lessonContext, retrievedChunks, history, userMessage, signal }) {
  const systemPrompt = buildSystemPrompt(mode, lessonContext, retrievedChunks);
  const provider = String(config.provider || 'gemini').toLowerCase();

  if (provider === 'gemini') {
    return callGemini({
      apiKey: config.apiKey,
      model: config.model,
      systemPrompt,
      history,
      userMessage,
      signal
    });
  }
  if (provider === 'openai') {
    return callOpenAICompatible({
      apiKey: config.apiKey,
      model: config.model,
      baseUrl: 'https://api.openai.com/v1',
      providerName: 'openai',
      systemPrompt,
      history,
      userMessage,
      signal
    });
  }
  if (provider === 'custom') {
    if (!config.baseUrl) throw new Error('Thiếu AI_BASE_URL cho chế độ AI_PROVIDER=custom.');
    return callOpenAICompatible({
      apiKey: config.apiKey,
      model: config.model,
      baseUrl: config.baseUrl,
      providerName: 'custom',
      systemPrompt,
      history,
      userMessage,
      signal
    });
  }
  throw new Error(`AI_PROVIDER không được hỗ trợ: ${provider}`);
}

module.exports = { generateTutorReply, buildSystemPrompt };
