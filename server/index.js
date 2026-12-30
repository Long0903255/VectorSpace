'use strict';

/* VectorSpace Full-Stack Local Server (Zero external npm dependencies, Node.js 18+)
   - Serves VectorSpace/web static files on http://localhost:8765
   - Exposes secure AI Tutor API:
       GET  /api/ai/health
       POST /api/ai/chat (Rate-limited, RAG-grounded, API key strictly in server .env) */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { CurriculumRAG } = require('./rag');
const { generateTutorReply } = require('./ai-provider');

const ROOT_DIR = path.resolve(__dirname, '..');
const WEB_DIR = path.join(ROOT_DIR, 'web');

// Load .env cleanly without external dependencies
function loadEnvFile(envPath) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
    if (!(key in process.env)) process.env[key] = val;
  }
}
loadEnvFile(path.join(ROOT_DIR, '.env'));

const PORT = Number(process.env.PORT || 8765);
const AI_CONFIG = {
  provider: (process.env.AI_PROVIDER || 'gemini').trim().toLowerCase(),
  apiKey: (process.env.AI_API_KEY || '').trim(),
  model: (process.env.AI_MODEL || 'gemini-2.5-flash').trim(),
  baseUrl: (process.env.AI_BASE_URL || '').trim()
};
const RATE_LIMIT_MAX = Math.max(5, Number(process.env.RATE_LIMIT_MAX || 25));
const RATE_LIMIT_WINDOW_MS = Math.max(10000, Number(process.env.RATE_LIMIT_WINDOW_MS || 60000));

const rag = new CurriculumRAG(WEB_DIR);
const rateBuckets = new Map();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon'
};

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function checkRateLimit(ip) {
  const now = Date.now();
  const list = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (list.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(ip, list);
    return false;
  }
  list.push(now);
  rateBuckets.set(ip, list);
  return true;
}

function readJsonBody(req, maxBytes = 65536) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

async function handleApiChat(req, res) {
  const ip = req.socket.remoteAddress || 'local';
  if (!checkRateLimit(ip)) {
    return sendJson(res, 429, { error: 'Vượt giới hạn tốc độ gửi câu hỏi. Vui lòng thử lại sau ít phút.' });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (e) {
    return sendJson(res, 400, { error: e.message === 'PAYLOAD_TOO_LARGE' ? 'Nội dung gửi quá lớn.' : 'JSON không hợp lệ.' });
  }

  const userMessage = String(body.message || '').trim();
  const mode = ['socratic', 'qa', 'eli5', 'practice'].includes(body.mode) ? body.mode : 'socratic';
  const lessonContext = body.lessonContext && typeof body.lessonContext === 'object' ? body.lessonContext : {};
  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

  if (!userMessage) {
    return sendJson(res, 400, { error: 'Vui lòng nhập câu hỏi.' });
  }
  if (userMessage.length > 2000) {
    return sendJson(res, 400, { error: 'Câu hỏi quá dài (tối đa 2000 ký tự).' });
  }

  const retrievedChunks = rag.retrieve(userMessage, lessonContext, 5);
  const sources = retrievedChunks.map((c) => ({
    chapter: c.chapter,
    section: c.section,
    sourceType: c.sourceType
  }));

  if (!AI_CONFIG.apiKey) {
    return sendJson(res, 503, {
      code: 'AI_NOT_CONFIGURED',
      error: 'Chưa cấu hình AI_API_KEY trong file .env phía server.',
      sources
    });
  }

  const ctrl = new AbortController();
  const timeout = setTimeout(() => ctrl.abort(), 28000);
  try {
    const out = await generateTutorReply({
      config: AI_CONFIG,
      mode,
      lessonContext,
      retrievedChunks,
      history,
      userMessage,
      signal: ctrl.signal
    });
    clearTimeout(timeout);
    return sendJson(res, 200, {
      reply: out.reply,
      sources,
      mode,
      provider: out.provider,
      model: out.model
    });
  } catch (err) {
    clearTimeout(timeout);
    const status = err?.name === 'AbortError' ? 504 : 502;
    return sendJson(res, status, {
      error: err?.name === 'AbortError'
        ? 'Nhà cung cấp AI phản hồi quá thời gian cho phép.'
        : `Không thể gọi AI (${err.message || 'Unknown error'}).`,
      sources
    });
  }
}

function serveStatic(req, res, urlPath) {
  let rel = decodeURIComponent(urlPath.split('?')[0]);
  if (rel === '/' || rel === '') rel = '/index.html';
  const safePath = path.normalize(rel).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(WEB_DIR, safePath);

  if (!fullPath.startsWith(WEB_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(fullPath, (err, stat) => {
    if (err || !stat.isFile()) {
      const notFound = path.join(WEB_DIR, '404.html');
      if (fs.existsSync(notFound)) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        fs.createReadStream(notFound).pipe(res);
      } else {
        res.writeHead(404);
        res.end('Not Found');
      }
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(fullPath).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const urlPath = req.url || '/';

  if (req.method === 'GET' && urlPath.startsWith('/api/ai/health')) {
    return sendJson(res, 200, {
      ok: true,
      configured: Boolean(AI_CONFIG.apiKey),
      provider: AI_CONFIG.provider,
      model: AI_CONFIG.model,
      indexedChunks: rag.chunks.length
    });
  }

  if (req.method === 'POST' && urlPath.startsWith('/api/ai/chat')) {
    return handleApiChat(req, res);
  }

  if (req.method === 'GET' || req.method === 'HEAD') {
    return serveStatic(req, res, urlPath);
  }

  res.writeHead(405);
  res.end('Method Not Allowed');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`VectorSpace server running at http://localhost:${PORT}/index.html`);
  console.log(`RAG curriculum chunks indexed: ${rag.chunks.length}`);
  console.log(`AI Provider: ${AI_CONFIG.provider} (${AI_CONFIG.model}) · API Key configured: ${Boolean(AI_CONFIG.apiKey)}`);
});
