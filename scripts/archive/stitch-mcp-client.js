
const { spawn } = require('child_process');
const fs = require('fs');
require('dotenv').config();

// Script para actuar como cliente MCP del servidor Stitch
const server = spawn('stitch-mcp-server');

let requestId = 1;

function sendRequest(method, params) {
    const request = {
        jsonrpc: '2.0',
        id: requestId++,
        method: method,
        params: params
    };
    server.stdin.write(JSON.stringify(request) + '\n');
}

server.stdout.on('data', (data) => {
    const response = JSON.parse(data.toString());
    if (response.result && response.result.htmlCode) {
        fs.writeFileSync('screens/lawyer-landing-REAL-STITCH-AI.html', response.result.htmlCode);
        console.log('✅ DISEÑO REAL GENERADO POR STITCH AI Y GUARDADO.');
        process.exit(0);
    } else if (response.error) {
        console.error('❌ ERROR DEL SERVIDOR STITCH:', response.error);
        process.exit(1);
    }
});

console.log('🔗 Conectando con Stitch MCP Server...');
sendRequest('generate_screen_from_text', {
    projectId: '15141220896017712310',
    prompt: 'Elegant criminal defense lawyer landing page. Name: Dra. Elena Vance. Atmosphere: Marble Sentinel. Palette: #FFFFFF, #1B1B1B, #D4AF37 accent. Typography: Serif headlines. Layout: Hero, Philosophy, Services Grid, Contact.',
    deviceType: 'DESKTOP'
});

setTimeout(() => {
    console.log('⏳ Tiempo de espera agotado. Verifica la conexión con Stitch.');
    process.exit(1);
}, 30000); // 30 segundos de margen para la generación
