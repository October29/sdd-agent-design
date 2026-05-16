
const { spawn } = require('child_process');
const fs = require('fs');
require('dotenv').config();

const server = spawn('stitch-mcp-server');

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
                fs.writeFileSync('screens/optical-center-stitch.html', htmlContent.text);
                console.log('✅ DISEÑO REAL GENERADO POR STITCH AI Y GUARDADO.');
                process.exit(0);
            }
        } else if (response.error) {
            console.error('❌ ERROR STITCH:', response.error);
            process.exit(1);
        }
    } catch (e) { }
});

console.log('🚀 Generando Centro Óptico (Liquid Glass) con la IA de Stitch...');
sendRequest('generate_and_fetch_code', {
    projectId: '15141220896017712310',
    prompt: `Landing page for a luxury eyewear shop. Aesthetic: "macOS Liquid Glass UI" (high-fidelity glassmorphism). 
    Background: colorful moving liquid blobs (blue and purple). 
    Structure: Glass Header, Hero with vibrant glow, 3 Showcase Cards with intense backdrop-filter blur, Appointment Form. 
    Colors: #3B82F6, #A855F7. 
    Rounded: 24px.`,
    deviceType: 'DESKTOP'
});

setTimeout(() => { process.exit(1); }, 180000);
