import http from 'http';

/**
 * prompt-compressor.js: Optimizador elástico de prompts usando IA Local (Ollama).
 * Versión mejorada con API chat y system prompts optimizados.
 */

const MODEL = 'gemma4:e2b';
const TIMEOUT = 120000; // 2 minutos para prompts largos

async function compress() {
  const originalPrompt = process.argv[2];
  const level = process.argv[3] || 2;

  if (!originalPrompt) {
    console.error('❌ Error: No se proporcionó un prompt.');
    process.exit(1);
  }

  const systemPrompts = {
    1: "Remove greetings, filler words, and redundancies. Keep original language. Output ONLY the compressed text, no explanations.",
    2: "Compress this prompt into a single line: TASK: <what> | CTX: <context> | CON: <constraints> | OUT: <output format> | KW: <keywords>. Keep all technical terms. NO prose, NO explanations, NO examples. Output ONLY the compressed format.",
    3: "OUTPUT ONLY: TASK: <action> | CTX: <background> | CON: <limits> | OUT: <result format> | KW: <tech terms>. NO commentary. NO examples. Pure compression."
  };

  const postData = JSON.stringify({
    model: MODEL,
    messages: [
      { role: 'system', content: systemPrompts[level] },
      { role: 'user', content: originalPrompt }
    ],
    stream: false,
    options: { temperature: 0.1, num_predict: 512 }
  });

  const options = {
    hostname: '127.0.0.1',
    port: 11434,
    path: '/api/chat',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  const startTime = Date.now();

  const req = http.request(options, (res) => {
    let body = '';
    res.setEncoding('utf8');
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
      try {
        const response = JSON.parse(body);
        if (response.error) {
          fallback(originalPrompt, `Ollama Error: ${response.error}`);
          return;
        }

        const optimizedPrompt = response.message.content.trim();
        const duration = (Date.now() - startTime) / 1000;

        const originalChars = originalPrompt.length;
        const optimizedChars = optimizedPrompt.length;
        const savingPercent = Math.round(((originalChars - optimizedChars) / originalChars) * 100);

        console.log("\n--- 🚀 PROMPT OPTIMIZED (LOCAL-FIRST) ---");
        console.log(`📡 Model: ${MODEL} | ⏱️ Time: ${duration}s`);
        console.log(`📊 Saving: ${savingPercent}% characters`);
        console.log(`📂 Format: Technical English / YAML`);
        console.log("-----------------------------------------");
        console.log(optimizedPrompt);
        console.log("-----------------------------------------\n");
      } catch (e) {
        fallback(originalPrompt, "JSON Parse Error");
      }
    });
  });

  req.on('error', (e) => fallback(originalPrompt, e.message));

  req.setTimeout(TIMEOUT, () => {
    req.destroy();
    fallback(originalPrompt, "Timeout exceeded");
  });

  req.write(postData);
  req.end();
}

function fallback(prompt, reason) {
  console.log(`\n--- ⚠️  OLLAMA BYPASSED (${reason}) ---`);
  console.log("📡 Mode: Direct (Original prompt preserved)");
  console.log("-----------------------------------------");
  console.log(prompt);
  console.log("-----------------------------------------\n");
}

compress();