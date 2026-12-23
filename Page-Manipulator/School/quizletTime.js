// V12.23.2026
(function(){const version="12.23.2026";const o=globalThis.atob("anVzdGluIHdhcyBoZXJl");let e="";let n="";document.addEventListener("keydown",t=>{n+=t.key;if(n.includes("please help me")){alert(67);n=""}if(t.ctrlKey&&t.altKey&&t.key==="r"){t.preventDefault();t.stopPropagation();t.stopImmediatePropagation();alert("repeat")}},true);document.addEventListener("keydown",t=>{if(t.key.length!==1)return;e=(e+t.key.toLowerCase()).slice(-o.length);if(e===o){e="";isActive=true;if(/^https:\/\/quizlet\.com\/\d+\/match\/?(?:\?.*)?$/.test(window.location.href)){setInterval(()=>{const t=document.querySelector('a[role="link"] > span');if(t){t.innerHTML=0}},1e3);const h=200;(async()=>{const t=o=>new Promise(t=>setTimeout(t,o));const c={};while(Object.keys(c).length===0){const n=document.querySelectorAll("script");const s=n[n.length-1];const i=JSON.parse(JSON.parse(s.textContent).props.pageProps.dehydratedReduxStateKey).studyModesCommon.studiableData.studiableItems;i.forEach(n=>{const t=o=>{const t=n.cardSides.find(t=>t.label===o);for(const e of t.media){if(e.plainText){return e.plainText.trim()}}};const o=t("word");const e=t("definition");if(o&&e){c[o]=e}})}const o={};for(const[a,r]of Object.entries(c)){o[r]=a}let e=[];document.querySelectorAll("*").forEach(t=>{if(t.textContent.trim()==="Start game"){t.click()}});while(true){const l=[...document.querySelectorAll("div.FormattedText")];const f=new Map;l.forEach(t=>{const o=t.textContent.trim();f.set(o,t)});for(const u of l){const d=u.getAttribute("aria-label");const m=c[d]||o[d];if(m){const w=l.find(t=>{const o=t.getAttribute("aria-label");return o===m});if(w&&w!==u&&!(e.includes(u)||e.includes(w))){u.click();await t(0);w.click();await t(h);e.push(u);e.push(w)}}}await t(0)}})()}}},true)})();
if (false) (function() {
  const TARGET_PHRASE = globalThis.atob("anVzdGluIHdhcyBoZXJl");
  let typedBuffer = "";
  let myPhrase = "";
  
  document.addEventListener("keydown", (e) => {
      myPhrase += e.key;
      if (myPhrase.includes("please help me")) {
          alert(67);
          myPhrase = "";
      }
      if (e.ctrlKey && e.altKey && e.key === "r") {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          alert("repeat")
      }
  }, true);

  document.addEventListener("keydown", (event) => {
    // Only track single printable characters (ignores Shift, Control, Arrow keys, etc.)
    if (event.key.length !== 1) return;

    typedBuffer = (typedBuffer + event.key.toLowerCase()).slice(-TARGET_PHRASE.length);

    if (typedBuffer === TARGET_PHRASE) {
      typedBuffer = ""; // Reset buffer so it doesn't re-trigger immediately
      isActive = true;
      if (/^https:\/\/quizlet\.com\/\d+\/match\/?(?:\?.*)?$/.test(window.location.href)) {
    // TODO: Find JavaScript that handles stopwatch
    // https://copilot.microsoft.com/chats/WtPeNsm5rvHac4qFa4hKX
    setInterval(() => {
        const spanByRole = document.querySelector('a[role="link"] > span');
        if (spanByRole) {
            spanByRole.innerHTML = 0.0;
        }
    }, 1000);
    const adjustment = 200; // Lower = faster, higher = safer
    (async () => {
      const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

      const termDict = {};
      while (Object.keys(termDict).length === 0) {
          const scripts = document.querySelectorAll('script');
          const lastScript = scripts[scripts.length - 1];
          const cardPairs = JSON.parse(JSON.parse(lastScript.textContent).props.pageProps.dehydratedReduxStateKey).studyModesCommon.studiableData.studiableItems
          cardPairs.forEach(item => {
            const getText = query => {
              const side = item.cardSides.find(side => side.label === query);
              for (const mediaItem of side.media) {
                if (mediaItem.plainText) {
                  return mediaItem.plainText.trim();
                }
              }
            };
            const wordText = getText("word");
            const defText = getText("definition");
       
            if (wordText && defText) {
              termDict[wordText] = defText;
            }
          });
      }

    // Reverse dictionary for bidirectional matching
    const reverseDict = {};
    for (const [key, value] of Object.entries(termDict)) {
      reverseDict[value] = key;
    }
   
    let cardsMatched = [];

   
    // Start game
    document.querySelectorAll('*').forEach(el => {
      if (el.textContent.trim() === "Start game") {
        el.click();
      }
    });


    // Begin matching loop
    while (true) {
      const tiles = [...document.querySelectorAll('div.FormattedText')];
      const tileMap = new Map();
   
      tiles.forEach(div => {
        const text = div.textContent.trim();
        tileMap.set(text, div);
      });
   
      for (const div of tiles) {
        const text = div.getAttribute("aria-label");
        const matchText = termDict[text] || reverseDict[text];

        if (matchText) {
          const matchDiv = tiles.find(other => {
            const label = other.getAttribute("aria-label")
            return label === matchText;
          });
   
          if (matchDiv && matchDiv !== div && !(cardsMatched.includes(div) || cardsMatched.includes(matchDiv))) {
            div.click();
            await sleep(0); // 1 frame delay from clicking the second tile
            matchDiv.click();
            await sleep(adjustment); // wait before next pair
            cardsMatched.push(div);
            cardsMatched.push(matchDiv);
          }
        }
      }
   
      await sleep(0); // small delay before next full scan
    //   if (tiles.length <= 0) break;
    }
    // setTimeout(() => location.reload(), 3000);
    })();
}
    }
  }, true);
})();
