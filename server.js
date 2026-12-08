const http = require('http');
const fs = require('fs');
const path = require('path');

// Load simple .env file if present
function loadEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
    if (key && !process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnv();

const PORT = Number(process.env.PORT) || 3847;
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body)
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 25 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('Request payload too large (max 25MB).'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(new Error('Invalid JSON request body.'));
      }
    });
    req.on('error', reject);
  });
}

function buildGradingPrompt(payload) {
  const { questionTitle, questionPrompt, rubric, referenceSolution, studentNotes, hasImages, gradingMode } = payload;
  const isDraft = gradingMode === 'draft';
  return `You are a rigorous yet encouraging NUS Mathematics & Quantitative Finance Professor ${isDraft ? 'reviewing a student’s work-in-progress DRAFT' : 'grading a student’s submitted worked solution'} for the "Professional Gambling" academy.

PROBLEM TITLE: ${questionTitle || 'NUS Mathematics / Quantitative Finance Problem'}

PROBLEM STATEMENT:
${questionPrompt || '(See student submission)'}

GRADING RUBRIC:
${rubric || 'Evaluate mathematical rigor, correctness of formulas, derivation steps, conceptual explanation, edge cases, and final answer.'}

OFFICIAL REFERENCE SOLUTION (for your verification):
${referenceSolution || 'Not provided — derive independently and verify carefully.'}

STUDENT ${isDraft ? 'DRAFT' : 'WRITTEN WORKING / EXPLANATION'}:
${studentNotes || '(No typed working provided — inspect uploaded image(s))'}

INSTRUCTIONS:
1. ${hasImages ? 'Carefully read ALL handwritten or digital work in the uploaded image(s) AND any typed working above.' : 'Carefully evaluate the student’s typed working/draft above.'}
2. Summarize the key steps/arguments the student wrote so they can verify you understood their work accurately.
3. ${isDraft ? 'DRAFT FEEDBACK MODE: Check every step completed so far, point out any errors or missing assumptions, and give a targeted HINT for the next step WITHOUT spoiling the full final answer. Give an estimated progress score out of 10.' : 'FINAL GRADING MODE: Grade step-by-step against the rubric. Require genuine mathematical working or conceptual reasoning — do not award full marks for bare final numbers without justification. Award fair partial credit and pinpoint the EXACT step where any flaw occurred.'}
4. Use LaTeX wrapped in $...$ (inline) or $$...$$ (display) for mathematical notation where helpful.
5. Return ONLY valid JSON (no markdown fences) matching this exact schema:
{
  "score": <number from 0 to 10, allow 0.5 increments>,
  "maxScore": 10,
  "verdict": "${isDraft ? '<Draft On Track | Draft Needs Adjustment | Early Draft>' : '<Excellent | Solid Pass | Partial Credit | Needs Revision>'}",
  "transcription": "<concise summary of the student's steps/explanation>",
  "stepByStepFeedback": [
    {
      "step": "<Step name or concept>",
      "status": "<correct | partial | incorrect>",
      "comment": "<clear mathematical feedback or hint>"
    }
  ],
  "strengths": ["<strength 1>"],
  "mistakesToFix": ["<specific error, gap, or next-step hint 1>"],
  "nextStudyTip": "<one concrete next step or hint>"
}`;
}

function parseModelJson(text) {
  if (!text) throw new Error('Empty response from AI model.');
  let cleaned = text.trim();
  const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch) cleaned = fenceMatch[1].trim();
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }
  return JSON.parse(cleaned);
}

async function gradeWithGemini({ apiKey, model, prompt, images }) {
  const chosenModel = model || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(chosenModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const parts = [{ text: prompt }];
  for (const img of images) {
    parts.push({
      inline_data: {
        mime_type: img.mimeType || 'image/png',
        data: img.base64
      }
    });
  }
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json'
      }
    })
  });
  const data = await resp.json();
  if (!resp.ok) {
    throw new Error(data?.error?.message || `Gemini API error (${resp.status})`);
  }
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('\n');
  return parseModelJson(text);
}

