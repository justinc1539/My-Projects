javascript:(function(){
    if (document.getElementById('mobile-video-gui')) return;

    let videos = document.querySelectorAll("video");
    let currentIndex = videos.length > 0 ? 0 : null;
    let highlightOutline = true;
    let durationOutlineIndex = 2;
    const durationRounding = [null, -1, 2];
    const navModifiers = [0.05, 0.25, 1, 5, 30];
    const speedModifiers = [0.0001, 0.001, 0.01, 0.1, 0.25, 0.5, 1, 5, 10];
    let currentTextIndex = -1;
    let textBoxes = [];

    const styles = document.createElement('style');
    styles.textContent = `
        #mobile-video-gui {
            position: fixed;
            bottom: 15px;
            right: 15px;
            background: rgba(20, 20, 20, 0.9);
            color: white;
            padding: 12px;
            border-radius: 12px;
            font-family: Arial, sans-serif;
            z-index: 999999;
            display: flex;
            flex-direction: column;
            gap: 8px;
            box-shadow: 0 4px 16px rgba(0,0,0,0.6);
            backdrop-filter: blur(5px);
            max-width: 90vw;
            max-height: 80vh;
        }
        #mobile-video-gui.minimized .mvg-content {
            display: none;
        }
        .mvg-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid #444;
            padding-bottom: 6px;
            margin-bottom: 4px;
        }
        .mvg-title {
            font-size: 12px;
            color: #aaa;
            font-weight: bold;
        }
        .mvg-content {
            display: flex;
            flex-direction: column;
            gap: 6px;
            overflow-y: auto;
            max-height: 70vh;
            padding-right: 4px;
        }
        .mvg-section {
            font-size: 10px;
            color: #3b82f6;
            font-weight: bold;
            margin-top: 4px;
            text-transform: uppercase;
        }
        .mvg-row {
            display: flex;
            gap: 4px;
            flex-wrap: wrap;
        }
        .mvg-btn {
            background: #262626;
            color: white;
            border: 1px solid #444;
            padding: 6px 10px;
            font-size: 12px;
            font-weight: bold;
            border-radius: 6px;
            cursor: pointer;
            touch-action: manipulation;
            flex: 1;
            min-width: calc(33% - 4px);
            text-align: center;
        }
        .mvg-btn:active {
            background: #3b82f6;
        }
        .mvg-btn-action {
            background: #1e3a8a;
            border-color: #3b82f6;
        }
        #mobile-video-overlay {
            position: fixed;
            top: 10%;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0, 0, 0, 0.85);
            color: white;
            padding: 8px 16px;
            border-radius: 6px;
            font-family: Arial, sans-serif;
            font-size: 14px;
            font-weight: bold;
            z-index: 999999;
            opacity: 0;
            transition: opacity 0.2s ease-in-out;
            pointer-events: none;
            max-width: 80vw;
            text-align: center;
            white-space: pre-wrap;
        }
        #mobile-video-overlay.show {
            opacity: 1;
        }
        .highlighted {
            outline: 4px solid #3b82f6 !important;
            outline-offset: 4px;
        }
    `;
    document.head.appendChild(styles);

    const overlay = document.createElement('div');
    overlay.id = 'mobile-video-overlay';
    document.body.appendChild(overlay);

    const gui = document.createElement('div');
    gui.id = 'mobile-video-gui';
    gui.innerHTML = `
        <div class="mvg-header">
            <span class="mvg-title">Video Control Hub</span>
            <button class="mvg-btn" id="mvg-toggle-min" style="min-width:auto; padding:2px 8px; font-size:14px;">-</button>
        </div>
        <div class="mvg-content">
            <div class="mvg-section">Selecting Video</div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-end-prog">Esc / End</button>
                <button class="mvg-btn" id="mvg-restart">Restart ` + "`" + `</button>
            </div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-prev-vid">Prev Vid</button>
                <button class="mvg-btn" id="mvg-next-vid">Next Vid</button>
            </div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-next-box">Next Input</button>
                <button class="mvg-btn" id="mvg-prev-box">Prev Input</button>
            </div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-toggle-outline">Outline H/D</button>
                <button class="mvg-btn" id="mvg-toggle-duration">Duration Mode</button>
            </div>

            <div class="mvg-section">Play / Pause</div>
            <div class="mvg-row">
                <button class="mvg-btn mvg-btn-action" id="mvg-play">Play / Pause (Space/K)</button>
            </div>

            <div class="mvg-section">Controls</div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-fs">Fullscreen</button>
                <button class="mvg-btn" id="mvg-controls">Native Controls</button>
            </div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-loop">Loop Toggle</button>
                <button class="mvg-btn" id="mvg-pip">PiP Mode</button>
            </div>

            <div class="mvg-section">Navigation</div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-frame-back">-1 Frame</button>
                <button class="mvg-btn" id="mvg-frame-fwd">+1 Frame</button>
            </div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-nav-back">- Nav Mod</button>
                <button class="mvg-btn" id="mvg-nav-fwd">+ Nav Mod</button>
                <button class="mvg-btn" id="mvg-j">- 2x Mod</button>
                <button class="mvg-btn" id="mvg-l">+ 2x Mod</button>
            </div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-nav-dec">Dec Nav Mod</button>
                <button class="mvg-btn" id="mvg-nav-inc">Inc Nav Mod</button>
            </div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-undo">Undo Nav</button>
                <button class="mvg-btn" id="mvg-redo">Redo Nav</button>
            </div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-pct-0">0%</button>
                <button class="mvg-btn" id="mvg-pct-2">25%</button>
                <button class="mvg-btn" id="mvg-pct-5">50%</button>
                <button class="mvg-btn" id="mvg-pct-7">75%</button>
                <button class="mvg-btn" id="mvg-pct-9">90%</button>
            </div>

            <div class="mvg-section">Volume</div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-vol-down">Vol -</button>
                <button class="mvg-btn" id="mvg-vol-up">Vol +</button>
                <button class="mvg-btn" id="mvg-mute">Mute</button>
            </div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-volmod-dec">Dec Vol Mod</button>
                <button class="mvg-btn" id="mvg-volmod-inc">Inc Vol Mod</button>
            </div>

            <div class="mvg-section">Playback Rate / Speed</div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-speed-reset">Reset Speed</button>
                <button class="mvg-btn" id="mvg-speed-dec">- Speed</button>
                <button class="mvg-btn" id="mvg-speed-inc">+ Speed</button>
            </div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-smod-dec">Dec Speed Mod</button>
                <button class="mvg-btn" id="mvg-smod-inc">Inc Speed Mod</button>
            </div>

            <div class="mvg-section">Replay & Cuts</div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-replay-cycle">Cycle Replay/Cuts</button>
                <button class="mvg-btn" id="mvg-replay-off">Disable Replay</button>
            </div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-replay-start">Set Replay Start</button>
                <button class="mvg-btn" id="mvg-replay-end">Set Replay End</button>
            </div>
            <div class="mvg-row">
                <button class="mvg-btn" id="mvg-cut-custom">Custom Cut (1-9)</button>
                <button class="mvg-btn" id="mvg-cut-delete">Delete Cut (1-9)</button>
                <button class="mvg-btn" id="mvg-cut-finish">Finish/Confirm Cut</button>
            </div>
        </div>
    `;
    document.body.appendChild(gui);

    function flashIndicator(text, showTime=1500) {
        overlay.innerText = text;
        overlay.classList.add('show');
        clearTimeout(overlay.timer);
        overlay.timer = setTimeout(() => overlay.classList.remove('show'), showTime);
    }

    function getActiveVideo() {
        videos = document.querySelectorAll("video");
        if (videos.length === 0) return null;
        if (currentIndex === null || currentIndex >= videos.length) currentIndex = 0;
        const v = videos[currentIndex];
        if (!("replayStart" in v)) v.replayStart = 0;
        if (!("replayEnd" in v)) v.replayEnd = v.duration || 100;
        if (!("cuts" in v)) v.cuts = [];
        if (!("navModIter" in v)) v.navModIter = 2;
        if (!("speedModIter" in v)) v.speedModIter = 6;
        if (!("replay" in v)) v.replay = false;
        if (!("allowCuts" in v)) v.allowCuts = false;
        if (!("cutIter" in v)) v.cutIter = "";
        if (!("deleteCutIter" in v)) v.deleteCutIter = "";
        if (!("volMod" in v)) v.volMod = 0.1;
        if (!("savedTimeStamps" in v)) v.savedTimeStamps = [];
        if (!("savedUndos" in v)) v.savedUndos = [];
        return v;
    }

    function updateHighlight() {
        videos.forEach((v, i) => {
            if (i === currentIndex && highlightOutline) {
                v.classList.add('highlighted');
            } else {
                v.classList.remove('highlighted');
            }
        });
    }

    // Minimize / Maximize Button logic (- turns to +)
    let minimized = false;
    document.getElementById('mvg-toggle-min').onclick = () => {
        minimized = !minimized;
        gui.classList.toggle('minimized', minimized);
        document.getElementById('mvg-toggle-min').innerText = minimized ? '+' : '-';
    };

    // Selecting Video & General
    document.getElementById('mvg-end-prog').onclick = () => {
        currentIndex = null;
        videos.forEach(v => v.classList.remove('highlighted'));
        flashIndicator("Disabled Program");
    };
    document.getElementById('mvg-restart').onclick = () => {
        videos = document.querySelectorAll("video");
        currentIndex = videos.length > 0 ? 0 : null;
        updateHighlight();
        flashIndicator("Enabled Program");
    };
    document.getElementById('mvg-prev-vid').onclick = () => {
        videos = document.querySelectorAll("video");
        if (videos.length === 0) return;
        currentIndex = currentIndex <= 0 ? videos.length - 1 : currentIndex - 1;
        updateHighlight();
        flashIndicator(`Selected Video ${currentIndex + 1}`);
    };
    document.getElementById('mvg-next-vid').onclick = () => {
        videos = document.querySelectorAll("video");
        if (videos.length === 0) return;
        currentIndex = currentIndex >= videos.length - 1 ? 0 : currentIndex + 1;
        updateHighlight();
        flashIndicator(`Selected Video ${currentIndex + 1}`);
    };
    document.getElementById('mvg-next-box').onclick = () => {
        textBoxes = [...document.querySelectorAll("input"), ...document.querySelectorAll("textarea")];
        if (textBoxes.length === 0) { flashIndicator("No text boxes found"); return; }
        currentTextIndex = (currentTextIndex + 1) % textBoxes.length;
        textBoxes[currentTextIndex].focus();
        flashIndicator(`Selected Text Box ${currentTextIndex + 1}`);
    };
    document.getElementById('mvg-prev-box').onclick = () => {
        textBoxes = [...document.querySelectorAll("input"), ...document.querySelectorAll("textarea")];
        if (textBoxes.length === 0) { flashIndicator("No text boxes found"); return; }
        currentTextIndex = currentTextIndex <= 0 ? textBoxes.length - 1 : currentTextIndex - 1;
        textBoxes[currentTextIndex].focus();
        flashIndicator(`Selected Text Box ${currentTextIndex + 1}`);
    };
    document.getElementById('mvg-toggle-outline').onclick = () => {
        highlightOutline = !highlightOutline;
        updateHighlight();
        flashIndicator(`Outline ${highlightOutline ? "Enabled" : "Disabled"}`);
    };
    document.getElementById('mvg-toggle-duration').onclick = () => {
        durationOutlineIndex = (durationOutlineIndex + 1) % durationRounding.length;
        flashIndicator(`Duration Mode Changed`);
    };

    // Play/Pause
    document.getElementById('mvg-play').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            v.paused ? v.play() : v.pause();
            flashIndicator(v.paused ? "Paused" : "Playing");
        } else {
            flashIndicator("No video selected");
        }
    };

    // Controls
    document.getElementById('mvg-fs').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            if (!document.fullscreenElement) {
                if (v.requestFullscreen) v.requestFullscreen();
                else if (v.webkitRequestFullscreen) v.webkitRequestFullscreen();
            } else {
                if (document.exitFullscreen) document.exitFullscreen();
            }
        }
    };
    document.getElementById('mvg-controls').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            v.controls = !v.controls;
            flashIndicator(`Controls ${v.controls ? "Enabled" : "Disabled"}`);
        }
    };
    document.getElementById('mvg-loop').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            v.loop = !v.loop;
            flashIndicator(`Loop ${v.loop ? "Enabled" : "Disabled"}`);
        }
    };
    document.getElementById('mvg-pip').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            if (document.pictureInPictureElement) {
                document.exitPictureInPicture();
                flashIndicator("Exited PiP");
            } else if (v.requestPictureInPicture) {
                v.requestPictureInPicture();
                flashIndicator("Entered PiP");
            }
        }
    };

    // Navigation
    const getFps = (v) => {
        const q = v.getVideoPlaybackQuality?.();
        return (q && q.totalVideoFrames && q.totalFrameDelay) ? q.totalVideoFrames / q.totalFrameDelay : 30;
    };
    document.getElementById('mvg-frame-back').onclick = () => {
        const v = getActiveVideo();
        if (v) { v.currentTime -= 1 / getFps(v); flashIndicator("-1 frame"); }
    };
    document.getElementById('mvg-frame-fwd').onclick = () => {
        const v = getActiveVideo();
        if (v) { v.currentTime += 1 / getFps(v); flashIndicator("+1 frame"); }
    };
    document.getElementById('mvg-nav-back').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            v.savedTimeStamps.push([v.currentTime, "Nav back"]);
            v.currentTime = Math.max(0, v.currentTime - navModifiers[v.navModIter]);
            flashIndicator(`-${navModifiers[v.navModIter]}s`);
        }
    };
    document.getElementById('mvg-nav-fwd').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            v.savedTimeStamps.push([v.currentTime, "Nav fwd"]);
            v.currentTime = Math.min(v.duration, v.currentTime + navModifiers[v.navModIter]);
            flashIndicator(`+${navModifiers[v.navModIter]}s`);
        }
    };
    document.getElementById('mvg-j').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            v.savedTimeStamps.push([v.currentTime, "Nav j"]);
            v.currentTime = Math.max(0, v.currentTime - 2 * navModifiers[v.navModIter]);
            flashIndicator(`-${2 * navModifiers[v.navModIter]}s`);
        }
    };
    document.getElementById('mvg-l').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            v.savedTimeStamps.push([v.currentTime, "Nav l"]);
            v.currentTime = Math.min(v.duration, v.currentTime + 2 * navModifiers[v.navModIter]);
            flashIndicator(`+${2 * navModifiers[v.navModIter]}s`);
        }
    };
    document.getElementById('mvg-nav-dec').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            v.navModIter = Math.max(v.navModIter - 1, 0);
            flashIndicator(`Mod: ${navModifiers[v.navModIter]}s`);
        }
    };
    document.getElementById('mvg-nav-inc').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            v.navModIter = Math.min(v.navModIter + 1, navModifiers.length - 1);
            flashIndicator(`Mod: ${navModifiers[v.navModIter]}s`);
        }
    };
    document.getElementById('mvg-undo').onclick = () => {
        const v = getActiveVideo();
        if (v && v.savedTimeStamps.length > 0) {
            const ts = v.savedTimeStamps.pop();
            v.savedUndos.push([ts, v.currentTime]);
            v.currentTime = ts[0];
            flashIndicator("Undo Navigation");
        } else { flashIndicator("No Undo History"); }
    };
    document.getElementById('mvg-redo').onclick = () => {
        const v = getActiveVideo();
        if (v && v.savedUndos.length > 0) {
            const undo = v.savedUndos.pop();
            v.savedTimeStamps.push(undo[0]);
            v.currentTime = undo[1];
            flashIndicator("Redo Navigation");
        } else { flashIndicator("No Redo History"); }
    };

    [0, 2, 5, 7, 9].forEach((pctVal, idx) => {
        const btnIds = ['mvg-pct-0', 'mvg-pct-2', 'mvg-pct-5', 'mvg-pct-7', 'mvg-pct-9'];
        document.getElementById(btnIds[idx]).onclick = () => {
            const v = getActiveVideo();
            if (v && v.duration) {
                v.savedTimeStamps.push([v.currentTime, "Pct jump"]);
                v.currentTime = v.duration * (pctVal === 2 ? 0.25 : pctVal === 5 ? 0.5 : pctVal === 7 ? 0.75 : pctVal === 9 ? 0.9 : 0);
                flashIndicator(`Jumped to ${pctVal * 10}%`);
            }
        };
    });

    // Volume
    document.getElementById('mvg-vol-down').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            v.volume = Math.max(0, v.volume - v.volMod);
            flashIndicator(`Volume: ${Math.round(v.volume * 100)}%`);
        }
    };
    document.getElementById('mvg-vol-up').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            v.volume = Math.min(1, v.volume + v.volMod);
            flashIndicator(`Volume: ${Math.round(v.volume * 100)}%`);
        }
    };
    document.getElementById('mvg-mute').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            v.muted = !v.muted;
            flashIndicator(v.muted ? "Muted" : "Unmuted");
        }
    };
    document.getElementById('mvg-volmod-dec').onclick = () => {
        const v = getActiveVideo();
        if (v) { v.volMod = Math.max(0.01, v.volMod - 0.05); flashIndicator(`Vol Mod: ${Math.round(v.volMod * 100)}%`); }
    };
    document.getElementById('mvg-volmod-inc').onclick = () => {
        const v = getActiveVideo();
        if (v) { v.volMod = Math.min(1, v.volMod + 0.05); flashIndicator(`Vol Mod: ${Math.round(v.volMod * 100)}%`); }
    };

    // Playback Rate
    document.getElementById('mvg-speed-reset').onclick = () => {
        const v = getActiveVideo();
        if (v) { v.playbackRate = 1; v.speedModIter = 6; flashIndicator("Speed Reset to 1x"); }
    };
    document.getElementById('mvg-speed-dec').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            v.playbackRate = Math.max(0.0625, v.playbackRate - speedModifiers[v.speedModIter]);
            flashIndicator(`Speed: ${v.playbackRate.toFixed(2)}x`);
        }
    };
    document.getElementById('mvg-speed-inc').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            v.playbackRate = Math.min(16, v.playbackRate + speedModifiers[v.speedModIter]);
            flashIndicator(`Speed: ${v.playbackRate.toFixed(2)}x`);
        }
    };
    document.getElementById('mvg-smod-dec').onclick = () => {
        const v = getActiveVideo();
        if (v) { v.speedModIter = Math.max(0, v.speedModIter - 1); flashIndicator(`Speed Mod: ${speedModifiers[v.speedModIter]}`); }
    };
    document.getElementById('mvg-smod-inc').onclick = () => {
        const v = getActiveVideo();
        if (v) { v.speedModIter = Math.min(speedModifiers.length - 1, v.speedModIter + 1); flashIndicator(`Speed Mod: ${speedModifiers[v.speedModIter]}`); }
    };

    // Replay & Cuts
    document.getElementById('mvg-replay-cycle').onclick = () => {
        const v = getActiveVideo();
        if (v) {
            if (!v.replay && !v.allowCuts) { v.replay = true; v.allowCuts = false; }
            else if (v.replay && !v.allowCuts) { v.replay = false; v.allowCuts = true; }
            else { v.replay = true; v.allowCuts = true; }
            flashIndicator(`Replay: ${v.replay}, Cuts: ${v.allowCuts}`);
        }
    };
    document.getElementById('mvg-replay-off').onclick = () => {
        const v = getActiveVideo();
        if (v) { v.replay = false; v.allowCuts = false; flashIndicator("Replay & Cuts Off"); }
    };
    document.getElementById('mvg-replay-start').onclick = () => {
        const v = getActiveVideo();
        if (v) { v.replayStart = v.currentTime; flashIndicator(`Replay Start set to ${v.currentTime.toFixed(1)}s`); }
    };
    document.getElementById('mvg-replay-end').onclick = () => {
        const v = getActiveVideo();
        if (v) { v.replayEnd = v.currentTime; flashIndicator(`Replay End set to ${v.currentTime.toFixed(1)}s`); }
    };
    document.getElementById('mvg-cut-custom').onclick = () => {
        const num = prompt("Enter Cut ID (1-9):", "1");
        if (num) {
            const v = getActiveVideo();
            if (v) {
                v.cutIter = num;
                if (!v.cuts[num]) v.cuts[num] = [v.currentTime, v.currentTime + 5];
                flashIndicator(`Customizing Cut ${num}`);
            }
        }
    };
    document.getElementById('mvg-cut-delete').onclick = () => {
        const num = prompt("Enter Cut ID to delete (1-9):", "1");
        if (num) {
            const v = getActiveVideo();
            if (v && v.cuts[num]) {
                delete v.cuts[num];
                flashIndicator(`Deleted Cut ${num}`);
            } else { flashIndicator("Cut not found"); }
        }
    };
    document.getElementById('mvg-cut-finish').onclick = () => {
        const v = getActiveVideo();
        if (v) { v.cutIter = ""; flashIndicator("Cut Customization Finished"); }
    };

    setInterval(() => {
        videos = document.querySelectorAll("video");
        updateHighlight();
        videos.forEach(v => {
            if (v.replay) {
                if (v.currentTime < v.replayStart || v.currentTime > v.replayEnd) v.currentTime = v.replayStart;
            }
            if (v.allowCuts && v.cuts) {
                for (let k in v.cuts) {
                    if (v.cuts[k] && v.currentTime > v.cuts[k][0] && v.currentTime < v.cuts[k][1]) {
                        v.currentTime = v.cuts[k][1];
                    }
                }
            }
        });
    }, 100);

    flashIndicator("Complete Mobile Video Control GUI Loaded!", 2500);
    updateHighlight();
})();
