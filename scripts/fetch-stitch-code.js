
const { spawn } = require('child_process');
const fs = require('fs');
require('dotenv').config();

const server = spawn('stitch-mcp-server');
const PROJECT_ID = '15141220896017712310';
const SCREEN_ID = '54dd230c95f449bebcccb8e4a3f4e2c2';

function sendRequest(method, params) {
    const request = {
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/call',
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
            const htmlContent = response.result.content.find(c => c.type === 'text');
            if (htmlContent) {
                fs.writeFileSync('screens/lawyer-landing-STITCH-AI-FINAL.html', htmlContent.text);
                console.log('✅ CÓDIGO HTML REAL DE STITCH DESCARGADO Y GUARDADO.');
                process.exit(0);
            }
        } else if (response.error) {
            console.error('❌ ERROR STITCH:', response.error);
            process.exit(1);
        }
    } catch (e) { }
});

console.log('🔗 Descargando el código HTML real para el Screen ID: ' + SCREEN_ID);
sendRequest('get_screen_code', {
    projectId: PROJECT_ID,
    screenId: SCREEN_ID
});

setTimeout(() => { process.exit(1); }, 30000);
