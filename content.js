if (window.location.hostname.includes("as-cdn21.top")) {
    function initIframePlayer() {
        const video = document.querySelector('video.jw-video.jw-reset');
        if (video) {
            chrome.runtime.sendMessage({ action: "bypass_csp_and_kill_captions" });

            video.addEventListener('ended', () => {
                chrome.storage.local.get({ autoPlay: true }, (config) => {
                    if (config.autoPlay) {
                        window.parent.postMessage({ type: "ANIME_VIDEO_ENDED" }, "*");
                    }
                });
            });
        } else {
            setTimeout(initIframePlayer, 1000);
        }
    }
    initIframePlayer();
}