// 12.15.2026
;(function() {
  // Clean up previous instances if re-injected
  ["sfx-mini-popup", "sfx-toggle-pill", "sfx-board-style", "bgImg", "bg-overlay-img"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  /*function blockEvents(event) {
    if (!event) return;
    if (typeof event.preventDefault === "function") event.preventDefault();
    if (typeof event.stopPropagation === "function") event.stopPropagation();
    if (typeof event.stopImmediatePropagation === "function") event.stopImmediatePropagation();
  }*/
  function blockEvents(e) {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
  }

  // --- 1. State & Configuration ---
  let soundboardActive = false;
  let chaosMode = false;
  let permaMemeTimeout = null;
  let memeIter = 0;
  let memeIterMod = 0;
  let bgImgSrcIter = 1; // Set starting background overlay index here
  const memePopupTime = 0.5;

  const currentMeme = [null, null];
  const videos = [];
  const memes = [];
  const memesQue = [];

  // --- 2. Web Audio API Normalizer & Limiter ---
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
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

  const SFX_KEY_HINTS = {
    vineBoom: "V",
    airHorn: "A",
    bruh: "B",
    clapping: "C",
    lieDetector: "D",
    ermActually: "E",
    fah: "F",
    getOut: "G",
    ohHellNo: "H",
    thisIsFine: "I",
    laughingCat: "L",
    myCalculations: "M",
    ohMy: "O",
    plsSpeed: "P",
    tungTungSahur: "T",
    wTH: "W",
    sixSeven: "X",
    yippie: "Y"
  };

  const TARGET_RMS = 0.25;
  const MAX_GAIN = 6.0;
  const normalizedCache = new Map();
  const activeSources = new Set();
  const singleInstanceSources = new Map();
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
      return { url, audioBuffer, gain, rms };
    })();

    normalizedCache.set(url, loadPromise);
    return loadPromise;
  }

  function triggerBuffer(entry, { overlap = false, volumeScale = 1.0 } = {}) {
    if (audioCtx.state === "suspended") audioCtx.resume();

    // Without Shift, re-triggering restarts the sound cleanly
    if (!overlap && singleInstanceSources.has(entry.url)) {
      try { singleInstanceSources.get(entry.url).stop(); } catch {}
      singleInstanceSources.delete(entry.url);
    }

    const source = audioCtx.createBufferSource();
    const gainNode = audioCtx.createGain();

    source.buffer = entry.audioBuffer;
    gainNode.gain.value = entry.gain * volumeScale * masterVolume;

    source.connect(gainNode);

    // Chaos Mode bypasses the compressor/limiter so stacked sounds sum raw into destination
    if (chaosMode) {
      gainNode.connect(audioCtx.destination);
    } else {
      gainNode.connect(limiter);
    }

    activeSources.add(source);
    if (!overlap) singleInstanceSources.set(entry.url, source);

    source.onended = () => {
      activeSources.delete(source);
      if (singleInstanceSources.get(entry.url) === source) {
        singleInstanceSources.delete(entry.url);
      }
    };

    source.start(0);
    return source;
  }

  window.stopAllAudio = function() {
    activeSources.forEach(src => {
      try { src.stop(); } catch {}
    });
    activeSources.clear();
    singleInstanceSources.clear();
  };

  window.playAudio = async function(soundOrEvent, maybeSound, volumeScale = 1.0) {
    const isEvent = soundOrEvent && typeof soundOrEvent === "object" && "type" in soundOrEvent;
    if (isEvent) blockEvents(soundOrEvent);

    const overlap = isEvent ? Boolean(soundOrEvent.shiftKey) : false;
    const target = isEvent ? maybeSound : soundOrEvent;
    if (!target) return;

    if (typeof target === "object" && typeof target.play === "function") {
      return target.play(volumeScale, overlap);
    }

    const url = SFX_URLS[target] || (typeof target === "string" ? target : null);
    if (!url) return;

    const entry = await loadAndNormalize(url);
    return triggerBuffer(entry, { overlap, volumeScale });
  };

  // --- 3. Video Player Setup (With Matching RMS Audio Normalization) ---
  const memePlayer = document.createElement('video');
  memePlayer.style.display = "none";
  memePlayer.controls = false;
  memePlayer.style.zIndex = "2147483647";
  memePlayer.style.position = 'fixed';
  memePlayer.style.top = '0';
  memePlayer.style.left = '0';
  memePlayer.style.width = '100vw';
  memePlayer.style.height = '100vh';
  memePlayer.style.objectFit = 'fill';
  memePlayer.style.pointerEvents = 'none';

  const thisGuyStinks = "https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/360p-watermark.mp4";
  const stopTheCap = "https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/vlipsy-cut-the-cap-OlvKttjx.mp4";
  const newsReportFatherLaughs = "https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/Father%20try's%20not%20to%20laugh%20during%20serious%20moment,%20but%20failed.mp4";

  [thisGuyStinks, stopTheCap, newsReportFatherLaughs].forEach(url => {
    loadAndNormalize(url).catch(() => {});
  });

  window.playVideo = async function(event, videoSrc, player = memePlayer) {
    if (event) blockEvents(event);
    const isClone = Boolean(event && event.shiftKey);
    const activePlayer = isClone ? player.cloneNode(true) : player;

    if (isClone) videos.push(activePlayer);

    activePlayer.muted = true;
    document.body.appendChild(activePlayer);

    let syncedAudioSource = null;

    const cleanupVideo = () => {
      if (syncedAudioSource) {
        try { syncedAudioSource.stop(); } catch {}
        syncedAudioSource = null;
      }
      activePlayer.style.display = "none";
      activePlayer.remove();
    };

    activePlayer.onended = cleanupVideo;
    activePlayer.onpause = () => {
      if (syncedAudioSource) {
        try { syncedAudioSource.stop(); } catch {}
        syncedAudioSource = null;
      }
    };

    if (activePlayer.src !== videoSrc) activePlayer.src = videoSrc;
    activePlayer.style.display = "";
    activePlayer.currentTime = 0;

    try {
      const entry = await loadAndNormalize(videoSrc);
      await activePlayer.play();
      syncedAudioSource = triggerBuffer(entry, { overlap: isClone, volumeScale: 1.0 });
    } catch {
      activePlayer.muted = false;
      activePlayer.play().catch(e => console.warn('Video playback requires prior user interaction:', e));
    }
  };

  // --- 4. Background Overlay & Meme Array ---
  function enableBackgroundOverlay() {
    document.querySelectorAll(".bg-image").forEach(oldImg => oldImg.remove());

    const style = document.createElement("style");
    style.id = "bgImg";
    style.textContent = `
      .bg-image-overlay {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        z-index: 2147483647;
      }
    `;
    document.head.appendChild(style);

    const img = document.createElement("img");
    img.id = "bg-overlay-img";
    img.className = "bg-image-overlay";
    const srcs = [
      "https://media.tenor.com/H9lW6EsIj9oAAAAM/stars.gif",
      "https://media1.tenor.com/m/-pPezftYe2MAAAAd/cinnabon-cinnamon-roll.gif",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYLRHSHI_3WslVsTDkOhsux7Wne4daPCu5hU8185W_T0AVss7O1TMd_OLf:https://upload.wikimedia.org/wikipedia/commons/2/21/Solid_black.svg%3Futm_source%3Dsimple.wikipedia.org%26utm_campaign%3Dindex%26utm_content%3Doriginal&s",
      "https://media1.tenor.com/m/W_mXv1jxr8oAAAAd/the-show-down-alan-becker.gif",
      "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExamlnZGU5ZGNlZHQxMnV0MnRvcWdxamhhamVoZGg2aHMwN3BiZ2Y1ZCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/V4NSR1NG2p0KeJJyr5/giphy.gif",
      "https://cdn.shopify.com/s/files/1/0925/7290/files/2Ho3c.gif?4157969559071305091",
      "https://media.tenor.com/5L8h9023VmIAAAAi/cat-funny.gif",
      "https://cdn.wallpapersafari.com/74/68/p7KUrs.gif",
      "https://media.tenor.com/o-FWAwP4GkMAAAAM/cores-colorful.gif",
      "https://media.tenor.com/K_2KCrzfErcAAAAM/pattern-moving.gif",
      "https://wallpaperaccess.com/full/9205550.gif",
      "https://media.tenor.com/C3CpYM0s1QwAAAAM/moving-formation.gif",
      "https://cdn.wallpapersafari.com/17/25/qaTey4.gif"
    ];

    if (bgImgSrcIter < 0 || bgImgSrcIter >= srcs.length) {
      img.style.display = "none";
    } else {
      img.src = srcs[bgImgSrcIter];
    }
    img.alt = "Background Overlay";
    img.style.opacity = 0.15;
    img.style.pointerEvents = "none";
    document.body.appendChild(img);
    return { img, srcs };
  }

  const { img: bgImg } = enableBackgroundOverlay();

  const memeSrcs = [
    // Oedipus Meme Project
    "https://github.com/justinc1539/My-Projects/blob/main/testImgs/oedipus-meme-presentation/episode%201.png?raw=true",
    "https://github.com/justinc1539/My-Projects/blob/main/testImgs/oedipus-meme-presentation/episode%202.png?raw=true",
    "https://github.com/justinc1539/My-Projects/blob/main/testImgs/oedipus-meme-presentation/episode%203.png?raw=true",
    "https://github.com/justinc1539/My-Projects/blob/main/testImgs/pov%20i%20am%20chosen%20to%20present.png?raw=true",

    // Online
    [[ // MEME TODO: Make compilation
      "https://media.tenor.com/DFdOu0grKoIAAAAM/shocked-dog-huh.gif",
      "https://i.imgflip.com/4sbwca.jpg",
      "https://i.imgflip.com/1476d.jpg",
      "https://imgflip.com/s/meme/Unsettled-Tom.jpg",
      "https://i.imgflip.com/6g0scf.jpg",
      "https://i.imgflip.com/9gsy48.jpg",
      "https://i.kym-cdn.com/entries/icons/original/000/041/895/AALIYAH_WROTE_JAY_AN_APOLOGY_LETTER%F0%9F%93%83__MARK_WANT_DESIREE_AND_HANNAH!%F0%9F%98%B1_4-32_screenshot_(1).jpg"
    ]],
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL9iW7HOvUEtnZK1_qMCs_1DLQMPV_2P2SobqidTnba0DPz-Dkgd0GRae1:https://ih1.redbubble.net/image.6158207806.4560/bg,f8f8f8-flat,750x,075,f-pad,750x1000,f8f8f8.webp&s=10",
    "https://media.tenor.com/nW6YblNGXocAAAAe/an-iq-too-low.png",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH-M4gNMdonPBuCaQMIVW-wrmej88ReXrOixswJ_0_8EFzya8KvkyrA_xO:https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/img_1276_0.png&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV1ewI-SiTmYlFNuheoVAgB6C94ub2zEAbNmAYMOOGBpCvOjgZZOUrXIU:https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/1000012853.png&s=10",
    ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkXEEKvdNUKHs7yD1UZKwNRvzcnD6NPWbeonkCgyPMFA&s", "laughingCat"],
    ["https://i.makeagif.com/media/9-10-2025/Amta8Q.gif", "sixSeven"],
    ["https://media.tenor.com/bkl4kbX9g8EAAAAM/speedddd.gif", "plsSpeed"],
    ["https://preview.redd.it/why-is-she-doing-the-speed-face-v0-86rtkepnukuf1.jpg?width=577&format=pjpg&auto=webp&s=e544d633b907bdcf66c2e663beaf0848c81baf21", "plsSpeed"],
    "https://cdn-v2.meme.com/memes/son-f09f98adf09f98adf09f98adf09f98adf09f98ad-son-meme/son-f09f98adf09f98adf09f98adf09f98adf09f98ad-son-meme-son-invincible-cartoon-remix.webp",
    ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBSWYR-VQcx1KhAoOh4T5U74hmNauGSVgmmgBnHeECk7U3Z3NbRRrnmBoP:https://i.scdn.co/image/ab67616d00001e02eaf1fcbc9f49682325efe9db&s=10", "tungTungSahur"],
    ["https://media.tenor.com/9IgA6IjB46YAAAAj/yippee.gif", "yippie"],
    ["https://us-tuna-sounds-images.voicemod.net/1bca7cd6-638f-465f-8c55-2afba0693e6c-1762215505474.png", "lieDetector"],
    ["https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExM29wZzFweXc1czBleHR2a2Nsbmg0a2x1dDNlcjljcDdxM2QxdzR4NSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/8OYnFrez06yQt9zJFW/giphy.gif", "myCalculations"],
    ["https://media.tenor.com/N8mABRAlDpsAAAAe/get-out-sign-the-doors-right-there-pal.png", "getOut"],
    ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg12stH_jV6JrXDiJfErZaAyeDT5_UmPqt9cf5YWn3zhYyWOv8sptJjj6p:https://static01.nyt.com/images/2016/08/05/us/05onfire1_xp/05onfire1_xp-articleLarge-v2.jpg%3Fquality%3D75%26auto%3Davif%26disable%3Dupscale&s=10", "thisIsFine"],

    // Personal
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/a370f62da3a0749703db518aa0d72f12ff619f06/salih%20slimed.PNG", "ohMy"],
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/gothamchess.png", "fah"],
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/ham%20(TKAM).png", "yayChildren"],
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/jaineil%20is%20tung%20tung%20sahir%20(ded%20meme).png", "tungTungSahur"],
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/yaseen%20ayo%20what.png", "ohHellNo"],
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/yaseen%20please.png", "ohHellNo"],
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/alexander%20studying%20ground%20rules.png", "wTH"],
    ["https://github.com/justinc1539/My-Projects/blob/main/testImgs/alex%20WHAT.png?raw=true", "wTH"],
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/he%20def%20cares.gif", "ohHellNo"]
  ];

  // --- 5. Full Cleanup Helper (Alt + 0 and Soundboard OFF) ---
  function clearEverything() {
    window.stopAllAudio();

    videos.forEach(videoObject => {
      videoObject.pause();
      videoObject.src = "";
      videoObject.load();
      videoObject.remove();
    });
    videos.length = 0;

    memePlayer.pause();
    memePlayer.style.display = "none";
    memePlayer.remove();

    memes.forEach(meme => meme.remove());
    memes.length = 0;

    memesQue.forEach(memeTimeout => clearTimeout(memeTimeout));
    memesQue.length = 0;

    if (permaMemeTimeout) {
      clearTimeout(permaMemeTimeout);
      permaMemeTimeout = null;
    }

    currentMeme[0] = null;
    currentMeme[1] = null;
  }

  // --- 6. Draggable & Scrollable Mini Popup ---
  const style = document.createElement("style");
  style.id = "sfx-board-style";
  style.textContent = `
    #sfx-mini-popup {
      position: fixed;
      top: 20px;
      right: 20px;
      width: 315px;
      background: #18181b;
      color: #f4f4f5;
      border: 1px solid #3f3f46;
      border-radius: 10px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.55);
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
      gap: 6px;
    }
    #sfx-popup-header:active {
      cursor: grabbing;
    }
    #sfx-header-left {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }
    #sfx-bank-badge {
      font-size: 10px;
      background: #3f3f46;
      color: #e4e4e7;
      padding: 2px 6px;
      border-radius: 4px;
      font-weight: 600;
      white-space: nowrap;
    }
    #sfx-popup-controls {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    #sfx-popup-controls button {
      background: #3f3f46;
      color: #fff;
      border: none;
      border-radius: 4px;
      padding: 2px 6px;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }
    #sfx-popup-controls button:hover {
      background: #52525b;
    }
    #sfx-popup-controls button#sfx-power-btn.active {
      background: #16a34a;
      color: #ffffff;
    }
    #sfx-popup-controls button#sfx-chaos-btn.active {
      background: #d97706;
      color: #ffffff;
      box-shadow: 0 0 8px rgba(217, 119, 6, 0.7);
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
      max-height: 250px;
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
    .sfx-meta-tags {
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .sfx-key-tag {
      font-size: 10px;
      background: #18181b;
      border: 1px solid #52525b;
      color: #d4d4d8;
      padding: 1px 5px;
      border-radius: 3px;
      font-weight: 700;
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
      <div id="sfx-header-left">
        <span>SFX</span>
        <span id="sfx-bank-badge">Imgs 1-9</span>
      </div>
      <div id="sfx-popup-controls">
        <button type="button" id="sfx-power-btn" title="Toggle Soundboard Keybinds (Ctrl + Shift + S)">SFX: OFF</button>
        <button type="button" id="sfx-chaos-btn" title="Bypass limiter for raw earrape stacking on Shift overlap">Chaos</button>
        <button type="button" class="sfx-stop-btn" id="sfx-stop-all" title="Clear All (Alt + 0)">Clear</button>
        <button type="button" id="sfx-minimize" title="Minimize/Expand">_</button>
        <button type="button" id="sfx-close" title="Toggle Window (Ctrl + Alt + S)">×</button>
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
  popup.style.display = "none"; // Keep hidden by default

  const listContainer = popup.querySelector("#sfx-list-container");
  const popupBody = popup.querySelector("#sfx-popup-body");
  const bankBadge = popup.querySelector("#sfx-bank-badge");
  const powerBtn = popup.querySelector("#sfx-power-btn");
  const chaosBtn = popup.querySelector("#sfx-chaos-btn");
  const buttonsByName = {};

  function updateBankBadge() {
    // Bank 0 (memeIterMod=0): Imgs 1-9 (indices 0..8, 0 = random)
    // Bank 1 (memeIterMod=10): Imgs 10-19 (0 = idx 9, 1..9 = indices 10..18)
    // Bank 2 (memeIterMod=20): Imgs 20-29 (0 = idx 19, 1..9 = indices 20..28)
    const start = memeIterMod === 0 ? 1 : memeIterMod;
    const end = Math.min(memeIterMod + 9, memeSrcs.length);
    bankBadge.textContent = `Imgs ${start}-${end}`;
  }
  updateBankBadge();

  function isPopupVisible() {
    return document.body.contains(popup) && popup.style.display !== "none";
  }

  function togglePopupDisplay() {
    if (isPopupVisible()) {
      popup.style.display = "none";
    } else {
      if (!document.body.contains(popup)) document.body.appendChild(popup);
      popup.style.display = "block";
    }
  }

  function setSoundboardState(nextState) {
    soundboardActive = nextState;
    if (soundboardActive) {
      powerBtn.classList.add("active");
      powerBtn.textContent = "SFX: ON";
    } else {
      clearEverything();
      powerBtn.classList.remove("active");
      powerBtn.textContent = "SFX: OFF";
    }
  }

  // Inside-popup SFX ON/OFF button
  powerBtn.addEventListener("click", () => {
    setSoundboardState(!soundboardActive);
  });

  // Chaos button: toggles limiter bypass for raw overlapping audio stacking
  chaosBtn.addEventListener("click", () => {
    chaosMode = !chaosMode;
    chaosBtn.classList.toggle("active", chaosMode);
  });

  // Populate Soundboard Buttons (passes MouseEvent so Shift + Click overlaps)
  window.sfx = {};
  Object.keys(SFX_URLS).forEach((name) => {
    const label = name.replace(/([A-Z])/g, " $1").replace(/^./, s => s.toUpperCase());
    const keyHint = SFX_KEY_HINTS[name] ? `<span class="sfx-key-tag">${SFX_KEY_HINTS[name]}</span>` : "";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sfx-item-btn";
    btn.disabled = true;
    btn.title = "Click to play | Shift+Click to overlap";
    btn.innerHTML = `<span>${label}</span><span class="sfx-meta-tags">${keyHint}<span class="sfx-gain-tag">...</span></span>`;
    btn.addEventListener("click", (e) => window.playAudio(e, name));
    listContainer.appendChild(btn);
    buttonsByName[name] = btn;
  });

  // Preload & Normalize All Audio Buffers
  Object.entries(SFX_URLS).forEach(async ([name, url]) => {
    try {
      const entry = await loadAndNormalize(url);
      const player = {
        url,
        gain: entry.gain,
        play: (volumeScale = 1.0, overlap = false) => triggerBuffer(entry, { overlap, volumeScale })
      };
      window.sfx[name] = player;
      window[name] = player;

      const btn = buttonsByName[name];
      btn.disabled = false;
      btn.querySelector(".sfx-gain-tag").textContent = `${entry.gain.toFixed(1)}x`;
    } catch {
      buttonsByName[name].querySelector(".sfx-gain-tag").textContent = "err";
    }
  });

  // Popup Header Controls
  popup.querySelector("#sfx-stop-all").addEventListener("click", () => clearEverything());

  // Clicking "X" hides ONLY the popup without touching SFX state
  popup.querySelector("#sfx-close").addEventListener("click", () => {
    popup.style.display = "none";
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

  // Dragging Logic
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
    popup.style.left = rect.left + "px";
    popup.style.top = rect.top + "px";
    popup.style.right = "auto";
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const maxX = window.innerWidth - popup.offsetWidth;
    const maxY = window.innerHeight - header.offsetHeight;
    popup.style.left = Math.max(0, Math.min(e.clientX - offsetX, maxX)) + "px";
    popup.style.top = Math.max(0, Math.min(e.clientY - offsetY, maxY)) + "px";
  });

  document.addEventListener("mouseup", () => {
    isDragging = false;
  });

  // --- 7. Keyboard Shortcuts (Window-Capture Level to Beat Canva Presentation Shortcuts) ---
  const maxBankMod = Math.floor(memeSrcs.length / 10) * 10;
  const SOUND_KEYS = new Set(["v", "a", "b", "c", "d", "e", "f", "g", "h", "i", "l", "m", "n", "o", "p", "s", "t", "w", "x", "y"]);

  function isHandledSoundboardKey(event) {
    if (!soundboardActive) return false;
    if (event.altKey && (event.key === "0" || event.code === "Digit0")) return true;
    if (event.ctrlKey || event.altKey) return false;
    if (/^Digit[0-9]$/.test(event.code)) return true;
    return SOUND_KEYS.has(event.key.toLowerCase());
  }

  // Block keypress & keyup on window capture so Canva's presentation mode never triggers timers/blur/confetti
  ["keypress", "keyup"].forEach(type => {
    window.addEventListener(type, (event) => {
      if (!event.isTrusted) return;
      if (isHandledSoundboardKey(event)) {
        blockEvents(event);
      }
    }, { capture: true, passive: false });
  });

  window.addEventListener('keydown', (event) => {
    if (!event.isTrusted) return;

    // Ctrl + Alt + S: Strictly toggles popup display (independent of SFX state)
    if (event.ctrlKey && event.altKey && !event.shiftKey && event.key.toLowerCase() === "s") {
      blockEvents(event);
      togglePopupDisplay();
      return;
    }

    // Ctrl + Shift + S: Strictly toggles SFX ON/OFF (independent of popup display)
    if (event.ctrlKey && event.shiftKey && !event.altKey && event.key.toLowerCase() === "s") {
      blockEvents(event);
      setSoundboardState(!soundboardActive);
      return;
    }

    if (!soundboardActive) return;

    // Cycle image banks: 0 <-> 10 <-> 20... (clamped at ends, real keys only)
    if (!event.repeat && (event.code === "AltLeft" || event.code === "AltRight" || event.code === "ControlLeft" || event.code === "ControlRight")) {
      if (event.code === "AltLeft" || event.code === "AltRight") {
        memeIterMod = Math.min(memeIterMod + 10, maxBankMod);
      } else {
        memeIterMod = Math.max(memeIterMod - 10, 0);
      }
      updateBankBadge();
      return;
    }

    // Alt + 0: Clear everything
    if (event.altKey && (event.key === "0" || event.code === "Digit0")) {
      blockEvents(event);
      clearEverything();
      return;
    }

    if (event.ctrlKey || event.altKey) return;

    // Block key-repeat events from leaking to Canva too
    if (event.repeat && !event.shiftKey) {
      if (isHandledSoundboardKey(event)) blockEvents(event);
      return;
    }

    const key = event.key.toLowerCase();

    // Sound Effects & Videos
    if (key === "v") {
      playAudio(event, "vineBoom");
    } else if (key === "a") {
      playAudio(event, "airHorn");
    } else if (key === "b") {
      playAudio(event, "bruh");
    } else if (key === "c") {
      playAudio(event, "clapping");
    } else if (key === "d") {
      playAudio(event, "lieDetector");
    } else if (key === "e") {
      blockEvents(event);
      // playAudio(event, "ermActually");
      return;
    } else if (key === "f") {
      playAudio(event, "fah");
    } else if (key === "g") {
      playAudio(event, "getOut");
    } else if (key === "h") {
      playAudio(event, "ohHellNo");
    } else if (key === "i") {
      playAudio(event, "thisIsFine");
    } else if (key === "l") {
      playAudio(event, "laughingCat");
    } else if (key === "m") {
      playAudio(event, "myCalculations");
    } else if (key === "n") {
      playVideo(event, newsReportFatherLaughs, memePlayer);
    } else if (key === "o") {
      playAudio(event, "ohMy");
    } else if (key === "p") {
      playAudio(event, "plsSpeed");
    } else if (key === "s") {
      playVideo(event, stopTheCap, memePlayer);
    } else if (key === "t") {
      playAudio(event, "tungTungSahur");
    } else if (key === "w") {
      playAudio(event, "wTH");
    } else if (key === "x") {
      playAudio(event, "sixSeven");
    } else if (key === "y") {
      playAudio(event, "yippie");
    } else if (/^Digit[0-9]$/.test(event.code)) {
      blockEvents(event);
      const digit = Number(event.code.replace("Digit", ""));
      memeIter = digit + memeIterMod - 1;

      // Random meme from ALL images (only on the first 0 at Imgs 1-9)
      if (memeIter === -1) {
        memeIter = Math.floor(Math.random() * memeSrcs.length);
      }

      if (memeIter >= 0 && memeIter < memeSrcs.length) {
        const entry = memeSrcs[memeIter];
        const sfxKey = Array.isArray(entry) && entry[1] ? entry[1] : "vineBoom";

        if (event.shiftKey) {
          // Permanent Image Toggle
          try {
            if (currentMeme[0]) {
              const imgToRemove = currentMeme[0];
              imgToRemove.style.opacity = 0;
              imgToRemove.style.pointerEvents = 'none';
              if (currentMeme[1] === memeIter) {
                permaMemeTimeout = setTimeout(() => {
                  imgToRemove.remove();
                }, 1000 * memePopupTime);
              } else {
                imgToRemove.remove();
              }
              currentMeme[0] = null;
            }

            if (currentMeme[1] !== memeIter) {
              playAudio(event, sfxKey);

              const clonedImg = bgImg.cloneNode(false);
              memes.push(clonedImg);
              clonedImg.id = 'tempImageClone';
              clonedImg.src = Array.isArray(entry) ? entry[0] : entry;
              clonedImg.style.display = "";
              clonedImg.style.position = 'fixed';
              clonedImg.style.top = '0';
              clonedImg.style.left = '0';
              clonedImg.style.width = '100vw';
              clonedImg.style.height = '100vh';
              clonedImg.style.objectFit = 'fill';
              clonedImg.style.pointerEvents = '';
              clonedImg.style.opacity = 1;
              clonedImg.style.transition = `opacity ${memePopupTime}s ease-in-out`;

              document.body.appendChild(clonedImg);
              currentMeme[0] = clonedImg;
              currentMeme[1] = memeIter;
            } else {
              currentMeme[1] = null;
            }
          } catch (error) {
            console.error(error);
          }
        } else {
          // Temporary Image or Compilation
          if (Array.isArray(entry) && Array.isArray(entry[0])) {
            entry[0].forEach((memeSrc, iter) => {
              memesQue.push(setTimeout(() => {
                playAudio(event, sfxKey);

                const clonedImg = bgImg.cloneNode(false);
                memes.push(clonedImg);
                clonedImg.id = 'tempImageClone';
                clonedImg.src = memeSrc;
                clonedImg.style.display = "";
                clonedImg.style.position = 'fixed';
                clonedImg.style.top = '0';
                clonedImg.style.left = '0';
                clonedImg.style.width = '100vw';
                clonedImg.style.height = '100vh';
                clonedImg.style.objectFit = 'fill';
                clonedImg.style.pointerEvents = 'none';
                clonedImg.style.opacity = 1;
                clonedImg.style.transition = `opacity ${memePopupTime}s ease-in-out`;

                document.body.appendChild(clonedImg);

                setTimeout(() => {
                  clonedImg.style.opacity = 0;
                  setTimeout(() => {
                    clonedImg.remove();
                  }, 1000 * memePopupTime);
                }, 500);
              }, 250 * iter));
            });
          } else {
            playAudio(event, sfxKey);

            const clonedImg = bgImg.cloneNode(false);
            memes.push(clonedImg);
            clonedImg.id = 'tempImageClone';
            clonedImg.src = Array.isArray(entry) ? entry[0] : entry;
            clonedImg.style.display = "";
            clonedImg.style.position = 'fixed';
            clonedImg.style.top = '0';
            clonedImg.style.left = '0';
            clonedImg.style.width = '100vw';
            clonedImg.style.height = '100vh';
            clonedImg.style.objectFit = 'fill';
            clonedImg.style.pointerEvents = 'none';
            clonedImg.style.opacity = 1;
            clonedImg.style.transition = `opacity ${memePopupTime}s ease-in-out`;

            document.body.appendChild(clonedImg);

            setTimeout(() => {
              clonedImg.style.opacity = 0;
              setTimeout(() => {
                clonedImg.remove();
              }, 1000 * memePopupTime);
            }, 500);
          }
        }
      }
    }
  }, { capture: true, passive: false });
})();