async function gradeWithOpenAI({ apiKey, model, prompt, images, baseUrl }) {
  const endpoint = (baseUrl || 'https://api.openai.com/v1').replace(/\/+$/, '') + '/chat/completions';
  const chosenModel = model || 'gpt-4o';
  const content = [{ type: 'text', text: prompt }];
  for (const img of images) {
    content.push({
      type: 'image_url',
      image_url: {
        url: `data:${img.mimeType || 'image/png'};base64,${img.base64}`
      }
    });
  }
  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

  const resp = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model: chosenModel,
      temperature: 0.2,
      messages: [{ role: 'user', content }]
    })
  });
  const data = await resp.json();
  if (!resp.ok) {
    throw new Error(data?.error?.message || `OpenAI-compatible API error (${resp.status})`);
  }
  const text = data?.choices?.[0]?.message?.content;
  return parseModelJson(text);
}

async function gradeWithAnthropic({ apiKey, model, prompt, images }) {
  const chosenModel = model || 'claude-sonnet-4-20250514';
  const content = [];
  for (const img of images) {
    content.push({
      type: 'image',
      source: {
        type: 'base64',
        media_type: img.mimeType || 'image/png',
        data: img.base64
      }
    });
  }
  content.push({ type: 'text', text: prompt });

  const resp = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: chosenModel,
      max_tokens: 2048,
      temperature: 0.2,
      messages: [{ role: 'user', content }]
    })
  });
  const data = await resp.json();
  if (!resp.ok) {
    throw new Error(data?.error?.message || `Anthropic API error (${resp.status})`);
  }
  const text = data?.content?.map((c) => c.text || '').join('\n');
  return parseModelJson(text);
}

async function gradeWithOllama({ baseUrl, model, prompt, images }) {
  const endpoint = (baseUrl || process.env.OLLAMA_BASE_URL || 'http://localhost:11434').replace(/\/+$/, '') + '/api/chat';
  const chosenModel = model || 'llama3.2-vision';
  const resp = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: chosenModel,
      stream: false,
      format: 'json',
      messages: [
        {
          role: 'user',
          content: prompt,
          ...(images.length ? { images: images.map((img) => img.base64) } : {})
        }
      ]
    })
  });
  const data = await resp.json();
  if (!resp.ok) {
    throw new Error(data?.error || `Ollama API error (${resp.status})`);
  }
  return parseModelJson(data?.message?.content);
}

async function chatWithProvider({ provider, apiKey, model, baseUrl, messages, contextSummary }) {
  const systemPrompt = `You are a sharp, patient NUS Mathematics & Quantitative Finance Tutor inside the "Professional Gambling" app.
Current user context: ${contextSummary || 'General NUS Math / Quantitative Finance / Papertrade Terminal'}.
Explain clearly and rigorously, using LaTeX wrapped in $...$ (inline) or $$...$$ (display) for equations and fenced code blocks for code. Keep answers focused, intuitive, and mathematically accurate.`;

  if (provider === 'demo') {
    const last = messages[messages.length - 1]?.text || '';
    return `**Demo Tutor Mode** (no live AI API key configured yet).\n\nYou asked: *"${last.slice(0, 140)}"*\n\nOpen **⚙ AI Grader Settings** in the top bar and paste a **Gemini**, **OpenAI**, **Anthropic**, or local **Ollama** key to unlock live tutoring with full proofs, derivations, and LaTeX math like $d(\\ln S_t) = (\\mu - \\tfrac{1}{2}\\sigma^2)dt + \\sigma dW_t$.`;
  }

  if (provider === 'gemini') {
    const chosenModel = model || 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(chosenModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const contents = messages.map((m) => {
      const parts = [{ text: m.text || '' }];
      if (m.image?.base64) {
        parts.push({ inline_data: { mime_type: m.image.mimeType || 'image/png', data: m.image.base64 } });
      }
      return { role: m.role === 'assistant' ? 'model' : 'user', parts };
    });
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.35 }
      })
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data?.error?.message || `Gemini API error (${resp.status})`);
    return data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('\n') || 'No response.';
  }

  if (provider === 'openai' || provider === 'openai-compatible') {
    const endpoint = (baseUrl || 'https://api.openai.com/v1').replace(/\/+$/, '') + '/chat/completions';
    const chatMsgs = [{ role: 'system', content: systemPrompt }];
    for (const m of messages) {
      if (m.image?.base64) {
        chatMsgs.push({
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: [
            { type: 'text', text: m.text || '' },
            { type: 'image_url', image_url: { url: `data:${m.image.mimeType || 'image/png'};base64,${m.image.base64}` } }
          ]
        });
      } else {
        chatMsgs.push({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.text || '' });
      }
    }
    const headers = { 'Content-Type': 'application/json' };
    if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({ model: model || 'gpt-4o', temperature: 0.35, messages: chatMsgs })
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data?.error?.message || `OpenAI API error (${resp.status})`);
    return data?.choices?.[0]?.message?.content || 'No response.';
  }

  if (provider === 'anthropic') {
    const chatMsgs = messages.map((m) => {
      const content = [];
      if (m.image?.base64) {
        content.push({
          type: 'image',
          source: { type: 'base64', media_type: m.image.mimeType || 'image/png', data: m.image.base64 }
        });
      }
      content.push({ type: 'text', text: m.text || '' });
      return { role: m.role === 'assistant' ? 'assistant' : 'user', content };
    });
    const resp = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: model || 'claude-sonnet-4-20250514',
        max_tokens: 2048,
        system: systemPrompt,
        messages: chatMsgs
      })
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data?.error?.message || `Anthropic API error (${resp.status})`);
    return data?.content?.map((c) => c.text || '').join('\n') || 'No response.';
  }

  if (provider === 'ollama') {
    const endpoint = (baseUrl || process.env.OLLAMA_BASE_URL || 'http://localhost:11434').replace(/\/+$/, '') + '/api/chat';
    const chatMsgs = [
      { role: 'system', content: systemPrompt },
      ...messages.map((m) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.text || '',
        ...(m.image?.base64 ? { images: [m.image.base64] } : {})
      }))
    ];
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: model || 'llama3.2-vision', stream: false, messages: chatMsgs })
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data?.error || `Ollama API error (${resp.status})`);
    return data?.message?.content || 'No response.';
  }

  throw new Error(`Unsupported AI provider: ${provider}`);
}

