// Content script for DOM Bridge CLI

function capture() {
    const selection = window.getSelection().toString();
    const content = selection || document.body.innerText;
    const isSelection = !!selection;

    const payload = {
        url: window.location.href,
        title: document.title,
        timestamp: new Date().toISOString(),
        content: content.trim(),
        selection_only: isSelection
    };

    fetch('http://localhost:7070/capture', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    })
    .then(response => {
        if (response.ok) {
            flashFeedback(true);
        } else {
            flashFeedback(false);
        }
    })
    .catch(err => {
        console.error('[DOM Bridge] Error sending capture:', err);
        flashFeedback(false);
    });
}

function flashFeedback(success) {
    const flash = document.createElement('div');
    flash.style.position = 'fixed';
    flash.style.top = '0';
    flash.style.left = '0';
    flash.style.width = '100vw';
    flash.style.height = '100vh';
    flash.style.pointerEvents = 'none';
    flash.style.zIndex = '2147483647';
    flash.style.transition = 'background-color 0.3s ease';
    flash.style.backgroundColor = success ? 'rgba(74, 222, 128, 0.3)' : 'rgba(248, 113, 113, 0.3)';
    
    document.body.appendChild(flash);
    
    setTimeout(() => {
        flash.style.backgroundColor = 'transparent';
        setTimeout(() => flash.remove(), 300);
    }, 200);
}

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'capture') {
        capture();
        sendResponse({ status: 'capturing' });
    }
});
