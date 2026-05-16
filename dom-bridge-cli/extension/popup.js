function updateStatus() {
    fetch('http://localhost:7070/status')
        .then(res => res.json())
        .then(data => {
            const statusEl = document.getElementById('status');
            statusEl.textContent = '● Server Online';
            statusEl.className = 'status online';

            const last = data.lastCapture;
            if (last && last.timestamp) {
                const time = new Date(last.timestamp).toLocaleTimeString();
                document.getElementById('last-capture').innerHTML = `
                    Last: ${time}<br>
                    ${last.title.substring(0, 20)}...<br>
                    Size: ${(last.size / 1024).toFixed(1)} KB
                `;
            }
        })
        .catch(() => {
            const statusEl = document.getElementById('status');
            statusEl.textContent = '○ Server Offline';
            statusEl.className = 'status offline';
        });
}

document.getElementById('capture-btn').addEventListener('click', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]) {
            chrome.tabs.sendMessage(tabs[0].id, { action: 'capture' });
        }
    });
});

updateStatus();
setInterval(updateStatus, 3000);
