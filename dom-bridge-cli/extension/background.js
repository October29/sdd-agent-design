// Background service worker for DOM Bridge CLI

chrome.commands.onCommand.addListener((command) => {
    if (command === 'capture-dom') {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs[0]) {
                chrome.tabs.sendMessage(tabs[0].id, { action: 'capture' });
            }
        });
    }
});
