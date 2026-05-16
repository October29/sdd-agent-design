
const { spawn } = require('child_process');
const fs = require('fs');
require('dotenv').config();

const server = spawn('stitch-mcp-server');

function sendRequest(method, params) {
    const request = {
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/call', // En el protocolo MCP v1.0 se usa tools/call
        params: {
            name: method,
            arguments: params
        }
    };
    server.stdin.write(JSON.stringify(request) + '\n');
}

server.stdout.on('data', (data) => {
    try {
        const response = JSON.parse(data.toString());
        if (response.result && response.result.content) {
            // El contenido de la herramienta suele venir en un array 'content'
            const htmlContent = response.result.content.find(c => c.type === 'text');
            if (htmlContent) {
                fs.writeFileSync('screens/lawyer-landing-STITCH-AI-FINAL.html', htmlContent.text);
                console.log('✅ DISEÑO REAL GENERADO POR STITCH AI Y GUARDADO.');
                process.exit(0);
            }
        } else if (response.error) {
            console.error('❌ ERROR STITCH:', response.error);
            process.exit(1);
        }
    } catch (e) {
        // Ignorar fragmentos que no sean JSON completo
    }
});

console.log('🚀 Generando landing page con la IA de Stitch...');
sendRequest('generate_and_fetch_code', {
    projectId: '15141220896017712310',
    prompt: 'Elegant criminal defense lawyer landing page for Dra. Elena Vance. Atmosphere: Marble Sentinel. Palette: Marble White, Oxford Gray, Old Gold accent. Typography: Serif headlines. Layout: Hero with prominent title, Philosophy quote section, 2x2 Services Grid, and Contact form.',
    deviceType: 'DESKTOP'
});

setTimeout(() => {
    console.log('⏳ Timeout: La generación tomó demasiado tiempo.');
    process.exit(1);
}, 180000); // 3 minutos para diseños complejos
