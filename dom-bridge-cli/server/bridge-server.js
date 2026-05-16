const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn, exec } = require('child_process');

const PORT = 7070;
const BRIDGE_DIR = path.join(os.homedir(), '.bridge');
const CONTEXT_FILE = path.join(BRIDGE_DIR, 'context.md');
const HISTORY_DIR = path.join(BRIDGE_DIR, 'history');
const TEMP_INPUT_FILE = '/tmp/dom-bridge-input.txt';
const TEMP_OUTPUT_FILE = '/tmp/dom-bridge-last.txt';

// Ensure directories exist
if (!fs.existsSync(BRIDGE_DIR)) fs.mkdirSync(BRIDGE_DIR, { recursive: true });
if (!fs.existsSync(HISTORY_DIR)) fs.mkdirSync(HISTORY_DIR, { recursive: true });

function sendNotification(title, message) {
    const escapedMessage = message.replace(/"/g, '\\"').replace(/'/g, "'\\''");
    exec(`notify-send -t 5000 "DOM Bridge: ${title}" "${escapedMessage}"`);
}

function launchPopUp(filePath) {
    console.log(`[BRIDGE] Launching pop-up for: ${filePath}`);
    const child = spawn('bridge-popup', [filePath], {
        detached: true,
        stdio: 'ignore',
        env: process.env
    });
    child.unref();
}

function runAIProcess(finalPrompt, contextForHistory, url = "Universal Input") {
    sendNotification("IA Procesando", "Analizando contenido...");
    
    // Save to history before processing
    const timestamp = new Date().toISOString();
    const mdContent = `> [!IMPORTANT]\n> Fuente: ${url}\n> Fecha: ${timestamp}\n\n---\n\n${contextForHistory}`;
    fs.writeFileSync(CONTEXT_FILE, mdContent);
    const histFile = path.join(HISTORY_DIR, `${Date.now()}.md`);
    fs.writeFileSync(histFile, mdContent);

    // Rotate history
    const files = fs.readdirSync(HISTORY_DIR)
        .map(name => ({ name, time: fs.statSync(path.join(HISTORY_DIR, name)).mtime.getTime() }))
        .sort((a, b) => b.time - a.time);
    if (files.length > 10) {
        files.slice(10).forEach(f => fs.unlinkSync(path.join(HISTORY_DIR, f.name)));
    }

    // Process with Gemini
    const gemini = spawn('gemini', [finalPrompt]);
    let stdout = '';
    let stderr = '';

    gemini.stdout.on('data', (data) => { stdout += data; });
    gemini.stderr.on('data', (data) => { stderr += data; });

    gemini.on('close', (code) => {
        if (code !== 0) {
            console.error(`[BRIDGE] IA Process failed: ${stderr}`);
            sendNotification("Error IA", "No se pudo obtener respuesta.");
            return;
        }

        const response = stdout.trim() || "La IA no devolvió contenido.";
        fs.writeFileSync(TEMP_OUTPUT_FILE, response);
        launchPopUp(TEMP_OUTPUT_FILE);
    });
}

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    if (req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            try {
                const data = JSON.parse(body);
                
                if (req.url === '/capture') {
                    const { content, url } = data;
                    const prompt = `Analiza y resume el siguiente contenido web de forma concisa:\n\n${content}`;
                    runAIProcess(prompt, content, url);
                } else if (req.url === '/ask') {
                    const { prompt, context } = data;
                    const finalPrompt = `Contexto:\n${context || 'Sin contexto adicional'}\n\nPregunta: ${prompt}`;
                    runAIProcess(finalPrompt, context || prompt, "Manual Ask");
                }

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ status: 'success' }));
            } catch (err) {
                res.writeHead(400);
                res.end(JSON.stringify({ error: err.message }));
            }
        });
    } else if (req.method === 'GET' && req.url === '/status') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'online', version: '5.0-power' }));
    } else {
        res.writeHead(404);
        res.end();
    }
});

server.listen(PORT, '127.0.0.1', () => {
    console.log(`[BRIDGE V5] Power Server listening on http://127.0.0.1:${PORT}`);
});
