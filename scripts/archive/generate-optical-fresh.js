
const { spawn } = require('child_process');
const fs = require('fs');
require('dotenv').config();

const server = spawn('stitch-mcp-server');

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

let currentProjectId = null;

server.stdout.on('data', (data) => {
    try {
        const response = JSON.parse(data.toString());
        if (response.id === 1 && response.result) {
            // Project created
            const msg = response.result.content.find(c => c.type === 'text').text;
            currentProjectId = msg.match(/ID: ([a-z0-9-]+)/i)[1];
            console.log('✅ Proyecto creado con ID:', currentProjectId);
            
            sendRequest('generate_screen', {
                projectId: currentProjectId,
                prompt: 'Landing page for a luxury eyewear shop. Aesthetic: "macOS Liquid Glass UI" with intense backdrop-filter: blur(40px), rounded-3xl edges, and vibrant blue/purple glow blobs on white glass background. Header, Hero, Showcase, Contact.',
                deviceType: 'DESKTOP'
            }, 2);
        } else if (response.id === 2 && response.result) {
            // Screen generated
            const msg = response.result.content.find(c => c.type === 'text').text;
            const screenId = msg.match(/Screen ID: ([a-z0-9]+)/i)[1];
            console.log('✅ Screen ID obtenido:', screenId);
            
            sendRequest('get_screen_code', { projectId: currentProjectId, screenId: screenId }, 3);
        } else if (response.id === 3 && response.result) {
            // Code fetched
            const htmlContent = response.result.content.find(c => c.type === 'text');
            fs.writeFileSync('screens/optical-center-stitch-FINAL.html', htmlContent.text);
            console.log('✅ DISEÑO REAL GENERADO Y GUARDADO EN PROYECTO NUEVO.');
            process.exit(0);
        } else if (response.error || (response.result && response.result.isError)) {
            console.error('❌ ERROR:', response.error || response.result.content);
            process.exit(1);
        }
    } catch (e) { }
});

console.log('🚀 Creando nuevo proyecto y generando diseño (Liquid Glass)...');
sendRequest('create_project', { title: 'Centro Optico Liquid Glass' }, 1);

setTimeout(() => { process.exit(1); }, 240000); // 4 minutos para el flujo completo
