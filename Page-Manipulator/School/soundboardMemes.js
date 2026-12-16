// V12.15.2026
;(function() {
  // Remove any existing soundboard if re-running the script
  const existingPanel = document.getElementById("sfx-mini-popup");
  if (existingPanel) existingPanel.remove();

  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

  // Master limiter: prevents clipping/distortion when boosting quiet audio
  const limiter = audioCtx.createDynamicsCompressor();
  limiter.threshold.value = -1.0;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.002;
  limiter.release.value = 0.05;
  limiter.connect(audioCtx.destination);

  const SFX_URLS = {
    vineBoom: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/vine-boom-hq-longer.mp3',
    airHorn: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/single-air-horn.mp3',
    bruh: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/bruh-sound-effect_WstdzdM.mp3',
    clapping: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/crowd-cheering-applause.mp3',
    ermActually: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/errrm-actually.mp3',
    fah: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/fah-perfect-sync.mp3',
    getOut: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/tuco-get-out.mp3',
    ohHellNo: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/oh-my-god-bro-oh-hell-nah-man.mp3',
    thisIsFine: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/fine.mp3',
    laughingCat: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/cat-laugh-meme-1.mp3',
    myCalculations: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/according-to-my-calculations.mp3',
    ohMy: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/oh-my-god-meme.mp3',
    plsSpeed: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/please-speed-i-need-this.mp3',
    tungTungSahur: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/tung-tung-sahur.mp3',
    wTH: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/what-the-hell-meme-sfx.mp3',
    sixSeven: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/eyyyyyyy-six-seven.mp3',
    yippie: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/yippie_2IJl9cR.mp3',
    yayChildren: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/children-yaysound-effect.mp3',
    lieDetector: 'https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/lie-detector-meme-bassboosted.mp3'
  };

  const TARGET_RMS = 0.25;
  const MAX_GAIN = 6.0;
  const normalizedCache = new Map();
  const activeSources = new Set();
  let masterVolume = 1.0;

  function measureRMS(audioBuffer) {
    let sumSquares = 0;
    let totalSamples = 0;
    for (let ch = 0; ch < audioBuffer.numberOfChannels; ch++) {
      const data = audioBuffer.getChannelData(ch);
      for (let i = 0; i < data.length; i++) {
        sumSquares += data[i] * data[i];
      }
      totalSamples += data.length;
    }
    return Math.sqrt(sumSquares / totalSamples) || TARGET_RMS;
  }

  async function loadAndNormalize(url) {
    if (normalizedCache.has(url)) return normalizedCache.get(url);

    const loadPromise = (async () => {
      const res = await fetch(url);
      const arrayBuffer = await res.arrayBuffer();
      const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
      const rms = measureRMS(audioBuffer);
      const gain = Math.min(TARGET_RMS / rms, MAX_GAIN);
      return { audioBuffer, gain, rms };
    })();

    normalizedCache.set(url, loadPromise);
    return loadPromise;
  }

  function triggerBuffer({ audioBuffer, gain }, volumeScale = 1.0) {
    if (audioCtx.state === "suspended") audioCtx.resume();

    const source = audioCtx.createBufferSource();
    const gainNode = audioCtx.createGain();

    source.buffer = audioBuffer;
    gainNode.gain.value = gain * volumeScale * masterVolume;

    source.connect(gainNode);
    gainNode.connect(limiter);

    activeSources.add(source);
    source.onended = () => activeSources.delete(source);
    source.start(0);
    return source;
  }

  window.sfx = {};
  window.playAudio = async function(soundOrEvent, maybeSound, volumeScale = 1.0) {
    const target = (soundOrEvent && typeof soundOrEvent === "object" && "type" in soundOrEvent)
      ? maybeSound
      : soundOrEvent;

    if (!target) return;

    if (typeof target === "object" && typeof target.play === "function") {
      return target.play(volumeScale);
    }

    const url = SFX_URLS[target] || (typeof target === "string" ? target : null);
    if (!url) return;

    const entry = await loadAndNormalize(url);
    return triggerBuffer(entry, volumeScale);
  };

  window.stopAllAudio = function() {
    activeSources.forEach(src => {
      try { src.stop(); } catch {}
    });
    activeSources.clear();
  };

  // --- Build Draggable & Scrollable Mini Popup ---
  const style = document.createElement("style");
  style.textContent = `
    #sfx-mini-popup {
      position: fixed;
      top: 20px;
      right: 20px;
      width: 240px;
      background: #18181b;
      color: #f4f4f5;
      border: 1px solid #3f3f46;
      border-radius: 10px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 13px;
      z-index: 2147483647;
      user-select: none;
      overflow: hidden;
    }
    #sfx-popup-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 10px;
      background: #27272a;
      border-bottom: 1px solid #3f3f46;
      cursor: grab;
      font-weight: 700;
    }
    #sfx-popup-header:active {
      cursor: grabbing;
    }
    #sfx-popup-controls {
      display: flex;
      gap: 4px;
    }
    #sfx-popup-controls button {
      background: #3f3f46;
      color: #fff;
      border: none;
      border-radius: 4px;
      padding: 2px 7px;
      font-size: 11px;
      cursor: pointer;
    }
    #sfx-popup-controls button:hover {
      background: #52525b;
    }
    #sfx-popup-controls button.sfx-stop-btn {
      background: #dc2626;
    }
    #sfx-popup-controls button.sfx-stop-btn:hover {
      background: #b91c1c;
    }
    #sfx-volume-bar {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 6px 10px;
      background: #202023;
      border-bottom: 1px solid #3f3f46;
      font-size: 11px;
    }
    #sfx-volume-bar input[type="range"] {
      flex: 1;
      cursor: pointer;
    }
    #sfx-list-container {
      max-height: 240px;
      overflow-y: auto;
      padding: 6px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    #sfx-list-container::-webkit-scrollbar {
      width: 6px;
    }
    #sfx-list-container::-webkit-scrollbar-thumb {
      background: #52525b;
      border-radius: 3px;
    }
    .sfx-item-btn {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      padding: 6px 10px;
      background: #27272a;
      color: #e4e4e7;
      border: 1px solid #3f3f46;
      border-radius: 6px;
      text-align: left;
      cursor: pointer;
      font-size: 12px;
      transition: background 0.12s;
    }
    .sfx-item-btn:hover:not(:disabled) {
      background: #3f3f46;
    }
    .sfx-item-btn:active:not(:disabled) {
      background: #2563eb;
      color: #fff;
    }
    .sfx-item-btn:disabled {
      opacity: 0.45;
      cursor: wait;
    }
    .sfx-gain-tag {
      font-size: 10px;
      color: #a1a1aa;
    }
  `;
  document.head.appendChild(style);

  const popup = document.createElement("div");
  popup.id = "sfx-mini-popup";
  popup.innerHTML = `
    <div id="sfx-popup-header">
      <span>SFX Board</span>
      <div id="sfx-popup-controls">
        <button type="button" class="sfx-stop-btn" id="sfx-stop-all" title="Stop all audio">Stop</button>
        <button type="button" id="sfx-minimize" title="Minimize/Expand">_</button>
        <button type="button" id="sfx-close" title="Close">×</button>
      </div>
    </div>
    <div id="sfx-popup-body">
      <div id="sfx-volume-bar">
        <span>Vol</span>
        <input type="range" id="sfx-vol-slider" min="0" max="2" step="0.05" value="1">
        <span id="sfx-vol-label">100%</span>
      </div>
      <div id="sfx-list-container"></div>
    </div>
  `;
  document.body.appendChild(popup);

  const listContainer = popup.querySelector("#sfx-list-container");
  const popupBody = popup.querySelector("#sfx-popup-body");
  const buttonsByName = {};

  // Create buttons immediately (disabled until each sound finishes RMS normalization)
  Object.keys(SFX_URLS).forEach((name) => {
    const label = name.replace(/([A-Z])/g, " $1").replace(/^./, s => s.toUpperCase());
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sfx-item-btn";
    btn.disabled = true;
    btn.innerHTML = `<span>${label}</span><span class="sfx-gain-tag">loading...</span>`;
    btn.addEventListener("click", () => window.playAudio(name));
    listContainer.appendChild(btn);
    buttonsByName[name] = btn;
  });

  // Preload & normalize all sounds, enabling each button as soon as it's ready
  Object.entries(SFX_URLS).forEach(async ([name, url]) => {
    try {
      const entry = await loadAndNormalize(url);
      const player = {
        url,
        gain: entry.gain,
        play: (volumeScale = 1.0) => triggerBuffer(entry, volumeScale)
      };
      window.sfx[name] = player;
      window[name] = player;

      const btn = buttonsByName[name];
      btn.disabled = false;
      btn.querySelector(".sfx-gain-tag").textContent = `${entry.gain.toFixed(1)}x`;
    } catch {
      buttonsByName[name].querySelector(".sfx-gain-tag").textContent = "error";
    }
  });

  // Controls: Stop, Minimize, Close, and Master Volume
  popup.querySelector("#sfx-stop-all").addEventListener("click", () => window.stopAllAudio());
  popup.querySelector("#sfx-close").addEventListener("click", () => {
    window.stopAllAudio();
    popup.remove();
  });

  let minimized = false;
  popup.querySelector("#sfx-minimize").addEventListener("click", () => {
    minimized = !minimized;
    popupBody.style.display = minimized ? "none" : "block";
  });

  const volSlider = popup.querySelector("#sfx-vol-slider");
  const volLabel = popup.querySelector("#sfx-vol-label");
  volSlider.addEventListener("input", () => {
    masterVolume = parseFloat(volSlider.value);
    volLabel.textContent = `${Math.round(masterVolume * 100)}%`;
  });

  // --- Dragging Logic ---
  const header = popup.querySelector("#sfx-popup-header");
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  header.addEventListener("mousedown", (e) => {
    if (e.target.tagName === "BUTTON") return;
    isDragging = true;
    const rect = popup.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    // Switch from right-anchored to left-anchored coordinates when dragged
    popup.style.left = rect.left + "px";
    popup.style.top = rect.top + "px";
    popup.style.right = "auto";
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const maxX = window.innerWidth - popup.offsetWidth;
    const maxY = window.innerHeight - header.offsetHeight;
    const nextX = Math.max(0, Math.min(e.clientX - offsetX, maxX));
    const nextY = Math.max(0, Math.min(e.clientY - offsetY, maxY));
    popup.style.left = nextX + "px";
    popup.style.top = nextY + "px";
  });

  document.addEventListener("mouseup", () => {
    isDragging = false;
  });
})();
