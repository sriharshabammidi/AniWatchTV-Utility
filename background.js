chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "bypass_csp_and_kill_captions" && sender.tab) {

        // Security check: Verify the parent tab window origin URL is actually your streaming site
        if (!sender.tab.url || !sender.tab.url.includes("aniwatchtv.com.ro")) {
            console.warn("[Extension Security] Blocked unexpected injection execution request.");
            return;
        }

        chrome.storage.local.get({
            disableCaptions: true,
            skipIntro: true,
            skipOutro: true,
            autoPlay: true
        }, (config) => {

            chrome.scripting.executeScript({
                target: {
                    tabId: sender.tab.id,
                    frameIds: [sender.frameId]
                },
                world: "MAIN",
                args: [config],
                func: (config) => {
                    function managePlayerRuntime() {
                        if (typeof jwplayer === 'function' && jwplayer()) {
                            const player = jwplayer();
                            let isNavigating = false;

                            if (config.disableCaptions) {
                                player.on('ready', () => {
                                    player.setCurrentCaptions(0);
                                    player.setFullscreen(true);
                                });

                                player.on('captionsChanged', () => {
                                    if (player.getCurrentCaptions() !== 0) {
                                        player.setCurrentCaptions(0);
                                    }
                                });

                                if (player.getState() !== 'idle') {
                                    player.setCurrentCaptions(0);
                                    player.setFullscreen(true);
                                }
                            }

                            function checkPlayerButtons() {
                                if (config.skipIntro) {
                                    const skipIntroBtn = document.getElementById('skip-intro');
                                    if (skipIntroBtn) skipIntroBtn.click();
                                }

                                const skipOutroBtn = document.getElementById('skip-outro');
                                if (skipOutroBtn && !isNavigating) {
                                    if (config.skipOutro) {
                                        if (config.autoPlay) {
                                            isNavigating = true;
                                            window.parent.postMessage({ type: "ANIME_VIDEO_ENDED" }, "*");
                                            player.setFullscreen(false);
                                            observer.disconnect();
                                        } else {
                                            skipOutroBtn.click();
                                        }
                                    }
                                }
                            }

                            checkPlayerButtons();

                            const observer = new MutationObserver(() => {
                                checkPlayerButtons();
                            });

                            observer.observe(document.body, {
                                childList: true,
                                subtree: true
                            });

                        } else {
                            setTimeout(managePlayerRuntime, 300);
                        }
                    }
                    managePlayerRuntime();
                }
            }).catch(err => console.error("[Background Runtime Error]", err));
        });
    }
});
