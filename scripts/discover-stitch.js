
const { spawn } = require('child_process');
require('dotenv').config();

const server = spawn('stitch-mcp-server');

function sendRequest(method, params = {}) {
    const request = {
        jsonrpc: '2.0',
        id: 1,
        method: method,
        params: params
    };
    server.stdin.write(JSON.stringify(request) + '\n');
}

server.stdout.on('data', (data) => {
    try {
        const response = JSON.parse(data.toString());
        console.log('--- RESPUESTA DEL SERVIDOR ---');
        console.log(JSON.stringify(response, null, 2));
        process.exit(0);
    } catch (e) {
        console.log('Esperando JSON válido...');
    }
});

// En MCP, el método estándar para listar herramientas es 'list_tools' o 'tools/list'
console.log('🔍 Descubriendo herramientas disponibles...');
sendRequest('tools/list');

setTimeout(() => { process.exit(1); }, 5000);