async function handleApiChat(req, res) {
  try {
    const body = await readJsonBody(req);
    const provider = (body.provider || 'demo').toLowerCase();
    const messages = Array.isArray(body.messages) ? body.messages : [];
    if (!messages.length) return sendJson(res, 400, { error: 'Please enter a question.' });

    let apiKey = (body.apiKey || '').trim();
    if (!apiKey) {
      if (provider === 'gemini') apiKey = process.env.GEMINI_API_KEY || '';
      if (provider === 'openai') apiKey = process.env.OPENAI_API_KEY || '';
      if (provider === 'anthropic') apiKey = process.env.ANTHROPIC_API_KEY || '';
    }
    if (provider !== 'demo' && provider !== 'ollama' && provider !== 'openai-compatible' && !apiKey) {
      return sendJson(res, 400, {
        error: `No API key configured for ${provider}. Open AI Settings in the top bar to add your key (or use Demo Mode).`
      });
    }

    const reply = await chatWithProvider({
      provider,
      apiKey,
      model: body.model,
      baseUrl: body.baseUrl,
      messages,
      contextSummary: body.contextSummary
    });
    return sendJson(res, 200, { provider, reply });
  } catch (err) {
    return sendJson(res, 500, { error: err.message || 'AI tutor request failed.' });
  }
}

