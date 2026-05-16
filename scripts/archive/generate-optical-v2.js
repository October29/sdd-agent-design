
const { spawn } = require('child_process');
const fs = require('fs');
require('dotenv').config();

const server = spawn('stitch-mcp-server');
const PROJECT_ID = '15141220896017712310';

function sendRequest(method, params, requestId) {
    const request = {
        jsonrpc: '2.0',
        id: requestId,
        method: 'tools/call',
        params: {
            name: method,
            arguments: params
        }
    };
    server.stdin.write(JSON.stringify(request) + '\n');
}

server.stdout.on('data', (data) => {
    console.log('--- RESPUESTA SERVIDOR ---');
    console.log(data.toString());
    try {
        const response = JSON.parse(data.toString());
        if (response.id === 1 && response.result) {
            // Screen generated, now fetch code
            const screenIdMatch = response.result.content.find(c => c.type === 'text');
            const screenId = screenIdMatch.text.match(/Screen ID: ([a-z0-9]+)/i)[1];
            console.log('✅ Screen ID obtenido:', screenId);
            sendRequest('get_screen_code', { projectId: PROJECT_ID, screenId: screenId }, 2);
        } else if (response.id === 2 && response.result) {
            // Code fetched
            const htmlContent = response.result.content.find(c => c.type === 'text');
            fs.writeFileSync('screens/optical-center-stitch-v2.html', htmlContent.text);
            console.log('✅ DISEÑO REAL GENERADO Y GUARDADO (v2).');
            process.exit(0);
        } else if (response.error) {
            console.error('❌ ERROR:', response.error);
            process.exit(1);
        }
    } catch (e) { }
});

console.log('🚀 Iniciando flujo de dos pasos (generate + fetch)...');
sendRequest('generate_screen', {
    projectId: PROJECT_ID,
    prompt: 'Landing page for a luxury eyewear shop. Aesthetic: "macOS Liquid Glass UI" with backdrop-filter: blur(40px), ultra-rounded 24px edges, and vibrant blue/purple glow blobs on white glass background. Structure: Glass Header, Hero, 3 Showcase Cards, Appointment Form.',
    deviceType: 'DESKTOP'
}, 1);

setTimeout(() => { process.exit(1); }, 180000);
