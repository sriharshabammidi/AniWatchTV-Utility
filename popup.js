const keys = ['disableCaptions', 'skipIntro', 'skipOutro', 'autoPlay'];

async function initPopup() {
    // Query the current active browser window tab
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // Verify if the active page domain matches your anime site target
    if (tab && tab.url && tab.url.includes("aniwatchtv.com.ro")) {
        // Load saved configurations
        chrome.storage.local.get(keys, (settings) => {
            keys.forEach(key => {
                document.getElementById(key).checked = settings[key] !== false;
            });
        });

        // Save configurations on changes
        keys.forEach(key => {
            document.getElementById(key).addEventListener('change', (e) => {
                chrome.storage.local.set({ [key]: e.target.checked });
            });
        });
    } else {
        // Lock the interface if the user is on Google, GitHub, etc.
        document.getElementById('controls').classList.add('disabled');
        document.getElementById('warning').style.display = 'block';
    }
}

initPopup();