async function handleApiGrade(req, res) {
  try {
    const body = await readJsonBody(req);
    const provider = (body.provider || 'gemini').toLowerCase();
    const images = Array.isArray(body.images) ? body.images : [];
    const studentNotes = String(body.studentNotes || '').trim();
    if (images.length === 0 && studentNotes.length < 5) {
      return sendJson(res, 400, {
        error: 'Please write your working/explanation or upload at least one image of your worked solution.'
      });
    }

    const prompt = buildGradingPrompt({ ...body, studentNotes, hasImages: images.length > 0, gradingMode: body.gradingMode || 'final' });

    // Resolve API key from request or environment
    let apiKey = (body.apiKey || '').trim();
    if (!apiKey) {
      if (provider === 'gemini') apiKey = process.env.GEMINI_API_KEY || '';
      if (provider === 'openai') apiKey = process.env.OPENAI_API_KEY || '';
      if (provider === 'anthropic') apiKey = process.env.ANTHROPIC_API_KEY || '';
    }

    if (provider === 'demo') {
      const isDraft = body.gradingMode === 'draft';
      return sendJson(res, 200, {
        provider: 'demo',
        gradingMode: isDraft ? 'draft' : 'final',
        grading: {
          score: isDraft ? 7.0 : 8.5,
          maxScore: 10,
          verdict: isDraft ? 'Draft Feedback (Demo Mode)' : 'Solid Pass (Demo Mode)',
          transcription:
            'Demo mode active (no live AI API key configured). Received ' +
            (images.length ? `${images.length} image(s)` : 'typed working') +
            (studentNotes ? ` (${studentNotes.length} chars of written ${isDraft ? 'draft' : 'solution'})` : '') +
            '. Configure a Gemini, OpenAI, Anthropic, or local Ollama key in AI Settings for live feedback on your exact steps.',
          stepByStepFeedback: [
            {
              step: isDraft ? 'Draft Progress Check' : 'Problem Formulation & Setup',
              status: 'correct',
              comment: isDraft
                ? 'Draft received! Connect an AI provider key in AI Settings to get tailored hints on your exact intermediate steps without spoiling the answer.'
                : 'Submission processed cleanly. Connect an AI provider key in AI Settings to grade your exact mathematical derivations.'
            },
            {
              step: 'Mathematical Rigor & Edge Cases',
              status: 'partial',
              comment: 'Double-check every justification, boundary condition, and assumption (e.g., symmetry, convergence, or variance $\\sigma^2$ vs std $\\sigma$).'
            }
          ],
          strengths: [
            'Writing out intermediate steps makes verifying logic and catching sign/scaling errors much easier.'
          ],
          mistakesToFix: [
            'Switch from Demo Mode to Gemini, OpenAI, Anthropic, or Ollama in AI Settings for real AI grading & draft coaching.'
          ],
          nextStudyTip: isDraft
            ? 'Verify your intermediate equations and finish the final step, then click "Grade Final Solution".'
            : 'Compare every line of your solution against the official reference solution below.'
        }
      });
    }

    if (provider !== 'ollama' && provider !== 'openai-compatible' && !apiKey) {
      return sendJson(res, 400, {
        error: `No API key configured for ${provider}. Open AI Settings in the top bar to paste your key (or use Demo Mode).`
      });
    }

    let grading;
    if (provider === 'gemini') {
      grading = await gradeWithGemini({ apiKey, model: body.model, prompt, images });
    } else if (provider === 'openai' || provider === 'openai-compatible') {
      grading = await gradeWithOpenAI({ apiKey, model: body.model, prompt, images, baseUrl: body.baseUrl });
    } else if (provider === 'anthropic') {
      grading = await gradeWithAnthropic({ apiKey, model: body.model, prompt, images });
    } else if (provider === 'ollama') {
      grading = await gradeWithOllama({ baseUrl: body.baseUrl, model: body.model, prompt, images });
    } else {
      return sendJson(res, 400, { error: `Unsupported AI provider: ${provider}` });
    }

    return sendJson(res, 200, { provider, grading });
  } catch (err) {
    return sendJson(res, 500, { error: err.message || 'AI grading request failed.' });
  }
}

function serveStatic(req, res) {
  const urlPath = (req.url || '/').split('?')[0];
  let relPath = decodeURIComponent(urlPath === '/' ? '/index.html' : urlPath);
  const fullPath = path.normalize(path.join(PUBLIC_DIR, relPath));

  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(fullPath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': mime,
      'Cache-Control': 'no-store, no-cache, must-revalidate'
    });
    fs.createReadStream(fullPath).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/api/health' && req.method === 'GET') {
    return sendJson(res, 200, {
      status: 'ok',
      app: 'Professional Gambling',
      envKeysConfigured: {
        gemini: Boolean(process.env.GEMINI_API_KEY),
        openai: Boolean(process.env.OPENAI_API_KEY),
        anthropic: Boolean(process.env.ANTHROPIC_API_KEY),
        ollama: Boolean(process.env.OLLAMA_BASE_URL)
      }
    });
  }

  if (urlPath === '/api/grade' && req.method === 'POST') {
    return handleApiGrade(req, res);
  }

  if (urlPath === '/api/chat' && req.method === 'POST') {
    return handleApiChat(req, res);
  }

  if (urlPath === '/download/professional-gambling.apk' && req.method === 'GET') {
    const apkPath = path.join(__dirname, 'android', 'professional-gambling.apk');
    if (!fs.existsSync(apkPath)) {
      return sendJson(res, 404, { error: 'APK not built yet.' });
    }
    const stat = fs.statSync(apkPath);
    res.writeHead(200, {
      'Content-Type': 'application/vnd.android.package-archive',
      'Content-Disposition': 'attachment; filename="professional-gambling.apk"',
      'Content-Length': stat.size
    });
    return fs.createReadStream(apkPath).pipe(res);
  }

  return serveStatic(req, res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`\n  ♠ Professional Gambling — Quant Academy & Paper Terminal`);
  console.log(`  → Running at http://127.0.0.1:${PORT}\n`);
});
