
const { spawn } = require('child_process');
require('dotenv').config();

const server = spawn('stitch-mcp-server');

function sendRequest(method, params = {}) {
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
            console.log(response.result.content[0].text);
        } else {
            console.log(JSON.stringify(response, null, 2));
        }
        process.exit(0);
    } catch (e) {
        // Wait for full JSON
    }
});

sendRequest('list_screens', { projectId: '15141220896017712310' });

setTimeout(() => { process.exit(1); }, 10000);
