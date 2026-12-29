// V12.28.2026
if (document.querySelector("span.menu-item__badge span")) alert("You have a Canvas Notification!")
// Active Websites: All

function replaceTextSafely(searchText, replacementText) {
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    null,
    false
  );

  let node;
  while ((node = walker.nextNode())) {
    // Skip <script> and <style> tags so you don't break inline code or CSS
    const parentTag = node.parentNode?.nodeName;
    if (parentTag !== 'SCRIPT' && parentTag !== 'STYLE') {
      node.nodeValue = node.nodeValue.replaceAll(searchText, replacementText);
    }
  }
}``

function openDictionaryPopup(word, dictHist) {
  if (!word || !word.trim() || dictHist[1] === word) {
      dictHist[0].remove();
      dictHist[1] = "";
      return;
  }
  const cleanWord = word.trim();
  const encoded = encodeURIComponent(cleanWord.toLowerCase());

  // Remove any existing popup first
  const existing = document.getElementById("dict-mini-popup");
  if (existing) existing.remove();

  // Create popup container
  const popup = document.createElement("div");
  popup.id = "dict-mini-popup";
  Object.assign(popup.style, {
    position: "fixed",
    top: "24px",
    right: "24px",
    width: "380px",
    height: "460px",
    background: "#18181b",
    color: "#f4f4f5",
    border: "1px solid #3f3f46",
    borderRadius: "10px",
    boxShadow: "0 12px 30px rgba(0, 0, 0, 0.55)",
    zIndex: "2147483647",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    fontFamily: "system-ui, -apple-system, sans-serif",
    resize: "both"
  });

  // Header (draggable)
  const header = document.createElement("div");
  Object.assign(header.style, {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "8px 12px",
    background: "#27272a",
    borderBottom: "1px solid #3f3f46",
    cursor: "grab",
    userSelect: "none",
    fontSize: "13px",
    fontWeight: "600"
  });
  header.innerHTML = `
    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Definition: ${cleanWord}</span>
    <div style="display:flex;gap:6px;align-items:center;">
      <a href="https://www.google.com/search?q=define+${encoded}" target="_blank" rel="noopener noreferrer"
         style="color:#60a5fa;text-decoration:none;font-size:11px;font-weight:500;">Google ↗</a>
      <button type="button" id="dict-popup-close"
              style="background:#3f3f46;color:#fff;border:none;border-radius:4px;padding:2px 7px;cursor:pointer;font-size:12px;">×</button>
    </div>
  `;

  // Iframe (Wiktionary mobile view is clean and allows iframe embedding)
  const iframe = document.createElement("iframe");
  iframe.src = `https://en.m.wiktionary.org/wiki/${encoded}`;
  Object.assign(iframe.style, {
    width: "100%",
    height: "100%",
    border: "none",
    background: "#ffffff",
    flex: "1"
  });

  popup.appendChild(header);
  popup.appendChild(iframe);
  document.body.appendChild(popup);

  // Close button
  header.querySelector("#dict-popup-close").addEventListener("click", () => {
    popup.remove();
  });

  // Dragging logic
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  header.addEventListener("mousedown", (e) => {
    if (e.target.tagName === "BUTTON" || e.target.tagName === "A") return;
    isDragging = true;
    header.style.cursor = "grabbing";
    const rect = popup.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    popup.style.left = rect.left + "px";
    popup.style.top = rect.top + "px";
    popup.style.right = "auto";
    iframe.style.pointerEvents = "none"; // Prevents iframe from stealing mouse events while dragging
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const maxX = window.innerWidth - popup.offsetWidth;
    const maxY = window.innerHeight - header.offsetHeight;
    popup.style.left = Math.max(0, Math.min(e.clientX - offsetX, maxX)) + "px";
    popup.style.top = Math.max(0, Math.min(e.clientY - offsetY, maxY)) + "px";
  });

  window.addEventListener("mouseup", () => {
    if (!isDragging) return;
    isDragging = false;
    header.style.cursor = "grab";
    iframe.style.pointerEvents = "";
  });

  dictHist[0] = popup;
  dictHist[1] = word;
}

[
    ["Randolf", "Father"],
    ["Jennifer", "Mother"],
    ["Montiel", "M."],
    ["23 Bond", "Justin's Address"],
].forEach(aList => replaceTextSafely(aList[0], aList[1]));

try {
// SET ACTIVE WEBSITES TO ALL
// Ctrl + Alt + T to open Crosh (aka Command Prompt for Chromebook)
// https://copilot.microsoft.com/chats/WtPeNsm5rvHac4qFa4hKX
// Go to "chrome:flags#ash-debug-shortcuts" and enable,
// then Search + Shift + P to toggle the touchpad and Search + Shift + T to toggle the touchscreen
// Also check out "chrome://flags/#enable-force-dark"
// Ctrl + Shift + Alt + B toggles UI debug borders on and off as a Chrome OS developer/debugging shortcut
if (document.title.toLowerCase().includes("edpuzzle")) {
    alert("You can watch the EdPuzzle video in the background using split screen!");
}
const url = window.location.href;
const fakeGrades = true;
const fakeGradeNum = 100;
const fakeGradeLetter = "A+";

// Double Canvas grades
if (url.includes("pcti.instructure.com")) {
    if ("Also change the circle in quizzes") {
        const observer = new MutationObserver(() => { // TODO: Add MutationObserver to like all setInterval
            document.querySelectorAll("circle").forEach(circle => {
                circle.style.setProperty('stroke-dashoffset', `${44 * (fakeGradeNum/100 - 1)}em`, 'important');
            });
        });
        observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
        });
    }
    
    (function() {
      const PERCENT_REGEX = /-?\d+(?:\.\d+)?%/g;
    
      function replaceAllPercents(root) {
          return; // LITERALLY RUINED MY AP STATS HW AAAAAAAAAAAAAAAA
        if (!root) return;
        const walker = document.createTreeWalker(
          root,
          NodeFilter.SHOW_TEXT,
          {
            acceptNode(node) {
              const parentTag = node.parentElement?.tagName;
              if (parentTag === "SCRIPT" || parentTag === "STYLE" || parentTag === "NOSCRIPT") {
                return NodeFilter.FILTER_REJECT;
              }
              return /-?\d+(?:\.\d+)?%/.test(node.nodeValue)
                ? NodeFilter.FILTER_ACCEPT
                : NodeFilter.FILTER_SKIP;
            }
          }
        );
    
        const nodes = [];
        let n;
        while ((n = walker.nextNode())) nodes.push(n);
    
        nodes.forEach(node => {
          const updated = node.nodeValue.replace(PERCENT_REGEX, `${fakeGradeNum}%`);
          if (node.nodeValue !== updated) {
            node.nodeValue = updated;
          }
        });
      }
    
      function sweepPageAndFrames() {
        replaceAllPercents(document.body);
        document.querySelectorAll("iframe").forEach(frame => {
          try {
            if (frame.contentDocument?.body) {
              replaceAllPercents(frame.contentDocument.body);
            }
          } catch {}
        });
      }
    
      // Run immediately
      sweepPageAndFrames();
    
      // Keep overwriting whenever Canvas React re-renders
      const observer = new MutationObserver(() => {
        sweepPageAndFrames();
      });
    
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
      });
    })();
}

/**/ // Canva Hide Present GUI VVVVV
setInterval(() => {
    const canvaPresentationGUI = document.querySelector("._10frKg");
    if (canvaPresentationGUI) canvaPresentationGUI.remove();
}, 1);
/**/ // Canva Hide Present GUI ^^^^^
// Canva Present Mode Shortcut/Canva Presenter View VVVVV
(function() {
  if (!window.location.hostname.includes("canva.com")) return;

  function findVisibleButton(regex, excludeBtn = null) {
    return Array.from(document.querySelectorAll('button, [role="button"], [role="menuitem"]'))
      .find(el => {
        if (el === excludeBtn || el.offsetParent === null) return false;
        const label = (el.getAttribute("aria-label") || el.textContent || "").trim();
        return regex.test(label);
      });
  }

  function clickPresenterViewOption(excludeBtn) {
    setTimeout(() => {
      const presenterViewBtn = findVisibleButton(/^presenter\s+view/i, excludeBtn);
      if (presenterViewBtn) {
        presenterViewBtn.click();
        clickConfirmPresent(presenterViewBtn);
      }
    }, 250);
  }

  function clickConfirmPresent(initialBtn) {
    setTimeout(() => {
      const confirmBtn = Array.from(document.querySelectorAll('button, [role="button"]'))
        .reverse()
        .find(el => {
          if (el === initialBtn || el.offsetParent === null) return false;
          const label = (el.getAttribute("aria-label") || el.textContent || "").trim();
          return /^present(\s+full\s*screen)?$/i.test(label);
        });
      if (confirmBtn) confirmBtn.click();
    }, 250);
  }

  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey && event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();

      // 1. Try direct "Present" button (Presentation designs) -> opens the menu containing "Presenter view"
      const directPresent = findVisibleButton(/^present$/i);
      if (false && directPresent) {
        directPresent.click();
        clickPresenterViewOption(directPresent);
        return;
      }

      // 2. Fallback: Open "Share" menu -> click "Present" -> click "Presenter view"
      const shareBtn = findVisibleButton(/^share$/i);
      if (shareBtn) {
        shareBtn.click();
        setTimeout(() => {
          const menuPresent = findVisibleButton(/^present$/i, shareBtn);
          if (menuPresent) {
            menuPresent.click();
            // clickPresenterViewOption(menuPresent); // CANVA TODO: CHECKUP
          } else {
            // In case "Presenter view" is already exposed directly inside the Share menu
            const directMenuPresenter = findVisibleButton(/^presenter\s+view/i, shareBtn);
            if (directMenuPresenter) {
              directMenuPresenter.click();
              // clickConfirmPresent(directMenuPresenter);
            }
          }
        }, 250);
      }
    }
  }, true);
})();
// Canva Present Mode Shortcut/Canva Presenter View ^^^^^

// Opens Grades tab
const gradesLink = document.querySelector('#grades-link.grades b.nav-badge');
if (gradesLink && !url.includes("grades")) {
    const event = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      ctrlKey: true,
      metaKey: true // For macOS listeners
    });
    gradesLink.dispatchEvent(event);
}
// setInterval(() => {
//     copyText("lol", false); // OPTIONAL TODO: maybe make it work for lockdown?
// }, 1);

function copyText(text, display=true) {
    navigator.clipboard.writeText(text)
      .then(() => {
        if (display) alert("Text copied to clipboard!");
      })
      .catch(err => {
        if (display) alert("Failed to copy:", err);
      });
}

// Dashboard STAYS as Dashboard
if (url.match(/^https:\/\/pcti\.instructure\.com\/?(?:\?.*)?$/)) {
    document.addEventListener('click', (event) => {
      // Find the closest anchor tag in case the user clicked an element inside the link (like an icon or span)
      const link = event.target.closest('a');
    
      // Ensure it's a valid link with an href attribute
      if (!link || !link.href) return;
    
      // Ignore if the user is already trying to open it in a new tab (Ctrl+Click, Cmd+Click, or Middle-Click)
      if (event.ctrlKey || event.metaKey || event.button === 1) return;
    
      // Prevent the default same-tab navigation
      event.preventDefault();
    
      // Open the URL in a new tab safely
      window.open(link.href, '_blank', 'noopener,noreferrer');
    });
}

function displayDict(dict, delimiter=": ", sep="\n") {
    let output = '';
    for (const [key, value] of Object.entries(dict)) {
      output += `${key}${delimiter}${value}${sep}`;
    }
    alert(output);
}

function showPopup(message) {
    // Create popup element
    const popup = document.createElement("div");
    popup.textContent = message;

    // Style it
    Object.assign(popup.style, {
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        background: "rgba(0,0,0,0.8)",
        color: "white",
        padding: "20px 30px",
        borderRadius: "10px",
        fontSize: "18px",
        zIndex: 2147483646,
        opacity: 0,
        transition: "opacity 0.3s ease"
    });

    // Add to page
    document.body.appendChild(popup);

    // Fade in
    requestAnimationFrame(() => {
        popup.style.opacity = 1;
    });

    // Remove after 3 seconds
    setTimeout(() => {
        popup.style.opacity = 0;
        setTimeout(() => popup.remove(), 300); // wait for fade-out
    }, 3000);
}

function main() {
try {
// Fill in empty Canvas Refined Custom Tasks
// <span style="color:#cccccc;font-size:12px;margin-top:-2px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;box-sizing:border-box;padding-right:22px;">
setInterval(() => {
    document.querySelectorAll('span[style="color:#cccccc;font-size:12px;margin-top:-2px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;box-sizing:border-box;padding-right:22px;"]').forEach(ele => {
        ele.innerHTML = "<span style='color:black'>Custom Task</span>";
    });
}, 1);
// URL LOGIC VVV
if (url.match(/^https:\/\/example\.com\/?(?:\?.*)?$/)) {
    document.documentElement.innerHTML = "";
} else if (url.includes("knowt.com/study/flashcards/64c815cf-e945-4c2e-89a0-69c5347fcbc5/learn")) {
const text = document.querySelector(".ProseMirror").innerText;
const box = document.querySelector('.new_bodyS.MuiBox-root.knowt-qr172j');

// Fill out answer
Object.getOwnPropertyDescriptor(
    window.HTMLTextAreaElement.prototype,
    "value"
).set.call(box, text);
box.dispatchEvent(new Event("input", { bubbles: true }));

// Click buttons
[...document.querySelectorAll("button")].find(
    btn => btn.innerText.trim() === "Answer"
)?.click();
[...document.querySelectorAll("button")].find(
    btn => btn.innerText.trim().startsWith("Next")
)?.click();
} else if (url.startsWith("https://codehs.com/student") && url.includes("/assignment/")) {
    // localStorage.setItem("SnVzdGluJ3MgS2V5", ""); // Reset code
    const codeHSAPI = "TWFkZSBieSBKdXN0aW4gQ2h1YQ==";
    const fakeOne = "bG9s";
    const fakeTwo = "dHMgc28gZmFrZSBsb2w=";
    if (localStorage.getItem("SnVzdGluJ3MgS2V5") === codeHSAPI) {
        const solution = window.pageSpecific.solution;
       
        function decodeEscapedString(str) {
            // Step 1: convert \uXXXX → actual characters
            const unicodeDecoded = str.replace(/\\u([\dA-F]{4})/gi, (_, code) =>
                String.fromCharCode(parseInt(code, 16))
            );
       
            // Step 2: decode HTML entities (&quot;, &lt;, &gt;, etc.)
            const textarea = document.createElement("textarea");
            textarea.innerHTML = unicodeDecoded;
            return textarea.value;
        }
       
        readableCode = decodeEscapedString(solution);
       
        const editor = ace.edit(document.querySelector(".ace_editor"));
        const existingReadable = editor.getValue();
        const session = editor.getSession();
        function checkAviary(codeHSAPI) {
            successBtn.style.display = "";
            failureBtn.style.display = "";
            // 1. Create the button
            successBtn.textContent = "Add solution to the end of editor";
            failureBtn.textContent = "Replace entire code in editor with solution";
           
            // 3. Add a click listener
            successBtn.addEventListener("click", () => {
                setTimeout(() => {successBtn.style.display = "none";}, 5000);
                successBtn.innerHTML = "If you don't see the code, please save and refresh, or press enter at the bottom of the code a few times.";
                btn.style.display = "none";
                failureBtn.style.display = "none";
                cancelBtn.style.display = "none";
                // Append text using Ace API
                session.insert({
                    row: session.getLength(),
                    column: 0
                }, "\n" + readableCode);
            });
            failureBtn.addEventListener("click", () => {
                btn.style.display = "none";
                successBtn.style.display = "none";
                failureBtn.style.display = "none";
                cancelBtn.style.display = "none";
                // Replace the whole editor
                // editor.setValue(existingReadable + "\n" + readableCode, -1);
                editor.setValue(readableCode, -1);
            });
        }
   
        // 1. Create the button
        const btn = document.createElement("button");
        const successBtn = document.createElement("button");
        const failureBtn = document.createElement("button");
        const cancelBtn = document.createElement("button");
        btn.textContent = "Show Solution";
        cancelBtn.textContent = "Cancel & Remove Buttons";
   
        // 2. Style it so it appears at the top
        btn.style.whiteSpace = "break-spaces";
        // btn.style.position = "fixed";
        btn.style.top = "10px";
        btn.style.left = "10px";
        btn.style.zIndex = "2147483646";   // make sure it's above everything
        btn.style.padding = "10px 15px";
        btn.style.fontSize = "16px";
        successBtn.style.display = "none";
        // successBtn.style.position = "fixed";
    successBtn.style.top = "10px";
    successBtn.style.left = "10px";
    successBtn.style.zIndex = "2147483646";   // make sure it's above everything
    successBtn.style.padding = "10px 15px";
    successBtn.style.fontSize = "16px";
    failureBtn.style.display = "none";
    // failureBtn.style.position = "fixed";
    failureBtn.style.top = "60px";
    failureBtn.style.left = "10px";
    failureBtn.style.zIndex = "2147483646";   // make sure it's above everything
    failureBtn.style.padding = "10px 15px";
    failureBtn.style.fontSize = "16px";
    // cancelBtn.style.position = "fixed";
    cancelBtn.style.top = "110px";
    cancelBtn.style.left = "10px";
    cancelBtn.style.zIndex = "2147483646";   // make sure it's above everything
    cancelBtn.style.padding = "10px 15px";
    cancelBtn.style.fontSize = "16px";
   
    // 3. Add a click listener
    btn.addEventListener("click", () => {
        btn.innerHTML = readableCode.replace(/\n/g, "<br>");
        btn.style.fontSize = "12px";
        btn.style.textAlign = "left";
        btn.style.fontFamily = "monospace"; // optional but looks way better
        checkAviary(codeHSAPI);
    });
    cancelBtn.addEventListener("click", () => {
        btn.style.display = "none";
        successBtn.style.display = "none";
        failureBtn.style.display = "none";
        cancelBtn.style.display = "none";
    });
   
    // 4. Add it to the page
    const container = document.createElement("div");
    container.style.position = "fixed";
    container.style.top = "10px";
    container.style.left = "10px";
    container.style.zIndex = "2147483646";
    container.style.display = "flex";
    container.style.flexDirection = "column";
   
    container.appendChild(btn);
    container.appendChild(successBtn);
    container.appendChild(failureBtn);
    container.appendChild(cancelBtn);
   
    document.body.appendChild(container);
    } else {
        localStorage.setItem("SnVzdGluJ3MgS2V5", prompt(globalThis.atob("Rm9yIEp1c3Rpbg==")));
    }
} else if (url.includes("thephysicsaviary.com/Physics/APPrograms") && !url.includes("find.php")) {
    const name = "Justin Chua";
    document.getElementById("StudentName").value = name ? name : prompt("Enter your name");

    const dataAPI = "TWFkZSBieSBKdXN0aW4gQ2h1YQ==";
    function checkAviary(dataAPI) {
        // 1. Create the button
        const successBtn = document.createElement("button");
        const failureBtn = document.createElement("button");
        successBtn.textContent = "It worked!";
        failureBtn.textContent = "It failed.";
       
        // 2. Style it so it appears at the top
        successBtn.style.position = "fixed";
        successBtn.style.top = "10px";
        successBtn.style.left = "10px";
        successBtn.style.zIndex = "2147483646";   // make sure it's above everything
        successBtn.style.padding = "10px 15px";
        successBtn.style.fontSize = "16px";
        failureBtn.style.position = "fixed";
        failureBtn.style.top = "60px";
        failureBtn.style.left = "10px";
        failureBtn.style.zIndex = "2147483646";   // make sure it's above everything
        failureBtn.style.padding = "10px 15px";
        failureBtn.style.fontSize = "16px";
       
        // 3. Add a click listener
        successBtn.addEventListener("click", () => {
            successBtn.style.display = "none";
            failureBtn.style.display = "none";
        });
        failureBtn.addEventListener("click", () => {
            successBtn.click();
            answerIter = 1;
            try {
                while (globalThis[`Response${answerIter}`]) {
                    let trueVal = prompt(`Enter value #${answerIter} (or press enter if done)`);
                    try{$(`#A${answerIter}`).val(trueVal);}catch(_){try{document.getElementById(`A${answerIter}`).value = trueVal;}catch(_){}}
                    try{globalThis[`Response${answerIter}`] = trueVal;}catch(_){}
                    answerIter++;
                }
            } catch(_) {} finally {
                SubmitForm();
                checkAviary(dataAPI);
            }
        });
       
        // 4. Add it to the page
        document.body.appendChild(successBtn);
        document.body.appendChild(failureBtn);
    }

    // 1. Create the button
    const btn = document.createElement("button");
    const skipBtn = document.createElement("button");
    const cancelBtn = document.createElement("button");
    btn.textContent = "Click Me after you click the check button and the results screen show up! :D";
    skipBtn.textContent = "Optional: Click Me if there is a cutscene after checking answers! (Warning: Not garunteed; refresh if the page breaks.)";
    cancelBtn.textContent = "Cancel & Remove Buttons";

    // 2. Style it so it appears at the top
    btn.style.position = "fixed";
    btn.style.top = "10px";
    btn.style.left = "10px";
    btn.style.zIndex = "2147483646";   // make sure it's above everything
    btn.style.padding = "10px 15px";
    btn.style.fontSize = "16px";
    skipBtn.style.position = "fixed";
    skipBtn.style.top = "60px";
    skipBtn.style.left = "10px";
    skipBtn.style.zIndex = "2147483646";   // make sure it's above everything
    skipBtn.style.padding = "10px 15px";
    skipBtn.style.fontSize = "16px";
    cancelBtn.style.position = "fixed";
    cancelBtn.style.top = "110px";
    cancelBtn.style.left = "10px";
    cancelBtn.style.zIndex = "2147483646";   // make sure it's above everything
    cancelBtn.style.padding = "10px 15px";
    cancelBtn.style.fontSize = "16px";
   
    // 3. Add a click listener
    btn.addEventListener("click", () => {
        btn.style.display = "none";
        skipBtn.style.display = "none";
        cancelBtn.style.display = "none";
        setInterval(() => {
            try {
                document.getElementById("A1").value = FinalLocation;
            } catch(_) {}
        }, 1000);
        let answerIter = 1;
        while (globalThis[`Answer${answerIter}`] !== undefined) {
            try{$(`#A${answerIter}`).val(globalThis[`Answer${answerIter}`]);}catch(_){try{document.getElementById(`A${answerIter}`).value = globalThis[`Answer${answerIter}`];}catch(_){}}
            globalThis[`Response${answerIter}`] = globalThis[`Answer${answerIter}`];
            answerIter++;
        }
        SubmitForm();
        checkAviary(dataAPI);
    });
    skipBtn.addEventListener("click", () => {
        skipBtn.style.display = "none";
        cancelBtn.style.display = "none";
        for (i = 0; i < 10; i++) {
            SubmitForm();
        }
    });
    cancelBtn.addEventListener("click", () => {
        btn.style.display = "none";
        skipBtn.style.display = "none";
        cancelBtn.style.display = "none";
    });
   
    // 4. Add it to the page
    document.body.appendChild(btn);
    document.body.appendChild(skipBtn);
    document.body.appendChild(cancelBtn);

    // document.getElementById("BeginButton").click();
    // // TODO: Make it work!!!
    // try{
    //     SubmitForm();
    // } catch (_) {
    //     try {
    //         document.getElementById("SubmitButton").click();
    //     } catch (_) {
    //         try {
    //             for (i = 0; i < 5; i++) {
    //                 document.querySelectorAll(".Button").forEach(el => {
    //                     if (window.getComputedStyle(el).display !== "none") {
    //                         el.click();
    //                     }
    //                 });
    //             }
    //         } catch(e) {
    //             alert(`Oh no! There's been an error! Show this to Justin: ${e}\n${e.stack}`);
    //         }
    //     }
    // }

    // requestAnimationFrame(() => {
    //     aviaryVars = SubmitForm.toString().split("\n\tError")[0].split("\n\t").slice(1);
    //     // alert(`2121 ${aviaryVars}`)
    //     // if (!aviaryVars.includes("Answer")) alert(aviaryVars);
    //     aviaryVars.forEach(line => {
    //         try{eval(line)}catch(e){if(true){alert(`${line}\n${e}\n${e.stack}`)}}
    //         if (line.match(/^[\s]*Answer\d+/)) try{alert(eval(line.split("=")[0]));}catch(e){if(true){alert(`${line}\n${e}\n${e.stack}`)}}
    //     });
    //     document.querySelectorAll("input[class=FormInputs]").forEach(response => {
    //         response.value = 1;
    //     });
    // });
// Double Canvas Grade (1/4)
} else if (fakeGrades && url.match(/^https:\/\/pcti\.instructure\.com\/?(?:\?.*)?$/) || url.match(/^https:\/\/pcti\.instructure\.com\/courses\/\d+(?:\?.*)?$/)) {
  document.querySelectorAll('div.event-details p').forEach(p => {
    const html = p.innerHTML.trim();
    const text = p.textContent.trim();

    // Case 1: Match "<strong>[earned] out of [possible]</strong>"
    const scoreMatch = html.match(
      /^<strong>(\d+(?:\.\d+)?) out of (\d+(?:\.\d+)?)<\/strong>$/
    );

    if (scoreMatch) {
      const possible = parseFloat(scoreMatch[2]);
      const doubled = (fakeGradeNum/100 * possible).toFixed(2).replace(/\.00$/, ''); // Clean trailing .00
      p.innerHTML = `<strong>${doubled} out of ${possible}</strong>`;
      return;
    }

    // Case 2: Match '"[any string]"'
    const quoteMatch = html.match(/^"[^"]*"$/);
    if (quoteMatch) {
      const praiseOptions = ["Great job", "Outstanding", "Amazing", "Incredible work"];
      const randomPraise = praiseOptions[Math.floor(Math.random() * praiseOptions.length)];
      p.textContent = `"${randomPraise}, Justin!"`;
    }

    // Case 3: Match "[Number]%" (e.g., "95%" or "50%")
    const percentMatch = text.match(/^(\d+(?:\.\d+)?)%$/);
    if (percentMatch) {
      p.innerHTML = `<strong>${fakeGradeNum}%<strong>`;
    }
  });

setInterval(() => {
document.querySelectorAll("div.sc-cxFLnm.gouYvy").forEach(div => {
  const text = div.textContent.trim();

  // Match "Graded:  0/30 points | 30 mins ago"
  const match = text.match(/^Graded:\s+(\d+)\s*\/\s*(\d+)\s*points\s*\|\s*(.+)$/);

  if (match) {
    const denominator = parseInt(match[2], 10);
    const rest = match[3];

    // Double the denominator value
    const newNumerator = denominator * fakeGradeNum/100;

    div.textContent = `Graded:  ${newNumerator}/${denominator} points | ${rest}`;
  }
  // If not "Graded:", leave textContent unchanged
});
}, 1)

  // ONLY FOR BETTERCAMPUS EXTENSION
  setInterval(() => {
      document.querySelectorAll('a.bettercanvas-card-grade').forEach(a => {
          a.textContent = `${fakeGradeNum}%`;
      });
  }, 1);
}
// Check Class Rank (class-rank.js)
else if (url.includes("https://ps.pcti.tec.nj.us/guardian/r") && url.includes("_reportcard.html")) {
   
    fetch(url)
        .then(res => res.text())
        .then(html => {
            // Split into lines
            const lines = html.split("\n");
            // alert(lines)

            // Find first line containing "Class Rank:"
            const match = lines.find(line => line.includes("Class Rank:"));

            if (match) {
                alert("Found: " + match.trim());
            } else {
                alert("No Class Rank found");
            }
        })
        .catch(err => {
            alert("Fetch blocked by CORS or network error");
            console.error(err);
        });
// CollegeBoard Score Faker (hide_collegeboard.js)
} else if (false && url.includes("https://apclassroom.collegeboard.org/")) {
    setInterval(() => {
        // Deselect current answer
        document.querySelectorAll(".letter.--chosen").forEach(letter => {letter.className = "letter"});
       
        // Auto select correct answer
        document.querySelectorAll(".AccessibilityWrapper.mcq-option").forEach(option => {if (!option.className.includes("--correct") && option.querySelector(".response-analysis-wrapper").querySelector(".icon.--correct")) option.click();});
        document.querySelectorAll(".AccessibilityWrapper.mcq-option.--correct").forEach(letter => {letter.querySelector(".letter").className = "letter --chosen"});
       
        // Move percentage line to the very right
        document.querySelector(".percentage-line.percentage-line__right").style.marginRight = "0%"
       
        // Set score to max
        document.querySelectorAll(".flex.items-center.h-8.dark.performance-score").forEach(score => score.textContent = `${score.textContent.split("/")[1]}/${score.textContent.split("/")[1]}`)
       
        // Change all responses to correct
        document.querySelectorAll(".font-normal.text-default.text-red-500").forEach(s => {s.textContent = "1/1";s.className = ".font-normal text-default text-green-500"})
        document.querySelectorAll(".x-mark-big").forEach(mark => mark.className = "v-mark-big");
        document.querySelector('span[data-test-performance-icon-score="true"]').textContent = "1/1";
    }, 1);
// Double PowerSchool Grade Modifier
// TODO: When done, remove " && (url.startsWith("https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0319131278") || url.startsWith("https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042166894"))"
} else if (fakeGrades && (url.startsWith("https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0319131278") || url.startsWith("https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042166894")) && url.startsWith("https://ps.pcti.tec.nj.us/guardian/scores.html")) {
if ("Update flags table data to completed") {setInterval(() => {
    if (url.startsWith("https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042115146")) {
      // Update flags table data to completed
      document.querySelectorAll('td.codeCol').forEach(td => {
          flagType = td.querySelector('span.screen_readers_only.ng-binding').textContent.trim();
          if (flagType === 'collected') {
              td.innerHTML = `                            <span class="screen_readers_only ng-binding">collected</span>
                                <!-- ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].isincomplete --><div data-ng-if="studentAssignment._assignmentsections[0]._assignmentscores[0].isincomplete" class="tt-incomplete ps-icon ps-incomplete-inverse-green ng-scope" role="presentation"></div><!-- end ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].isincomplete -->`;
          } else if (flagType === 'late') {
              td.innerHTML = `                            <span class="screen_readers_only ng-binding">late</span>
                                <!-- ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].isincomplete --><div data-ng-if="studentAssignment._assignmentsections[0]._assignmentscores[0].isincomplete" class="tt-incomplete ps-icon ps-incomplete-inverse-green ng-scope" role="presentation"></div><!-- end ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].isincomplete -->`;
          } else if (flagType === 'missing') {
              td.innerHTML = `                            <span class="screen_readers_only ng-binding">missing</span>
                                <!-- ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].ismissing --><div data-ng-if="studentAssignment._assignmentsections[0]._assignmentscores[0].ismissing" class="tt-missing ps-icon ps-missing-inverse-green ng-scope" role="presentation"></div><!-- end ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].ismissing -->`;
          } else if (flagType === 'exempt from final grade') {
              td.innerHTML = `                            <span class="screen_readers_only ng-binding">exempt</span>
                                <!-- ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].ismissing --><div data-ng-if="studentAssignment._assignmentsections[0]._assignmentscores[0].ismissing" class="tt-missing ps-icon ps-missing-inverse-green ng-scope" role="presentation"></div><!-- end ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].ismissing -->`;
          } else if (flagType === 'absent') {
              td.innerHTML = `                            <span class="screen_readers_only ng-binding">absent</span>
                                <!-- ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].isabsent --><div data-ng-if="studentAssignment._assignmentsections[0]._assignmentscores[0].isabsent" class="tt-absent ps-icon ps-absent-inverse-green ng-scope" role="presentation"></div><!-- end ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].isabsent -->`;
          } else if (flagType === 'incomplete') {
              td.innerHTML = `                            <span class="screen_readers_only ng-binding">incomplete</span>
                                <!-- ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].isabsent --><div data-ng-if="studentAssignment._assignmentsections[0]._assignmentscores[0].isabsent" class="tt-absent ps-icon ps-absent-inverse-green ng-scope" role="presentation"></div><!-- end ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].isabsent -->`;
          } else if (flagType === 'excluded from final grade') {
              td.innerHTML = `                            <span class="screen_readers_only ng-binding">excluded</span>
                                <!-- ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].isabsent --><div data-ng-if="studentAssignment._assignmentsections[0]._assignmentscores[0].isabsent" class="tt-absent ps-icon ps-absent-inverse-green ng-scope" role="presentation"></div><!-- end ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].isabsent -->`;
          }
      });
    } else {
      // Update flags table data to completed
      if (false) document.querySelectorAll('td.codeCol').forEach(td => {
          flagType = td.querySelector('span.screen_readers_only.ng-binding').textContent.trim();
          if (flagType === 'collected') {
              td.innerHTML = `                            <span class="screen_readers_only ng-binding">collected</span>
                                <!-- ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected --><div data-ng-if="studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected" class="tt-collected ps-icon ps-collected-inverse-green ng-scope" role="presentation"></div><!-- end ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected -->`;
          } else if (flagType === 'late') {
              td.innerHTML = `                            <span class="screen_readers_only ng-binding">late</span>
                                <!-- ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected --><div data-ng-if="studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected" class="tt-collected ps-icon ps-collected-inverse-green ng-scope" role="presentation"></div><!-- end ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected -->`;
          } else if (flagType === 'missing') {
              td.innerHTML = `                            <span class="screen_readers_only ng-binding">missing</span>
                                <!-- ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected --><div data-ng-if="studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected" class="tt-collected ps-icon ps-collected-inverse-green ng-scope" role="presentation"></div><!-- end ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected -->`;
          } else if (flagType === 'exempt from final grade') {
              td.innerHTML = `                            <span class="screen_readers_only ng-binding">exempt</span>
                                <!-- ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected --><div data-ng-if="studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected" class="tt-collected ps-icon ps-collected-inverse-green ng-scope" role="presentation"></div><!-- end ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected -->`;
          } else if (flagType === 'absent') {
              td.innerHTML = `                            <span class="screen_readers_only ng-binding">absent</span>
                                <!-- ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected --><div data-ng-if="studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected" class="tt-collected ps-icon ps-collected-inverse-green ng-scope" role="presentation"></div><!-- end ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected -->`;
          } else if (flagType === 'incomplete') {
              td.innerHTML = `                            <span class="screen_readers_only ng-binding">incomplete</span>
                                <!-- ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected --><div data-ng-if="studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected" class="tt-collected ps-icon ps-collected-inverse-green ng-scope" role="presentation"></div><!-- end ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected -->`;
          } else if (flagType === 'excluded from final grade') {
              td.innerHTML = `                            <span class="screen_readers_only ng-binding">excluded</span>
                                <!-- ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected --><div data-ng-if="studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected" class="tt-collected ps-icon ps-collected-inverse-green ng-scope" role="presentation"></div><!-- end ngIf: studentAssignment._assignmentsections[0]._assignmentscores[0].iscollected -->`;
          }
      });
     
      const pre = document.querySelector('.comment pre');
      if (pre) {
        //   [
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0318578127&fg=R1&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=12/04/2025&enddate=03/17/2026&fg=R2&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=03/18/2026&enddate=06/21/2026&fg=R3&schoolid=50",
        //   ].forEach(ela_link => {
        //     if (url === ela_link) pre.textContent = "Tries his \"best\", I suppose.\nNothing he does is good enough.";
        //   })
      }
    
      // Update score spans like "96/100" to "200/100"
      document.querySelectorAll('td.score, span.ng-binding').forEach(span => {
        const match = span.textContent.trim().match(/^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
        if (match) {
          const max = match[2];
           span.textContent = `${fakeGradeNum/100*max}/${max}`;
        //   [
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0318578127&fg=R1&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=12/04/2025&enddate=03/17/2026&fg=R2&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=03/18/2026&enddate=06/21/2026&fg=R3&schoolid=50",
        //   ].forEach(ela_link => {
        //     if (url === ela_link) span.textContent = `${.6*max}/${max}`;
        //   })
        }
      });
    
      // Update percent column to 200
      document.querySelectorAll('td[data-ng-if*="showPercent"] span.ng-binding, td[data-ng-if*="showPercent"].ng-binding').forEach(span => {
        const thing = /^\d+(\.\d+)?$/
        if (span.textContent.trim().match(thing)) {
           span.textContent = fakeGradeNum;
        //   [
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0318578127&fg=R1&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=12/04/2025&enddate=03/17/2026&fg=R2&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=03/18/2026&enddate=06/21/2026&fg=R3&schoolid=50",
        //   ].forEach(ela_link => {
        //     if (url === ela_link) span.textContent = '60';
        //   })
        }
      });
    
      // Update grade column to "S"
      document.querySelectorAll('td[data-ng-if*="showGrade"].ng-binding').forEach(span => {
        const grade = span.textContent.trim();
        if (grade.match(/^(A[\+\-]?|B[\+\-]?|C[\+\-]?|D[\+\-]?|F)$/)) {
           span.textContent = fakeGradeLetter;
        //   [
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0318578127&fg=R1&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=12/04/2025&enddate=03/17/2026&fg=R2&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=03/18/2026&enddate=06/21/2026&fg=R3&schoolid=50",
        //   ].forEach(ela_link => {
        //     if (url === ela_link) span.textContent = 'F';
        //   })
        }
      });
     
      // Find the final grade cell by matching its content
      document.querySelectorAll('table.linkDescList td').forEach(td => {
        if (td.textContent.trim().endsWith('%')) {
            td.innerHTML = `${fakeGradeLetter} &nbsp; ${fakeGradeNum}%`;
        //   [
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0318578127&fg=R1&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=12/04/2025&enddate=03/17/2026&fg=R2&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=03/18/2026&enddate=06/21/2026&fg=R3&schoolid=50",
        //   ].forEach(ela_link => {
        //     if (url === ela_link) td.innerHTML = 'F &nbsp; 60%';
        //   })
        }
      });
     
     
      // Change Grade in Assignment Categories
      const rows = document.querySelectorAll('#sps-assignment-categories tbody tr');
      rows.forEach(row => {
        const cells = row.querySelectorAll('td');
    
        // Points Possible is at index 3, Points Earned at index 4
        const pointsPossible = cells[3].textContent.trim();
        if (pointsPossible && cells[4]) {
          cells[4].textContent = fakeGradeNum/100*pointsPossible;
        //   [
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0318578127&fg=R1&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=12/04/2025&enddate=03/17/2026&fg=R2&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=03/18/2026&enddate=06/21/2026&fg=R3&schoolid=50",
        //   ].forEach(ela_link => {
        //     if (url === ela_link) cells[4].textContent = Math.round(.6*pointsPossible, 2);
        //   })
        }
    
        // Grade is at index 5
        if (cells[5]) {
           cells[5].textContent = fakeGradeLetter;
        //   [
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0318578127&fg=R1&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=12/04/2025&enddate=03/17/2026&fg=R2&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=03/18/2026&enddate=06/21/2026&fg=R3&schoolid=50",
        //   ].forEach(ela_link => {
        //     if (url === ela_link) cells[5].textContent = 'F';
        //   })
        }
    
        // Grade Percentage is at index 6
        if (cells[6]) {
           cells[6].textContent = `${fakeGradeNum}%`;
        //   [
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0318578127&fg=R1&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=12/04/2025&enddate=03/17/2026&fg=R2&schoolid=50",
        //       "https://ps.pcti.tec.nj.us/guardian/scores.html?frn=0042071084&begdate=03/18/2026&enddate=06/21/2026&fg=R3&schoolid=50",
        //   ].forEach(ela_link => {
        //     if (url === ela_link) cells[6].textContent = '60%';
        //   })
        }
      });
    }
    }, 1);
}
} else if (url.startsWith("https://drive.google.com") || url.startsWith("https://docs.google.com")) {
// nvm it only affects google drive
} else if (false && url === "https://www.desmos.com/calculator") { // OPTIONAL TODO: Auto save feature?
    // try {
    // setInterval(()=>{
    //   let time = new Date();
    //   let state = Calc.getState();
    //   state.expressions.list[3].latex="t_I_R_L="+time.getHours()%12*3600+time.getMinutes()*60+time.getSeconds();
    //   Calc.setState(state);
    // }, 100);
    // } catch(error) {alert(error.stack)}

// Auto Save
    // setInterval(() => {
        // try{
        // const saveButton = Array.from(document.querySelectorAll('button'))
        //   .find(el => el.innerHTML.trim() === 'Save');
       
        // if (saveButton) {
        //   saveButton.click();
        //   saveButton.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
        //   alert("clicked!")
        // }
        // } catch (e) {alert(e.stack)}
let saveTimeout;

function autoSaveGraph() {
    // Debounce to prevent saving on every single keystroke/movement
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
        let state = calculator.getState();

        // Option A: Save locally in the browser
        localStorage.setItem('desmos_saved_state', JSON.stringify(state));
        console.log('Graph auto-saved locally at', new Date().toLocaleTimeString());

        // Option B: Send via fetch to your server API
        /*
        fetch('/api/save-graph', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(state)
        });
        */
    }, 1000); // Wait 1 second after last change before saving
}

// let elt = document.getElementById('calculator');
// alert(Calc)
// let calculator = Desmos.GraphingCalculator(elt);

// Listen for any changes in the expressions or settings
Calc.observe('change', function() {
    alert(21);
    autoSaveGraph();
});
} else if (url.includes("https://runestone.academy")) { // CSAWESOME
    /*alert(`Be sure to Ctrl + F the following:
Next >
Check Me
Save & Run
Video
Check
Save`);*/
    if (!['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        null;
    }

    (function() {
      // 1. Clean up old instances
      const existingBox = document.getElementById('customAceSearchBox');
      if (existingBox) existingBox.remove();
      const existingStyle = document.getElementById('aceSearchBoxStyles');
      if (existingStyle) existingStyle.remove();
   
      // 2. Add Styles (includes .minimized state)
      const style = document.createElement('style');
      style.id = 'aceSearchBoxStyles';
      style.textContent = `
        .ace-dark-search-box {
          position: fixed;
          top: 10px;
          right: 10px;
          z-index: 2147483646;
          background-color: #2d2d2d;
          border: 1.5px solid #4a8bf5;
          border-radius: 6px;
          padding: 6px 8px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.6);
          font-family: Menlo, Monaco, Consolas, "Courier New", monospace;
          font-size: 12px;
          color: #cccccc;
          user-select: none;
          width: 320px;
          box-sizing: border-box;
          transition: width 0.15s ease, padding 0.15s ease;
        }
   
        .ace-dark-search-box.minimized {
          width: auto;
          padding: 4px;
        }
   
        .ace-dark-search-box.minimized .ace-search-body {
          display: none !important;
        }
   
        .ace-search-body {
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex: 1;
        }
   
        .ace-search-row {
          display: flex;
          align-items: center;
          gap: 4px;
        }
   
        .ace-search-input {
          background-color: #1e1e1e;
          border: 1px solid #444444;
          color: #d4d4d4;
          padding: 4px 8px;
          border-radius: 3px;
          font-family: inherit;
          font-size: 12px;
          flex: 1;
          outline: none;
          min-width: 0;
        }
   
        .ace-search-input:focus {
          border-color: #4a8bf5;
        }
   
        .ace-btn {
          background-color: #363636;
          border: 1px solid #444444;
          color: #b0b0b0;
          padding: 2px 6px;
          border-radius: 3px;
          cursor: pointer;
          font-size: 11px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 22px;
          min-width: 22px;
          box-sizing: border-box;
        }
   
        .ace-btn:hover {
          background-color: #4a4a4a;
          color: #ffffff;
        }
   
        .ace-btn-close {
          border: none;
          background: transparent;
          font-size: 14px;
          padding: 0 4px;
          color: #888888;
          cursor: pointer;
        }
   
        .ace-btn-close:hover {
          color: #ffffff;
        }
   
        .ace-counter {
          color: #888888;
          font-size: 11px;
          flex: 1;
          padding-left: 4px;
        }
      `;
      document.head.appendChild(style);
   
      // 3. Inject Search Box DOM
      const searchBox = document.createElement('div');
      searchBox.id = 'customAceSearchBox';
      searchBox.className = 'ace-dark-search-box';
      searchBox.innerHTML = `
        <div style="display: flex; align-items: flex-start;">
          <div class="ace-search-body">
            <div class="ace-search-row">
              <input type="text" id="aceSearchInput" class="ace-search-input" value=".btn.btn-success || iframe" placeholder="Search selector..." spellcheck="false" />
              <button id="aceSearchPrev" class="ace-btn" title="Find Previous">&lt;</button>
              <button id="aceSearchNext" class="ace-btn" title="Find Next">&gt;</button>
              <button class="ace-btn" title="Find All">All</button>
            </div>
            <div class="ace-search-row">
              <button class="ace-btn" title="Toggle Replace">+</button>
              <span id="aceSearchCounter" class="ace-counter">0 of 0</span>
              <button class="ace-btn" title="RegExp Search">.*</button>
              <button class="ace-btn" title="Case Sensitive Search">Aa</button>
              <button class="ace-btn" title="Whole Word Search">\\b</button>
              <button class="ace-btn" title="Search In Selection">S</button>
            </div>
          </div>
          <button id="aceSearchClose" class="ace-btn ace-btn-close" title="Minimize / Expand" style="margin-left: 4px;">&times;</button>
        </div>
      `;
   
      document.body.appendChild(searchBox);
   
      // 4. State Management
      let matches = [];
      let currentIndex = -1;
   
      const input = document.getElementById('aceSearchInput');
      const prevBtn = document.getElementById('aceSearchPrev');
      const nextBtn = document.getElementById('aceSearchNext');
      const counter = document.getElementById('aceSearchCounter');
      const closeBtn = document.getElementById('aceSearchClose');
   
      // 5. Query & Scroll Handler
      function highlightCurrent() {
        if (currentIndex >= 0 && currentIndex < matches.length) {
          matches[currentIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
   
function runSearch() {
        const query = input.value.trim();
        if (!query) {
          matches = [];
          currentIndex = -1;
          counter.textContent = '0 of 0';
          return;
        }
   
        try {
          const selectors = query
            .split('||')
            .map(s => s.trim())
            .filter(Boolean);

          const combined = selectors.flatMap(sel => Array.from(document.querySelectorAll(sel)));
          matches = [...new Set(combined)];

          if (matches.length > 0) {
            currentIndex = 0;
            counter.textContent = `1 of ${matches.length}`;
            highlightCurrent();
          } else {
            currentIndex = -1;
            counter.textContent = '0 of 0';
          }
        } catch (e) {
          matches = [];
          currentIndex = -1;
          counter.textContent = '0 of 0';
        }
      }
   
      // 6. Navigation Logic
      prevBtn.addEventListener('click', () => {
        if (matches.length === 0) return;
        currentIndex = (currentIndex - 1 + matches.length) % matches.length;
        counter.textContent = `${currentIndex + 1} of ${matches.length}`;
        highlightCurrent();
      });
   
      nextBtn.addEventListener('click', () => {
        if (matches.length === 0) return;
        currentIndex = (currentIndex + 1) % matches.length;
        counter.textContent = `${currentIndex + 1} of ${matches.length}`;
        highlightCurrent();
        if (event.isTrusted && matches && matches[currentIndex]) matches[currentIndex].focus();
      });
   
      // Re-run search whenever typing in input
      input.addEventListener('input', runSearch);
   
      // Enter / Shift+Enter key navigation
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          if (e.shiftKey) {
            prevBtn.click();
          } else if (e.ctrlKey && matches && matches[currentIndex]) {
              matches[currentIndex].focus();
          } else {
            nextBtn.click();
          }
        } else if (e.key === 'Escape') {
          closeBtn.click();
        }
      });
   
      // Minimize / Expand Toggle
      closeBtn.addEventListener('click', () => {
        searchBox.classList.toggle('minimized');
      });
   
      // Initial Run
      runSearch();
    })();
} else if (url.startsWith("https://ps.pcti.tec.nj.us/guardian/home.html")) {
const fail_lunch_links = [
    'scores.html?frn=0042115146&fg=R1&schoolid=50',
    'scores.html?frn=0042115146&fg=R2&schoolid=50',
];
for (let i = 0; i < fail_lunch_links.length; i++) {
    let fail_lunch_link = document.querySelector(`a[href="${fail_lunch_links[i]}"]`);
    if (fail_lunch_link) {
        fail_lunch_link.innerHTML = '<b>F<br>60</b>';
    }
}
// ela_links = [
//   "scores.html?frn=0318578127&fg=R1&schoolid=50",
//   "scores.html?frn=0042071084&begdate=12/04/2025&enddate=03/17/2026&fg=R2&schoolid=50",
//   "scores.html?frn=0042071084&begdate=03/18/2026&enddate=06/21/2026&fg=R3&schoolid=50",
// ];
// for (let i = 0; i < ela_links.length; i++) {
//     let ela_link = document.querySelector(`a[href="${ela_links[i]}"]`);
//     if (ela_link) {
//         ela_link.innerHTML = '<b>F<br>60</b>';
//     }
// }

// Find all <td> elements aligned left
const tdElements = document.querySelectorAll('td[align="left"]');

tdElements.forEach(td => {
  // Look for a text node that contains "LUNCH 6B"
  for (let node of td.childNodes) {
    if (node.nodeType === Node.TEXT_NODE && node.textContent.includes("LUNCH 6B")) {
      node.textContent = node.textContent.replace("AP LUNCH", "LUNCH").replace("LUNCH", "AP LUNCH");
      break;
    }
  }
});

// Make everything else S in Powerschool
const s_grade_links = [
    'scores.html?frn=0319131278&fg=R1&schoolid=300', // English Teacher
    'scores.html?frn=0042166894',
    // 'scores.html?frn=0042166894',
    'scores.html?frn=0042166894&begdate=12/04/2026&enddate=03/16/2027&fg=R2&schoolid=300',
    // 'scores.html?frn=0042166894&begdate=03/17/2027&enddate=06/20/2027&fg=R3&schoolid=300',
];
for (let i = 0; i < s_grade_links.length; i++) {
    let s_grade_link = document.querySelector(`a[href="${s_grade_links[i]}"]`);
    if (s_grade_link) {
        // s_grade_link.innerHTML = '<b>S<br>200</b>';
        s_grade_link.innerHTML = '<b>A+<br>100</b>';
    }
}


// Find the table cell containing the GPA label
const gpaCells = document.querySelectorAll('table td');
for (let cell of gpaCells) {
  if (cell.textContent.trim().startsWith('Current Cum PCTI Weighted')) {
      const newGPA = "5.2"
    if (!cell.textContent.includes(newGPA)) {cell.textContent += '5.2'};
    break;
  }
// Double Canvas Grade (2/4)
}} else if (fakeGrades && /^https:\/\/pcti\.instructure\.com\/courses\/\d+\/assignments(?:\/\d+)?(?:\/submissions\/\d+)?\/?(?:\?.*)?$/.test(url)) {
setInterval(() => {
    // Find all grade elements that match the pattern
    const el = document.querySelector('.module > div')
    if (el) {
    const match = el.innerHTML.match(/Grade:\s*(\d+)\s*<span[^>]*>\((\d+)\s*pts possible\)<\/span>/);
  if (match) {
    const actualGrade = match[2];
    el.innerHTML = `Grade: ${fakeGradeNum/100*actualGrade} <span style="font-size: 0.8em;">(${actualGrade} pts possible)</span>`;
  }}

document.querySelectorAll('.points-value, .css-7cbhck-text, .css-r9cwls-screenReaderContent').forEach(span => {
  let match = span.textContent.trim().match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+)\s*Points$/);
  if (match) {
    const maxPoints = match[2];
    span.innerHTML = `<strong>${fakeGradeNum/100*maxPoints}/${maxPoints} Points</strong>`;
  }
  match = span.textContent.trim().match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+)$/);
  if (match) {
    const maxPoints = match[2];
    span.textContent = `${fakeGradeNum/100*maxPoints}/${maxPoints}`;
  }
});

document.querySelectorAll('span.entered_grade, span.grade').forEach(span => {
  const td = span.closest('td');
  if (!td) return;

  // Extract denominator from the text after the span
  const match = td.textContent.match(/\/\s*(\d+(?:\.\d+)?)/);
  if (!match) return;

  const denominator = parseFloat(match[1]);
  const doubled = (fakeGradeNum/100 * denominator).toFixed(2).replace(/\.00$/, '');

  span.textContent = doubled;
});

document.querySelectorAll('span.score-display').forEach(span => {
  const text = span.textContent.trim();
  const match = text.match(/([^\/]+)\/\s*(\d+(?:\.\d+)?)\s*pts/i);

  if (match) {
    const numerator = match[1].trim();
    const denominator = parseFloat(match[2]);

    if (numerator === '-') return; // skip if no submission

    const doubled = (fakeGradeNum/100 * denominator).toFixed(2).replace(/\.00$/, '');

    const bold = span.querySelector('b');
    if (bold) {
      bold.textContent = doubled;
    } else {
      span.textContent = `${doubled}/${denominator} pts`;
    }
  }
});
}, 1);
// Double Canvas Grade (3/4)
} else if (!url.endsWith("?grading_period_id=0")) {
const match = url.match(/^https:\/\/pcti\.instructure\.com\/courses\/(\d+)\/grades(?:\?.*)?$/);
if (match) {
  const courseId = match[1];
  window.location.href = `https://pcti.instructure.com/courses/${courseId}/grades?grading_period_id=0`;
}
    } else if (fakeGrades && /^https:\/\/pcti\.instructure\.com\/courses\/\d+\/grades(?:\?.*)?$/.test(url)) {
    document.querySelectorAll('span.grade').forEach(span => {
    const match = span.textContent.trim().match(/^\d{1,3}(?:\.\d{1,2})?%$/);
    if (match) {
      span.textContent = `${fakeGradeNum}%`;
    }
    });
document.querySelectorAll('span.tooltip').forEach(tooltip => {
  let spanToChange = tooltip
  tooltip.querySelectorAll('span').forEach(span => {
    if (span.className == "grade") {
      spanToChange = span
    } else if (!span.className) {
      spanToChange.textContent = fakeGradeNum / 100 * span.textContent.slice(2, span.textContent.length + 1)
    }
  })
});

document.querySelectorAll('span.possible.points_possible').forEach(span => {
  const text = span.textContent.trim();

  // Regex: allow commas in numbers
  const match = text.match(/^([\d,]+(?:\.\d+)?)\s*\/\s*([\d,]+(?:\.\d+)?)$/);

  if (match) {
    // Remove commas before parsing
    const denominator = parseFloat(match[2].replace(/,/g, ""));
    const doubled = (fakeGradeNum/100 * denominator).toFixed(2);

    span.textContent = `${doubled} / ${match[2]}`;
  }
});
// Double Canvas Grade (4/4)
} else if (fakeGrades && url.match(/^https:\/\/pcti\.instructure\.com\/grades(?:\?.*)?$/)) {
setInterval(() => {
  document.querySelectorAll('td.percent').forEach(link => {
    link.textContent = `${fakeGradeNum}%`;
  });
}, 1);
} else if (url.includes("quizlet.com") && url.includes("/live")) {
  // Remove old box if re-running the script
  document.getElementById("quizletLiveControlBox")?.remove();

  let activeInterval = null;

  // Build bottom-center control box
  const box = document.createElement("div");
  box.id = "quizletLiveControlBox";
  Object.assign(box.style, {
    position: "fixed",
    bottom: "14px",
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: "#1e1e1e",
    border: "1.5px solid #4a8bf5",
    borderRadius: "8px",
    padding: "20px 12px 10px 12px",
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    gap: "6px",
    width: "260px",
    boxShadow: "0 6px 20px rgba(0, 0, 0, 0.65)",
    fontFamily: "Menlo, Monaco, Consolas, monospace",
    fontSize: "12px",
    color: "#ffffff",
    zIndex: "2147483646"
  });

  // Top-right close button (X)
  const closeBtn = document.createElement("span");
  closeBtn.textContent = "X";
  closeBtn.title = "Close";
  Object.assign(closeBtn.style, {
    position: "absolute",
    top: "4px",
    right: "8px",
    cursor: "pointer",
    color: "#aaaaaa",
    fontWeight: "bold",
    fontSize: "12px",
    userSelect: "none"
  });
  closeBtn.addEventListener("mouseenter", () => (closeBtn.style.color = "#ff5555"));
  closeBtn.addEventListener("mouseleave", () => (closeBtn.style.color = "#aaaaaa"));
  closeBtn.addEventListener("click", () => {
    // if (activeInterval) clearInterval(activeInterval); // End loop
    box.remove();
  });

  // URL Input
  const linkInput = document.createElement("input");
  linkInput.type = "text";
  linkInput.value = "https://quizlet.com/1237185505";
  linkInput.placeholder = "Paste Quizlet set URL...";
  Object.assign(linkInput.style, {
    backgroundColor: "#2d2d2d",
    border: "1px solid #444",
    borderRadius: "4px",
    color: "#ffffff",
    padding: "5px 8px",
    fontFamily: "inherit",
    fontSize: "11px",
    outline: "none",
    width: "100%",
    boxSizing: "border-box"
  });

  // Prevent typing in the input from triggering Quizlet Live answer hotkeys
  linkInput.addEventListener("keydown", (e) => e.stopPropagation());

  // Begin / Restart button
  const startBtn = document.createElement("button");
  startBtn.textContent = "Begin";
  Object.assign(startBtn.style, {
    backgroundColor: "#4a8bf5",
    color: "#ffffff",
    border: "none",
    borderRadius: "4px",
    padding: "6px 10px",
    fontFamily: "inherit",
    fontSize: "12px",
    fontWeight: "bold",
    cursor: "pointer"
  });

  box.appendChild(closeBtn);
  box.appendChild(linkInput);
  box.appendChild(startBtn);
  document.body.appendChild(box);

  async function getTermDictFromUrl(setUrl) {
    const response = await fetch(setUrl);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const html = await response.text();
    const doc = new DOMParser().parseFromString(html, "text/html");

    const nextDataEl =
      doc.getElementById("__NEXT_DATA__") ||
      [...doc.querySelectorAll("script")].pop();

    const nextData = JSON.parse(nextDataEl.textContent);
    const rawRedux = nextData.props.pageProps.dehydratedReduxStateKey;
    const reduxState = typeof rawRedux === "string" ? JSON.parse(rawRedux) : rawRedux;
    const cardPairs = reduxState.studyModesCommon.studiableData.studiableItems;

    const termDict = {};
    const reverseDict = {};

    cardPairs.forEach((item) => {
      const getText = (query) => {
        const side = item.cardSides.find((s) => s.label === query);
        return side?.media?.find((m) => m.plainText)?.plainText.trim();
      };

      const wordText = getText("word");
      const defText = getText("definition");

      if (wordText && defText) {
        termDict[wordText] = defText;
        reverseDict[defText] = wordText;
      }
    });

    return { termDict, reverseDict };
  }

  startBtn.addEventListener("click", async () => {
    const targetUrl = linkInput.value.trim();
    if (!targetUrl) return;

    // Stop any existing matcher loop before restarting
    if (activeInterval) {
      clearInterval(activeInterval);
      activeInterval = null;
    }

    startBtn.textContent = "Loading...";
    startBtn.style.backgroundColor = "#4a8bf5";

    try {
      const { termDict, reverseDict } = await getTermDictFromUrl(targetUrl);
      const count = Object.keys(termDict).length;

      if (count === 0) throw new Error("No cards found");

      startBtn.textContent = `Running (${count} terms) - Restart`;
      startBtn.style.backgroundColor = "#2e8b57";

      let lastQuestion = "";

      activeInterval = setInterval(() => {
        const questionEl = document.querySelector("div.tb1u6te");
        const answers = [...document.querySelectorAll("div.am7y8xg div")]
          .filter((_, index) => index % 2 === 0);

        if (!questionEl || answers.length === 0) {
          lastQuestion = "";
          return;
        }

        const qText = questionEl.textContent.trim();
        if (!qText || qText === lastQuestion) return;

        const expectedAnswer = termDict[qText] || reverseDict[qText];
        if (!expectedAnswer) return;

        const matchingBox = answers.find(
          (el) => el.textContent.trim() === expectedAnswer
        );

        if (matchingBox) {
          matchingBox.click();
          lastQuestion = qText;
        }
      }, 200);
    } catch (err) {
      startBtn.textContent = "Invalid Link - Retry";
      startBtn.style.backgroundColor = "#c0392b";
    }
  });
} else if (true || /^https:\/\/quizlet\.com\/\d+\/match\/?(?:\?.*)?$/.test(url)) {
    alert(2)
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
// URL LOGIC ^^^
} catch (error) {
    setTimeout(() => {
        main();
    }, 10);
}
}
main();

const wrapper = document.getElementById('bannerWrapper');
if (wrapper) {
    const bannerText = document.getElementById('bannerText');
} else {
    // Create the wrapper div
    const wrapper = document.createElement("div");
    wrapper.id = "bannerWrapper";

    // Create the inner text div
    const bannerText = document.createElement("div");
    bannerText.id = "bannerText";
   
    // Append the inner div to the wrapper
    wrapper.appendChild(bannerText);
   
    // Finally, append the wrapper to the body
    document.body.insertBefore(wrapper, document.body.firstChild);
}

const style = document.createElement("style");
const timeout = 1000;
style.textContent = `
    body {
      margin: 0;
      padding: 0;
    }

    #bannerWrapper {
      position: fixed;
      top: 0 !important;
      left: 0 !important;
      width: 100%;
      overflow: hidden;
      z-index: 2147483646;
      padding: 10px 0;
      user-select: none;
      -webkit-user-select: none;
      -moz-user-select: none;
      -ms-user-select: none;
      pointer-events: none;
    }

    #bannerText {
      position: relative;
      display: inline-block;
      white-space: nowrap;
      font-size: 24px;
      font-family: sans-serif;
      will-change: transform;
      text-align: center;
    }
   
    .bannerSpan {
        transition: color 1000ms linear !important;
    }


  .floating-bit {
    position: fixed;
    font-family: monospace;
    font-size: 20px;
    color: limegreen;
    padding: 2px;
    border-radius: 2px;
    pointer-events: none;
    z-index: 2147483646;
    opacity: 1;
    transition: opacity ${timeout}ms ease-out, transform ${timeout}ms ease-out !important;
      user-select: none;
      -webkit-user-select: none;
      -moz-user-select: none;
      -ms-user-select: none;
      pointer-events: none;
  }


/* Container centered at cursor */
.burst-container {
  position: absolute;
  transform: translate(-50%, -50%);
  transform-origin: center center;
  animation: rotateBurst 0.8s linear forwards;
  pointer-events: none;
  z-index: 2147483646;
}

@keyframes rotateBurst {
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

/* Orbiting circles */
.burst-circle {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 10px;
  height: 10px;
background: yellow;
  border-radius: 50%;
  transform: translate(-50%, -50%) rotate(var(--angle)) translate(0);
  animation: flyOut 0.8s ease-out forwards;
}

@keyframes flyOut {
  to {
    transform: translate(-50%, -50%) rotate(var(--angle)) translate(var(--radius));
    opacity: 0;
    scale: 1.2;
  }
}

${false ? `body {
  margin: 0;
  height: 100vh;
  background: #111;
  overflow: hidden;
  cursor: crosshair;
}` : ""}
.particle {
  position: absolute;
  width: 6px;
  height: 6px;
  background: orange;
  border-radius: 50%;
  pointer-events: none;
  animation: explode 2s ease-out forwards;
  z-index: 2147483646 !important;
}
@keyframes explode {
  from { transform: translate(0,0) scale(1); opacity: 1; }
  to   { transform: translate(var(--dx), var(--dy)) scale(0.2); opacity: 0; }
}
`;

setTimeout(() => {
  document.head.appendChild(style);
  const styleElement = document.getElementById('customStyles');
  if (styleElement) {
      styleElement.parentNode.removeChild(styleElement);
  }
  // Your phrase
  if (url.startsWith("https://web.kamihq.com/web/viewer.html")) {
      bannerPhrase = "USE SCREEN READER IF BORED!!! ";
  } else if (url.startsWith("https://pcti.instructure.com")) {
      bannerPhrase = "Regardless of if you got an F to an A+, I still give you an S for effort. ❤️ ";
  } else if (url.startsWith("https://ps.pcti.tec.nj.us")) {
      bannerPhrase = "200% real (source: trust me bro) ";
  } else {
      bannerPhrase = "JUSTIN CHUA IS THE BASED GOAT!!! ";
  }
  bannerPhrase = bannerPhrase.replace(/ /g, "&nbsp;");
  const repeatCount = Math.ceil(window.innerWidth / bannerPhrase.length / parseFloat(window.getComputedStyle(bannerText).fontSize)) + 3;

  // Only duplicate it twice so it can loop seamlessly
  bannerText.innerHTML = bannerPhrase.repeat(2*repeatCount);

  // Wrap each character in a span for proximity transparency
  const chars = bannerText.textContent;
  bannerText.textContent = "";
  [...chars].forEach(char => {
    const span = document.createElement("span");
    span.textContent = char;
  span.className = "bannerSpan";
    // span.style.display = "inline-block"; // Might be necessary idk
    bannerText.appendChild(span);
  });

// Choose how colors are cycled (Span Colors vs Chroma)
const transitionTime = 1100;
if (false) {
    // Find the first valid <span>
    function getValidSpan(iterations=1) {
      const spans = document.querySelectorAll("span");
      let i = 1;
   
      for (const span of spans) {
        const hasText = span.textContent.trim().length > 0;
        const invalidId = span.id === "page-manipulator-event-target";
        const invalidClass = span.className === "bannerSpan";
   
        if (hasText && !invalidId && !invalidClass) {
          if (i == iterations) {
            return span; // stop at the first valid one
          } else {
              i++;
          }
        }
      }
   
      return null; // none found
    }
   
    // Apply the color of the first valid span to all spans with class="bannerSpan"
    function applyColorToBannerSpans(colorIter=1) {
      const validSpan = getValidSpan(colorIter);
      colorIter++;
      if (!validSpan) {
          colorIter = 1;
          applyColorToBannerSpans();
          return;
      }
   
      const spanColor = window.getComputedStyle(validSpan).color;
      const spans = bannerText.querySelectorAll("span");
      bannerText.querySelectorAll("span").forEach(span => {
          span.style.color = spanColor;
      });
     
      setTimeout(() => {applyColorToBannerSpans(colorIter);}, transitionTime);
    }
   
    // Run once
    applyColorToBannerSpans();
} else if (Math.floor(Math.random() * 2) == 1) {
    let hue = 0; // start at red

    function cycleColors() {
      // OPTIONAL TODO: (likely nobody will notice but) Fix nextColor when scrollOffset resets
      // Apply to all banner spans
      bannerText.querySelectorAll("span").forEach((span, i) => {
        // Convert hue to an HSL color (rainbow spectrum)
        let hueValue = hue + i;
        const nextColor = `hsl(${(hueValue) % 360}, 100%, 50%)`;
        span.style.color = nextColor;
      });
   
      // Increment hue (wrap around at 360)
      hue = (hue + 3*transitionTime) % 360;
   
      // Run Again
      setTimeout(cycleColors, transitionTime);
    }
   
    // Start chroma effect
    cycleColors();
} else {
    // List of RGB values to cycle through
    // const colors = [
    //   "rgb(255, 0, 0)",    // red
    //   "rgb(0, 255, 0)",    // green
    //   "rgb(0, 0, 255)",    // blue
    //   "rgb(255, 255, 0)",  // yellow
    //   "rgb(255, 0, 255)",  // magenta
    //   "rgb(0, 255, 255)"   // cyan
    // ];
    const colors = [
      "rgb(255, 0, 0)",       // Red
      "rgb(255, 127, 0)",     // Orange
      "rgb(255, 255, 0)",     // Yellow
      "rgb(0, 255, 0)",       // Green
      "rgb(0, 0, 255)",       // Blue
      "rgb(75, 0, 130)",      // Indigo
      "rgb(148, 0, 211)"      // Violet
    ];


    let index = 0;

    function cycleColors() {
      // Pick next color
      const nextColor = colors[index % colors.length];
   
      // Apply to all banner spans
      bannerText.querySelectorAll("span").forEach(span => {
        span.style.color = nextColor;
      });
   
      // Advance index
      index++;
   
      // Schedule next change
      setTimeout(cycleColors, transitionTime); // matches transition duration
    }
   
    // Start chroma effect
    cycleColors();
}

  // Scrolling logic
  let scrollAmount = 1; // pixels per frame
  let scrollOffset = 0;

  function scrollBanner() {
      scrollOffset -= scrollAmount;
      requestAnimationFrame(() => {
          bannerText.style.transform = `translateX(${scrollOffset}px)`;
          updateOpacity();
      });
      // When the first phrase has fully scrolled out, reset
      if (Math.abs(scrollOffset) >= bannerText.offsetWidth / repeatCount) {
        scrollOffset = 0;
      }
   
      requestAnimationFrame(scrollBanner);
  }
  scrollBanner();
}, 1000);

// Proximity transparency logic
let clientX = Infinity;
let clientY = Infinity;
let oldClientX = Infinity;
let oldClientY = Infinity;

// const trailPhrase = ("made yo gullible ahh look [dab] ").replace(/ /g, "      ").replace("[dab]", "ヽ( •_)ᕗ").split(" ");
// const trailPhrase = ["JUSTIN CHUA IS THE BASED GOAT!!!"];
// const trailPhrase = ["JUSTIN", "", "", "", "", "", "", "CHUA", "", "", "", "", "", "", "IS", "", "", "", "", "", "", "THE", "", "", "", "", "", "", "BASED", "", "", "", "", "", "", "GOAT", "", "", "", "", "", "", ""]
const trailPhrase = [["0", "1"], ["★", "✦", "✧", "✩", "✪"]][Math.floor(Math.random() * 2)];
let phrase_iter = 0;
  trailContainer = document.createElement("div");
  trailContainer.id = "cursor-trail-container";
  document.body.appendChild(trailContainer);

document.addEventListener("mousemove", e => {
  clientX = e.clientX;
  clientY = e.clientY;

  // Cursor trail
  const bit = document.createElement("span");
  bit.textContent = trailPhrase[phrase_iter];
  phrase_iter = phrase_iter === trailPhrase.length - 1 ? 0 : phrase_iter + 1;
  bit.className = "floating-bit";
  const values = window.getComputedStyle(document.body).transform.match(/matrix\(([^)]+)\)/);
  if (values) {
      const parts = values[1].split(',').map(v => parseFloat(v.trim()));
      bit.style.left = `${window.scrollX-parts[4]+clientX-5}px`;
      bit.style.top =  `${window.scrollY-parts[5]+clientY-10}px`;
  } else {
      bit.style.left = `${clientX-5}px`;
      bit.style.top =  `${clientY-10}px`;
  }
  trailContainer.appendChild(bit);

//   // Force layout so the browser registers the initial state
//   getComputedStyle(bit).opacity;

  // Calculate movement vector
  const dx = clientX - oldClientX;
  const dy = clientY - oldClientY;

  requestAnimationFrame(() => {
    bit.style.opacity = 0; // fade out
    // Move in the direction of mouse movement, scaled for effect
    bit.style.transform = `translate(${dx * 2}px, ${dy * 2}px)`;
  });

  setTimeout(() => bit.remove(), timeout);

  // Update old coordinates for next frame
  oldClientX = clientX;
  oldClientY = clientY;
});

function updateOpacity() {
    bannerText.querySelectorAll("span").forEach(span => {
      const rect = span.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      let distance = Math.sqrt((clientX - centerX) ** 2 + (clientY - centerY) ** 2) ** 3;
      const radius = 100000000; // pixels

      if (distance < radius) {
        span.style.opacity = distance / radius; // 0 at center, 1 at edge
      } else {
        span.style.opacity = 1
      }
    });
}

// Check if a charset meta tag already exists
let metaCharset = document.querySelector('meta[charset]');
if (!metaCharset) {
  // Create the meta tag
  metaCharset = document.createElement('meta');
  metaCharset.setAttribute('charset', 'UTF-8');

  // Insert it at the beginning of <head>
  document.head.insertBefore(metaCharset, document.head.firstChild);
}

document.addEventListener("click", e => {
    // Make a yellow circle explosion blast every click
    if (true) { // Circles
  const multiples = [2, 3, 4, 12];
  const numCircles = multiples[Math.floor(Math.random() * multiples.length)];
  const radius = 200; // 60; // final distance from center

  // Create a container anchored at the cursor
  const container = document.createElement("div");
  container.className = "burst-container";
  container.style.left = e.pageX + "px";
  container.style.top = e.pageY + "px";
  document.body.appendChild(container);

  // Create evenly spaced circles
  for (let i = 0; i < numCircles; i++) {
    const c = document.createElement("div");
    c.className = "burst-circle";
    const angle = (360 / numCircles) * i;
    c.style.setProperty("--angle", angle + "deg");
    c.style.setProperty("--radius", radius + "px");
    container.appendChild(c);
    c.addEventListener("animationend", () => c.remove());
  }

  container.addEventListener("animationend", () => container.remove());
    }
   
    if (false) { // Explosion
  const numParticles = 12;
  for (let i = 0; i < numParticles; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    // random direction
    const angle = (Math.PI * 2 * i) / numParticles;
    const distance = 40 + Math.random() * 20;
    const dx = Math.cos(angle) * distance + "px";
    const dy = Math.sin(angle) * distance + "px";
    p.style.setProperty("--dx", dx);
    p.style.setProperty("--dy", dy);
    p.style.left = e.pageX + "px";
    p.style.top = e.pageY + "px";
    document.body.appendChild(p);
    p.addEventListener("animationend", () => p.remove());
  }
    }
});

let ctrlHeld = false
let altHeld = false
let soundboardActive = false;
let permaMemeTimeout;
let memeIter;
let memeIterMod = 0;
const currentMeme = [];
const audios = [];
const tempAudios = [];
const videos = [];
const memes = [];
const memesQue = [];
const displaySoundboard = false;

// SOUND EFFECTS VVVVV
const vineBoom = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/vine-boom-hq-longer.mp3');
const airHorn = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/single-air-horn.mp3');
const bruh = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/bruh-sound-effect_WstdzdM.mp3');
const clapping = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/crowd-cheering-applause.mp3');
const ermActually = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/errrm-actually.mp3');
const fah = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/fah-perfect-sync.mp3');
const getOut = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/tuco-get-out.mp3');
const ohHellNo = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/oh-my-god-bro-oh-hell-nah-man.mp3');
const thisIsFine = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/fine.mp3');
const laughingCat = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/cat-laugh-meme-1.mp3');
const myCalculations = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/according-to-my-calculations.mp3');
const ohMy = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/oh-my-god-meme.mp3');
const plsSpeed = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/please-speed-i-need-this.mp3');
const tungTungSahur = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/tung-tung-sahur.mp3');
const wTH = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/what-the-hell-meme-sfx.mp3');
const sixSeven = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/eyyyyyyy-six-seven.mp3');
const yippie = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/yippie_2IJl9cR.mp3');
const yayChildren = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/children-yaysound-effect.mp3');
const lieDetector = new Audio('https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/lie-detector-meme-bassboosted.mp3');
// SOUND EFFECTS ^^^^^

// To include an unblocked meme, upload to GitHub, and copy image address
const memePopupTime = .5;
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
        "https://i.kym-cdn.com/entries/icons/original/000/041/895/AALIYAH_WROTE_JAY_AN_APOLOGY_LETTER%F0%9F%93%83__MARK_WANT_DESIREE_AND_HANNAH!%F0%9F%98%B1_4-32_screenshot_(1).jpg",
    ]],
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL9iW7HOvUEtnZK1_qMCs_1DLQMPV_2P2SobqidTnba0DPz-Dkgd0GRae1:https://ih1.redbubble.net/image.6158207806.4560/bg,f8f8f8-flat,750x,075,f-pad,750x1000,f8f8f8.webp&s=10",
    "https://media.tenor.com/nW6YblNGXocAAAAe/an-iq-too-low.png",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH-M4gNMdonPBuCaQMIVW-wrmej88ReXrOixswJ_0_8EFzya8KvkyrA_xO:https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/img_1276_0.png&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV1ewI-SiTmYlFNuheoVAgB6C94ub2zEAbNmAYMOOGBpCvOjgZZOUrXIU:https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/1000012853.png&s=10",
    ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkXEEKvdNUKHs7yD1UZKwNRvzcnD6NPWbeonkCgyPMFA&s", laughingCat],
    ["https://i.makeagif.com/media/9-10-2025/Amta8Q.gif", sixSeven],
    ["https://media.tenor.com/bkl4kbX9g8EAAAAM/speedddd.gif", plsSpeed],
    ["https://preview.redd.it/why-is-she-doing-the-speed-face-v0-86rtkepnukuf1.jpg?width=577&format=pjpg&auto=webp&s=e544d633b907bdcf66c2e663beaf0848c81baf21", plsSpeed],
    "https://cdn-v2.meme.com/memes/son-f09f98adf09f98adf09f98adf09f98adf09f98ad-son-meme/son-f09f98adf09f98adf09f98adf09f98adf09f98ad-son-meme-son-invincible-cartoon-remix.webp",
    ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBSWYR-VQcx1KhAoOh4T5U74hmNauGSVgmmgBnHeECk7U3Z3NbRRrnmBoP:https://i.scdn.co/image/ab67616d00001e02eaf1fcbc9f49682325efe9db&s=10", tungTungSahur],
    ["https://media.tenor.com/9IgA6IjB46YAAAAj/yippee.gif", yippie],
    ["https://us-tuna-sounds-images.voicemod.net/1bca7cd6-638f-465f-8c55-2afba0693e6c-1762215505474.png", lieDetector],
    ["https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExM29wZzFweXc1czBleHR2a2Nsbmg0a2x1dDNlcjljcDdxM2QxdzR4NSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/8OYnFrez06yQt9zJFW/giphy.gif", myCalculations],
    ["https://media.tenor.com/N8mABRAlDpsAAAAe/get-out-sign-the-doors-right-there-pal.png", getOut],
    ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg12stH_jV6JrXDiJfErZaAyeDT5_UmPqt9cf5YWn3zhYyWOv8sptJjj6p:https://static01.nyt.com/images/2016/08/05/us/05onfire1_xp/05onfire1_xp-articleLarge-v2.jpg%3Fquality%3D75%26auto%3Davif%26disable%3Dupscale&s=10", thisIsFine],

    // Personal
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/a370f62da3a0749703db518aa0d72f12ff619f06/salih%20slimed.PNG", ohMy],
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/gothamchess.png", fah],
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/ham%20(TKAM).png", yayChildren],
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/jaineil%20is%20tung%20tung%20sahir%20(ded%20meme).png",tungTungSahur],
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/yaseen%20ayo%20what.png", ohHellNo],
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/yaseen%20please.png", ohHellNo],
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/alexander%20studying%20ground%20rules.png", wTH],
    ["https://github.com/justinc1539/My-Projects/blob/main/testImgs/alex%20WHAT.png?raw=true", wTH],
    ["https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/he%20def%20cares.gif", ohHellNo],
];
let command = ""
let bgImgSrcIter = 1;
const dictionaryHistory = [null, ""];
// bgImgSrcIter = 1+4; // <-- set Starting image here (e.g. hypnotize)

// Listen for tab switching
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Reset key states when tab is hidden
    ctrlHeld = false;
    altHeld = false;
    console.log("Tab switched out: ctrlHeld and altHeld reset to false");
  }
});

function blockEvents(e) {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'q' && ctrlHeld) {
        const selectedText = window.getSelection().toString().trim();
        if (selectedText) {
            event.preventDefault();
            openDictionaryPopup(selectedText, dictionaryHistory);
        } else {
          dictionaryHistory[0].remove();
          dictionaryHistory[1] = "";
        }
    }
    // Check if the pressed key is 'p' (case-sensitive by default)
    if (event.key === '\\' && ctrlHeld && altHeld) {
        blockEvents(event);
        const lastCommand = command;
        command = prompt("Enter your command here:", command);
        let output = "SyntaxError"
        try {
            const meta = document.createElement('meta');
            meta.httpEquiv = "Content-Security-Policy";
            meta.content = "script-src 'self' 'unsafe-eval';";
            document.head.appendChild(meta);
            output = eval(command);
        } catch (error) {
            output = error;
        } finally {
            alert(`You asked:\n${command}\nOutput:\n${output}`);
            ctrlHeld = false;
            altHeld = false;
        }
        if (!command) command = lastCommand;
    } else if (event.key === 'h' && ctrlHeld && altHeld) {
        blockEvents(event);
        bgImgSrcIter++;
        if (bgImgSrcIter >= bgImgSrcs.length) {
            bgImg.style.display = "none";
            bgImgSrcIter = -1;
        } else {
            bgImg.style.display = "";
            bgImg.src = bgImgSrcs[bgImgSrcIter];
            bgImg.style.zIndex = bgImgSrcIter === 2 ? `${2147483647}` : "";
            bgImg.style.zIndex = `${2147483647}`;
        }
    } else if (event.key === 'ArrowDown' && ctrlHeld && altHeld) {
        blockEvents(event);
        bgImg.style.opacity = Math.max(0, parseFloat(bgImg.style.opacity) - .05);
        bgImg.style.pointerEvents = "none";
    } else if (event.key === 'ArrowUp' && ctrlHeld && altHeld) {
        blockEvents(event);
        bgImg.style.opacity = Math.min(1, parseFloat(bgImg.style.opacity) + .05);
        bgImg.style.pointerEvents = bgImg.style.opacity == 1 ? "" : "none";
    } else if (event.key === "Control") {
        ctrlHeld = true;
    } else if (event.key === "Alt") {
        altHeld = true;
    }
    if (url.startsWith("https://web.kamihq.com/web/viewer.html")) {
        if (event.key === "." && ctrlHeld) {
            blockEvents(event);
            document.querySelector("button[value=super]").click();
        } else if (event.key === "," && ctrlHeld) {
            blockEvents(event);
            document.querySelector("button[value=sub]").click();
        } else if (event.key === "b" && ctrlHeld) {
            blockEvents(event);
            document.querySelector("button[title=bold]").click();
        } else if (event.key === "i" && ctrlHeld) {
            blockEvents(event);
            document.querySelector("button[title=italic]").click();
        } else if (event.key === "u" && ctrlHeld) {
            blockEvents(event);
            document.querySelector("button[title=underline]").click();
        } else if (event.key === "%" && altHeld) {
            blockEvents(event);
            document.querySelector("button[title='strike through']").click();
        } else if (event.key === "f" && altHeld) {
            blockEvents(event);
            document.querySelector("button[title='formula']").click();
        } else if (event.key === "c" && altHeld) {
            blockEvents(event);
           
            // 1. Target the picker label using a static class/title
            const colorPickerLabel = document.querySelector(".ql-color .ql-picker-label")
                                  || document.querySelector("span[title='text color'] .ql-picker-label");
           
            if (colorPickerLabel) {
                // 2. Dispatch mousedown (which Quill listens for to open dropdowns)
                colorPickerLabel.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
                colorPickerLabel.click();
            }
        }
    }
    if (false && ctrlHeld && event.key === "S") {
        soundboardActive = !soundboardActive;
        if (soundboardActive) {
            if (displaySoundboard) alert(`V - Vine Boom
A - Airhorn
B - Bruh
C - Clapping
E - Erm Actually (Loud Kid)
F - Fah
// MEME TODO: ADD RIZZ SOUND EFFECT
// MEME TODO: ADD STOP THE CAP
// MEME TODO: ADD YAWN AUGHHHHHH
// MEME TODO: ADD YOU'RE A FAKE AND A FRAUD
G - Get Out
H - Oh Hell No
I - This Is Fine
L - Laughing Cat
M - According to my calculations
O - Oohhhhh my
P - Please Speed
S - Stop the Cap/Oh Brother This Guy Stinks
T - Tung Tung Sahur
W - What the helllll
X - Six Seven
Y - Yay/Yippie`);
        } else {
            blockEvents(event);
            audios.forEach(audioObject => {
                audioObject.pause();
            });
            audios.length = 0;
            tempAudios.forEach(audioObject => {
                audioObject.pause();
                audioObject.src = ""; // Clears the source string
                audioObject.load();   // Forces the element to update and release resources
            });
            tempAudios.length = 0;
            videos.forEach(videoObject => {
                videoObject.pause();
                videoObject.src = ""; // Clears the source string
                videoObject.load();   // Forces the element to update and release resources
                videoObject.remove();
            });
            videos.length = 0;
            memePlayer.pause();
            memePlayer.style.display = "none";
            memes.forEach(meme => meme.remove());
            memes.length = 0;
            memesQue.forEach(memeTimeout => clearTimeout(memeTimeout));
            memesQue.length = 0;
            currentMeme[0] = null;
            currentMeme[1] = null;
            if (displaySoundboard) alert("Soundboard Off");
        }
    }
    if (false && soundboardActive && !event.ctrlKey) {
        if (event.key === "0" && event.altKey) {
            blockEvents(event);
           
            audios.forEach(audioObject => {
                audioObject.pause();
            });
            audios.length = 0;
            tempAudios.forEach(audioObject => {
                audioObject.pause();
                audioObject.src = ""; // Clears the source string
                audioObject.load();   // Forces the element to update and release resources
            });
            tempAudios.length = 0;
            videos.forEach(videoObject => {
                videoObject.pause();
                videoObject.src = ""; // Clears the source string
                videoObject.load();   // Forces the element to update and release resources
                videoObject.remove();
            });
            videos.length = 0;
            memePlayer.pause();
            memePlayer.style.display = "none";
            memes.forEach(meme => meme.remove());
            memes.length = 0;
            memesQue.forEach(memeTimeout => clearTimeout(memeTimeout));
            memesQue.length = 0;
            currentMeme[0] = null;
            currentMeme[1] = null;
        }

        // Sound Effects (see https://www.myinstants.com/media/sounds/???.mp3)
        else if (event.key.toLowerCase() === "v") {
            playAudio(event, vineBoom);
        } else if (event.key.toLowerCase() === "a") {
            playAudio(event, airHorn);
        } else if (event.key.toLowerCase() === "b") {
            playAudio(event, bruh);
        } else if (event.key.toLowerCase() === "c") {
            playAudio(event, clapping);
        } else if (event.key.toLowerCase() === "d") {
            playAudio(event, lieDetector);
        } else if (event.key.toLowerCase() === "e") {
            return; // MEME TODO: Consider replacing with another sound
            playAudio(event, ermActually);
        } else if (event.key.toLowerCase() === "f") {
            playAudio(event, fah);
        } else if (event.key.toLowerCase() === "g") {
            playAudio(event, getOut);
        } else if (event.key.toLowerCase() === "h") {
            playAudio(event, ohHellNo);
        } else if (event.key.toLowerCase() === "i") {
            playAudio(event, thisIsFine);
        } else if (event.key.toLowerCase() === "l") {
            playAudio(event, laughingCat);
        } else if (event.key.toLowerCase() === "m") {
            playAudio(event, myCalculations);
        } else if (event.key.toLowerCase() === "n") {
            playVideo(event, newsReportFatherLaughs, memePlayer);
        } else if (event.key.toLowerCase() === "o") {
            playAudio(event, ohMy);
        } else if (event.key.toLowerCase() === "p") {
            playAudio(event, plsSpeed);
        } else if (event.key.toLowerCase() === "s") {
            // playVideo(event, thisGuyStinks, memePlayer);
            playVideo(event, stopTheCap, memePlayer);
        } else if (event.key.toLowerCase() === "t") {
            playAudio(event, tungTungSahur);
        } else if (event.key.toLowerCase() === "w") {
            playAudio(event, wTH);
        } else if (event.key.toLowerCase() === "x") {
            playAudio(event, sixSeven);
        } else if (event.key.toLowerCase() === "y") {
            blockEvents(event);
            if (true) {
                playAudio(event, yippie);
            } else {
                playAudio(event, yayChildren);
            }
        }

        else if (/^Digit[0-9]$/.test(event.code)) {
            blockEvents(event);
            memeIter = Number(event.code.replace("Digit", "")) + memeIterMod;
            memeIter--;
            // Make Random Meme
            if (memeIter === -1) memeIter = Math.floor(memeSrcs.length * Math.random()) + memeIterMod;
            // Load Meme
            if (memeIter < memeSrcs.length) {
                if (event.shiftKey) { // Permanent Image
                    try{ // TODO: REMOVE TRY-CATCH
                    if (currentMeme[0]) { // Remove same image
                        // 4. Remove the clone temporarily after a set time (e.g., 3 seconds)
                        const imgToRemove = currentMeme[0];
                        imgToRemove.style.opacity = 0;
                        imgToRemove.style.pointerEvents = 'none';
                        if (currentMeme[1] === memeIter) {
                            permaMemeTimeout = setTimeout(() => {
                                imgToRemove.remove(); // or originalImg.parentNode.removeChild(imgToRemove)
                            }, 1000 * memePopupTime);
                        } else {
                            imgToRemove.remove();
                        }
                        currentMeme[0] = null;
                    }

                    if (currentMeme[1] !== memeIter) {
                        // 1. Play corresponding sfx (or vine boom)
                        playAudio(event, Array.isArray(memeSrcs[memeIter]) && memeSrcs[memeIter][1] ? memeSrcs[memeIter][1] : vineBoom);
   
                        // 2. Clone the image (false means shallow copy, which is enough for an <img>)
                        const clonedImg = bgImg.cloneNode(false);
                        memes.push(clonedImg);
                       
                        // Optional: Change an attribute like id or class to prevent duplicate IDs
                        clonedImg.id = 'tempImageClone';
                        clonedImg.src = Array.isArray(memeSrcs[memeIter]) ? memeSrcs[memeIter][0] : memeSrcs[memeIter];
   
                        clonedImg.style.position = 'fixed';
                        clonedImg.style.top = '0';
                        clonedImg.style.left = '0';
                        clonedImg.style.width = '100vw';
                        clonedImg.style.height = '100vh';
                        clonedImg.style.objectFit = 'fill'; // Distorts the image to fit exact dimensions
                        clonedImg.style.pointerEvents = ''; // Prevents clicks from passing through
   
                        clonedImg.style.opacity = 1;
                        clonedImg.style.transition = `opacity ${memePopupTime}s ease-in-out`;
                       
                        // 3. Temporarily append the clone to the DOM (e.g., inside the body or a container)
                        document.body.appendChild(clonedImg);
                        currentMeme[0] = clonedImg;
                        currentMeme[1] = memeIter;
                    } else {
                        currentMeme[1] = null;
                    }
                    } catch(error) {
                        alert(error.stack)
                    }
                } else { // Temporary Image
                    if (Array.isArray(memeSrcs[memeIter]) && Array.isArray(memeSrcs[memeIter][0])) {
                        // Meme compilation
                        memeSrcs[memeIter][0].forEach((memeSrc, iter) => {
                            memesQue.push(setTimeout(() => {
                                // 1. Play corresponding sfx (or vine boom)
                                playAudio(event, Array.isArray(memeSrcs[memeIter]) && memeSrcs[memeIter][1] ? memeSrcs[memeIter][1] : vineBoom);

                                // 2. Clone the image (false means shallow copy, which is enough for an <img>)
                                const clonedImg = bgImg.cloneNode(false);
                                memes.push(clonedImg);
                               
                                // Optional: Change an attribute like id or class to prevent duplicate IDs
                                clonedImg.id = 'tempImageClone';
                                clonedImg.src = memeSrc;
            
                                clonedImg.style.position = 'fixed';
                                clonedImg.style.top = '0';
                                clonedImg.style.left = '0';
                                clonedImg.style.width = '100vw';
                                clonedImg.style.height = '100vh';
                                clonedImg.style.objectFit = 'fill'; // Distorts the image to fit exact dimensions
                                clonedImg.style.pointerEvents = 'none'; // Optional: lets clicks pass through
            
                                clonedImg.style.opacity = 1;
                                clonedImg.style.transition = `opacity ${memePopupTime}s ease-in-out`;

                                // 3. Temporarily append the clone to the DOM (e.g., inside the body or a container)
                                document.body.appendChild(clonedImg);

                                // 4. Remove the clone temporarily after a set time (e.g., 3 seconds)
                                setTimeout(() => {
                                  clonedImg.style.opacity = 0;
                                  setTimeout(() => {
                                    clonedImg.remove(); // or originalImg.parentNode.removeChild(clonedImg)
                                  }, 1000*memePopupTime);
                                }, 500);
                            }, 250 * iter));
                        });
                    } else {
                        // 1. Play corresponding sfx (or vine boom)
                        playAudio(event, Array.isArray(memeSrcs[memeIter]) && memeSrcs[memeIter][1] ? memeSrcs[memeIter][1] : vineBoom);

                        // 2. Clone the image (false means shallow copy, which is enough for an <img>)
                        const clonedImg = bgImg.cloneNode(false);
                        memes.push(clonedImg);
                       
                        // Optional: Change an attribute like id or class to prevent duplicate IDs
                        clonedImg.id = 'tempImageClone';
                        clonedImg.src = Array.isArray(memeSrcs[memeIter]) ? memeSrcs[memeIter][0] : memeSrcs[memeIter];
    
                        clonedImg.style.position = 'fixed';
                        clonedImg.style.top = '0';
                        clonedImg.style.left = '0';
                        clonedImg.style.width = '100vw';
                        clonedImg.style.height = '100vh';
                        clonedImg.style.objectFit = 'fill'; // Distorts the image to fit exact dimensions
                        clonedImg.style.pointerEvents = 'none'; // Optional: lets clicks pass through
    
                        clonedImg.style.opacity = 1;
                        clonedImg.style.transition = `opacity ${memePopupTime}s ease-in-out`;
                       
                        // 3. Temporarily append the clone to the DOM (e.g., inside the body or a container)
                        document.body.appendChild(clonedImg);
    
                        // 4. Remove the clone temporarily after a set time (e.g., 3 seconds)
                        setTimeout(() => {
                          clonedImg.style.opacity = 0;
                          setTimeout(() => {
                            clonedImg.remove(); // or originalImg.parentNode.removeChild(clonedImg)
                          }, 1000*memePopupTime);
                        }, 500);
                    }
                }
            }
        }
    }
    const input = document.getElementById('aceSearchInput');
    if (input && event.ctrlKey && event.key === "f") {
        blockEvents(event);
        input.focus();
    }
    if (false && event.ctrlKey) memeIterMod = Math.max(memeIterMod - 10, 0);
    if (false && event.altKey) memeIterMod = Math.min(memeIterMod + 10, Math.floor(memeSrcs.length/10)*10);
}, { capture: true, passive: false });  // Run this listener during the capture phase instead of the default bubble phase.

// SYMBOL PALETTE VVVVV
let activeElement;

async function simulateTyping(text, delay = 120) {
  // 1. Target Google's search input (currently a textarea with name="q")
  // const input = document.querySelector('textarea[name="q"], input[name="q"]');
  const input = activeElement;
  if (!input) {
    console.error('Google search bar not found.');
    return;
  }

  input.focus();
  // input.value = ''; // Clear existing text

  // 2. Loop through each character and trigger real input events
  for (const char of text) {
    input.value += char;

    // Fire keydown
    input.dispatchEvent(new KeyboardEvent('keydown', { key: char, bubbles: true }));

    // Fire input event (required for Google's live autocomplete dropdown to respond)
    input.dispatchEvent(new InputEvent('input', { data: char, bubbles: true, inputType: 'insertText' }));

    // Fire keyup
    input.dispatchEvent(new KeyboardEvent('keyup', { key: char, bubbles: true }));

    // Delay between keystrokes for realistic typing effect
    await new Promise(resolve => setTimeout(resolve, delay));
  }
};

(function() {
  // 1. Clean up any existing instances
  const existingPicker = document.getElementById('unicodePickerModal');
  if (existingPicker) existingPicker.remove();
  const existingStyle = document.getElementById('unicodePickerStyles');
  if (existingStyle) existingStyle.remove();

  // 2. Comprehensive Symbol Dataset
  const symbols = [
    // Greek Letters
    { char: 'α', name: 'alpha' }, { char: 'β', name: 'beta' }, { char: 'γ', name: 'gamma' },
    { char: 'δ', name: 'delta' }, { char: 'ε', name: 'epsilon' }, { char: 'ζ', name: 'zeta' },
    { char: 'η', name: 'eta' }, { char: 'θ', name: 'theta' }, { char: 'π', name: 'pi' },
    { char: 'λ', name: 'lambda' }, { char: 'μ', name: 'mu' }, { char: 'σ', name: 'sigma' },
    { char: 'ρ', name: 'rho' }, { char: 'Δ', name: 'capital delta' }, { char: 'Φ', name: 'capital phi' },
    { char: 'Ω', name: 'capital omega' },

    // Math Operators & Calculus
    { char: '≠', name: 'not equal' }, { char: '±', name: 'plus minus' }, { char: '∓', name: 'minus plus' },
    { char: '×', name: 'multiply/times' }, { char: '÷', name: 'divide' }, { char: '√', name: 'square root/radical/check/sqrt' },
    { char: 'ⁿ√', name: 'n-th root' }, { char: '∞', name: 'infinity' }, { char: '∫', name: 'integral' },
    { char: '∑', name: 'summation' }, { char: '∏', name: 'product' }, { char: '∂', name: 'partial derivative' },
    { char: '∇', name: 'nabla/gradient/del/upside-down triangle' }, { char: '≈', name: 'approximately equal to' }, { char: '≡', name: 'identical equivalent' },
    { char: '∝', name: 'proportional' }, { char: '≤', name: 'less equal' }, { char: '≥', name: 'greater equal' },
    { char: '|x|', name: 'absolute value' }, { char: '⌊x⌋', name: 'floor' }, { char: '⌈x⌉', name: 'ceiling' },
    { char: 'log', name: 'logarithm' }, { char: 'lim', name: 'limit' },

    // Sets & Logic
    { char: '∩', name: 'intersection/cap' }, { char: '∪', name: 'union/cup' }, { char: '⊂', name: 'subset' },
    { char: '⊆', name: 'subset equal' }, { char: '⊄', name: 'not subset' }, { char: '∈', name: 'element in' },
    { char: '∉', name: 'not element' }, { char: '∅', name: 'empty/set/null/phi' }, { char: '∀', name: 'for all' },
    { char: '∃', name: 'there exists' }, { char: '∄', name: 'there does not exist' }, { char: '∧', name: 'logical and' },
    { char: '∨', name: 'logical or' }, { char: '¬', name: 'logical not/negation' },

    // Geometry & Vectors
    { char: '∠', name: 'angle' }, { char: '∡', name: 'measured angle' }, { char: '⊥', name: 'perpendicular' },
    { char: '║', name: 'parallel' }, { char: '≅', name: 'congruent' }, { char: '°', name: 'degrees' },
    { char: '∴', name: 'therefore' }, { char: '∵', name: 'because' },

    // Arrows
    { char: '→', name: 'right arrow' }, { char: '←', name: 'left arrow' }, { char: '⇒', name: 'implies right arrow' },
    { char: '↔', name: 'left right arrow/bidirectional' }, { char: '⇔', name: 'equivalent right left arrow/implies bidirectional' },

    // Music & Extra
    { char: '♩', name: 'quarter note' }, { char: '♪', name: 'eighth note' }, { char: '♫', name: 'beamed eighth notes' },
    { char: '♬', name: 'beamed sixteenth notes' },

    // GC Symbols
    { char: '△', name: 'triangle' },
    { char: '⁄', name: 'fraction slash' },

    // Other
    { char: '\t', name: 'tab' },
    { char: '\n', name: 'newline' },
    { char: '\u2061', name: 'Invisible Function Application' },
    { char: '\u2062', name: 'Invisible Times' },
    { char: '\u2063', name: 'Invisible Separator' },
    { char: '\u2064', name: 'Invisible Plus' },
  ];

  // 3. Inject Modal Styles (with active selection state)
  const style = document.createElement('style');
  style.id = 'unicodePickerStyles';
  style.textContent = `
    #unicodePickerModal {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 2147483646;
      width: 360px;
      max-height: 480px;
      background-color: #3e3e3e;
      border: 1px solid #555555;
      border-radius: 6px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.7);
      font-family: Menlo, Monaco, "Courier New", monospace;
      color: #ffffff;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      user-select: none;
    }

    #unicodePickerModal.hidden {
      display: none !important;
    }

    .unicode-search-header {
      padding: 10px;
      background-color: #3e3e3e;
      border-bottom: 1px solid #4a4a4a;
    }

    .unicode-search-input {
      width: 100%;
      background-color: #ffffff;
      border: 1px solid #cccccc;
      border-radius: 3px;
      padding: 6px 8px 6px 28px;
      font-size: 14px;
      box-sizing: border-box;
      outline: none;
      color: #333333;
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="%23888888" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>');
      background-repeat: no-repeat;
      background-position: 8px center;
    }

    .unicode-grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 6px;
      padding: 12px;
      overflow-y: auto;
      max-height: 380px;
    }

    .unicode-item {
      position: relative;
      background: transparent;
      border: 1px solid transparent;
      border-radius: 4px;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      color: #e0e0e0;
      cursor: pointer;
      transition: background-color 0.1s, border-color 0.1s;
    }

    /* Selected state for mouse hover AND keyboard arrow navigation */
    .unicode-item:hover,
    .unicode-item.selected {
      background-color: #ffffff;
      color: #111111;
      border-color: #ffffff;
    }

    .unicode-item .tooltip {
      visibility: hidden;
      position: absolute;
      bottom: -32px;
      left: 50%;
      transform: translateX(-50%);
      background-color: #e0e0e0;
      color: #222222;
      font-size: 11px;
      padding: 3px 8px;
      border-radius: 4px;
      white-space: nowrap;
      z-index: 2147483646;
      box-shadow: 0 2px 8px rgba(0,0,0,0.4);
      pointer-events: none;
    }

    .unicode-item:hover .tooltip,
    .unicode-item.selected .tooltip {
      visibility: visible;
    }
  `;
  document.head.appendChild(style);

  // 4. Inject Modal Elements
  const modal = document.createElement('div');
  modal.id = 'unicodePickerModal';
  modal.className = 'hidden';
  modal.innerHTML = `
    <div class="unicode-search-header">
      <input type="text" id="unicodeSearchInput" class="unicode-search-input" placeholder="Search Symbols" spellcheck="false" />
    </div>
    <div id="unicodeGrid" class="unicode-grid"></div>
  `;
  document.body.appendChild(modal);

  const searchInput = document.getElementById('unicodeSearchInput');
  const grid = document.getElementById('unicodeGrid');

  // State
  let currentMatches = [];
  let selectedIndex = 0;
  const GRID_COLS = 6;

  // 5. Update Highlighted Selection & Auto-Scroll
  function updateSelection(newIndex) {
    if (currentMatches.length === 0) return;

    // Clamp index bounds
    selectedIndex = Math.max(0, Math.min(newIndex, currentMatches.length - 1));

    const children = grid.children;
    for (let i = 0; i < children.length; i++) {
      if (i === selectedIndex) {
        children[i].classList.add('selected');
        children[i].scrollIntoView({ block: 'nearest' });
      } else {
        children[i].classList.remove('selected');
      }
    }
  }

  // 6. Select Character Action (Copy & Close)
  function selectCharacter(index) {
    if (index >= 0 && index < currentMatches.length) {
      if (['INPUT', 'TEXTAREA'].includes(activeElement.tagName)) {
          // PALETTE TODO: Kami text when I ctrl + \ doesn't work, refocus on the box and see why activeElement doesn't focus
           (async () => {
               simulateTyping(currentMatches[index].char);
           })();
      } else navigator.clipboard.writeText(currentMatches[index].char);
      modal.classList.add('hidden');
    }
  }

  // 7. Render Filtered Symbols
  function renderSymbols(filter = '') {
    grid.innerHTML = '';
    const query = filter.toLowerCase().trim();

    currentMatches = symbols.filter(sym =>
      !query || sym.name.toLowerCase().includes(query) || sym.char.includes(query)
    );

    currentMatches.forEach((sym, idx) => {
      const item = document.createElement('div');
      item.className = 'unicode-item';
      item.innerHTML = `${sym.char}<span class="tooltip">${sym.name}</span>`;

      item.addEventListener('mouseenter', () => {
        updateSelection(idx);
      });

      item.addEventListener('click', () => {
        selectCharacter(idx);
      });

      grid.appendChild(item);
    });

    // Default selection to first result
    updateSelection(0);
  }

  // Search Input Listener
  searchInput.addEventListener('input', (e) => {
    renderSymbols(e.target.value);
  });

  // 8. Global Interceptor (Capture Phase)
  document.addEventListener('keydown', function(e) {
    const isModalOpen = !modal.classList.contains('hidden');

    // Shortcut: Alt + \
    if (e.altKey && (e.key === '\\' || e.code === 'Backslash')) {
      activeElement = document.activeElement;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      if (!isModalOpen) {
        modal.classList.remove('hidden');
        renderSymbols();
        searchInput.value = '';
        setTimeout(() => searchInput.focus(), 50);
      } else {
        modal.classList.add('hidden');
      }
      return;
    }

    // Modal Active Controls
    if (isModalOpen) {
      // Prevent key events from reaching the background site while picker is open
      if (['Escape', 'Enter', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
      }

      if (e.key === 'Escape') {
        modal.classList.add('hidden');
      } else if (e.key === 'Enter') {
        selectCharacter(selectedIndex);
      } else if (e.key === 'ArrowRight') {
        updateSelection(selectedIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        updateSelection(selectedIndex - 1);
      } else if (e.key === 'ArrowDown') {
        updateSelection(selectedIndex + GRID_COLS);
      } else if (e.key === 'ArrowUp') {
        updateSelection(selectedIndex - GRID_COLS);
      }
    }
  }, true); // Use capture phase to intercept before site listeners

})();
// SYMBOL PALETTE ^^^^^

// Inspired by the login_success=1 URL parameter every time I get auto-logged out and have to log back in
if (window.location.href === "https://pcti.instructure.com/?login_success=0") {
    // https://pcti.instructure.com/login?needs_cookies=1
    while (document.body.firstChild) {
        document.body.removeChild(document.body.firstChild);
    }
    document.body.textContent = "login failed fahhh";
}
// Determine Current Period VVVVV - Time Tracker program - (time-period-tracker.js)
function formatTime(minutes, includeEnd = 0) {
    const hour = Math.floor(minutes / 60);
    const mins = minutes % 60;
    const meridiem = hour > 12 ? "PM" : "AM";
    let timeString = `${hour % 12 === 0 ? "12" : hour % 12}:${String(mins).padStart(2, "0")} ${meridiem}`;
    if (includeEnd) timeString += `-${formatTime(minutes + includeEnd)}`;
    return timeString;
}

function getCurrentPeriodStr(dayType, mins, times, periodLength, firstPeriodExtra, breakTime) {
    // Period 1 Extra: {normal: +6; delayed: +12; half: +4}
    // Break: {normal: +5; delayed: +4; half: +5}
    // Tell me why Delayed Opening gives 1st period a whole 12 EXTRA MINUTES and only gives us 4 minutes of break instead of 5
    for (let i = 0; i < times.length; i++) {
        if (mins < times[i]) {
            if (i === 0) return `Before School (<${formatTime(times[0])})`;
            if (i === 1) return `Period 1 (${formatTime(times[0], periodLength + firstPeriodExtra)})`;
            return `Period ${i} (${formatTime(times[i - 1] + breakTime, periodLength)})`;
        }
    }
    return `After School (>${formatTime(times[times.length - 1])})`;
}

function getCurrentPeriod(dayType) {
    const mins = getMinutes();

    function getMinutes() {
        const now = new Date();
        // return now.getHours() * 60 + now.getMinutes();
        const njHour = parseInt(now.toLocaleString("en-US", { timeZone: "America/New_York", hour: "2-digit", hour12: false }), 10);
        const njMinute = parseInt(now.toLocaleString("en-US", { timeZone: "America/New_York", minute: "2-digit" }), 10);
        return njHour * 60 + njMinute;
    }

    let period = "";
    if (dayType === "normal") period = getCurrentPeriodStr(dayType, mins, [490, 536, 581, 626, 671, 716, 761, 806, 851, 896], 40, 6, 5);
    else if (dayType === "half") period = getCurrentPeriodStr(dayType, mins, [490, 522, 555, 588, 621, 654, 687, 720, 753, 786], 28, 4, 5);
    else if (dayType === "delayed") period = getCurrentPeriodStr(dayType, mins, [600, 640, 672, 704, 736, 768, 800, 832, 864, 896], 28, 12, 4);
    else period = 'Invalid day type (must be "normal", "half", or "delayed")';

    return period;
}

// 1. Unique Secret Room Topic for Schedule Syncing
const SCHEDULE_ROOM_TOPIC = "pcti-bell-schedule-sync-94821";

// Helper to fetch the latest schedule message from the room
async function getLatestDayType(topic = SCHEDULE_ROOM_TOPIC) {
    try {
        // Check recent cached messages (since=24h) so it still catches today's setting even if sent earlier
        const response = await fetch(`https://ntfy.sh/${topic}/json?poll=1&since=24h`);
        const rawText = await response.text();
        if (!rawText.trim()) return null;

        const lines = rawText.trim().split("\n");
        for (let i = lines.length - 1; i >= 0; i--) {
            const packet = JSON.parse(lines[i]);
            if (packet.event !== "message") continue;

            let msgText = packet.message;
            try {
                const parsed = JSON.parse(packet.message);
                msgText = parsed.text ?? packet.message;
            } catch {}

            const normalized = String(msgText).trim().toLowerCase();
            if (["normal", "half", "delayed"].includes(normalized)) {
                return normalized;
            }
        }
    } catch (err) {
        console.error("Failed to fetch dayType from ntfy:", err);
    }
    return null;
}

// Black Time Box Window
(async function() {
    // Remove old instance if re-running
    document.getElementById("timeBoxWrapper")?.remove();

    // 4. Check room topic's latest message on startup, otherwise default to "normal"
    let dayType = (await getLatestDayType()) || "normal"; // Time Tracker: Not a Normal School Day? Not a Full Day? Change This!

    // Create wrapper so the 3 buttons stay directly underneath the timeBox even when dragged
    const wrapper = document.createElement("div");
    wrapper.id = "timeBoxWrapper";
    Object.assign(wrapper.style, {
        position: "fixed",
        top: "10px",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "4px",
        zIndex: "2147483646",
        fontFamily: "monospace",
        fontSize: "12px"
    });

    // Main time display box
    const timeBox = document.createElement("div");
    timeBox.id = "timeBox";
    Object.assign(timeBox.style, {
        padding: "6px 10px",
        background: "black",
        color: "white",
        borderRadius: "4px",
        cursor: "move",
        whiteSpace: "nowrap",
        userSelect: "none"
    });

    // 2. Three boxes right below the timeBox for Normal, Half, Delayed
    const btnRow = document.createElement("div");
    Object.assign(btnRow.style, {
        display: "flex",
        gap: "4px",
        width: "100%"
    });

    const modes = ["Normal", "Half", "Delayed"];
    const modeButtons = {};

    function updateActiveButtonStyles() {
        modes.forEach(label => {
            const btn = modeButtons[label];
            const isSelected = label.toLowerCase() === dayType;
            btn.style.background = isSelected ? "#4a8bf5" : "#1e1e1e";
            btn.style.color = isSelected ? "#ffffff" : "#bbbbbb";
            btn.style.borderColor = isSelected ? "#4a8bf5" : "#444444";
            btn.style.fontWeight = isSelected ? "bold" : "normal";
        });
    }

    modes.forEach(label => {
        const btn = document.createElement("button");
        btn.textContent = label;
        Object.assign(btn.style, {
            flex: "1",
            padding: "3px 6px",
            background: "#1e1e1e",
            color: "#bbbbbb",
            border: "1px solid #444444",
            borderRadius: "4px",
            fontFamily: "inherit",
            fontSize: "11px",
            cursor: "pointer"
        });

        // Prevent dragging the wrapper when clicking a mode button
        btn.addEventListener("mousedown", e => e.stopPropagation());

        // 3. Send "Normal", "Half", or "Delayed" to the room topic when clicked
        btn.addEventListener("click", async () => {
            dayType = label.toLowerCase();
            updateActiveButtonStyles();
            
            try{
            await fetch(`https://ntfy.sh/${SCHEDULE_ROOM_TOPIC}`, {
                method: "POST",
                mode: "no-cors",
                body: label // Sends exact string: "Normal", "Half", or "Delayed"
            });
            } catch(e) {
                // TIME TODO/TTTODO/SCHEDULE TODO: FIX POST!!!!!!!!!
                alert(e.stack)
            }
        });

        modeButtons[label] = btn;
        btnRow.appendChild(btn);
    });

    updateActiveButtonStyles();

    wrapper.appendChild(timeBox);
    wrapper.appendChild(btnRow);
    document.body.appendChild(wrapper);

    // Optional: Live-sync across open tabs via SSE if you click a button in another tab
    const eventSource = new EventSource(`https://ntfy.sh/${SCHEDULE_ROOM_TOPIC}/sse`);
    eventSource.onmessage = event => {
        const packet = JSON.parse(event.data);
        if (packet.event !== "message") return;

        let msgText = packet.message;
        try {
            const parsed = JSON.parse(packet.message);
            msgText = parsed.text ?? packet.message;
        } catch {}

        const normalized = String(msgText).trim().toLowerCase();
        if (["normal", "half", "delayed"].includes(normalized)) {
            dayType = normalized;
            updateActiveButtonStyles();
        }
    };

    // Update time every 100ms
    setInterval(() => {
        // timeBox.textContent = new Date().toLocaleTimeString();
        const currentTime = new Date().toLocaleTimeString("en-US", { timeZone: "America/New_York" });
        timeBox.textContent = `${currentTime} ${getCurrentPeriod(dayType)}`;

        const displayPeriodEnd = className => {
            for (let i = 0; i < 10; i++) {
                alert(`${className} is ending!`);
            }
        };

        // Optional TTTODO: Make function with array courses, arrray times (either values or a list including value and value to subtract from first value)
        if (dayType === "normal") {
            if (currentTime === "8:55:20 AM") displayPeriodEnd("AP Physics C: Mechanics");
            else if (currentTime === "9:40:20 AM") displayPeriodEnd("AP Calculus B/C");
            else if (currentTime === "10:25:20 AM") displayPeriodEnd("Health");
            else if (currentTime === "11:09:20 AM") displayPeriodEnd("APUSH");
            else if (currentTime === "11:55:20 AM") displayPeriodEnd("English 4 (H)");
            else if (currentTime === "12:38:20 PM") displayPeriodEnd("AP Statistics");
            else if (currentTime === "1:02:20 PM") displayPeriodEnd("Lunch");
            else if (currentTime === "2:55:20 PM") displayPeriodEnd("AP Computer Science A");
        } else if (dayType === "half") {
            if (currentTime === "8:41:20 AM") displayPeriodEnd("AP Physics C: Mechanics");
            else if (currentTime === "9:14:20 AM") displayPeriodEnd("AP Calculus B/C");
            else if (currentTime === "9:47:20 AM") displayPeriodEnd("Health");
            else if (currentTime === "10:19:20 AM") displayPeriodEnd("APUSH");
            else if (currentTime === "10:53:20 AM") displayPeriodEnd("English 4 (H)");
            else if (currentTime === "11:24:20 AM") displayPeriodEnd("AP Statistics");
            else if (currentTime === "11:42:20 PM") displayPeriodEnd("Lunch");
            else if (currentTime === "1:05:20 PM") displayPeriodEnd("AP Computer Science A");
        } else if (dayType === "delayed") {
            if (currentTime === "10:39:20 AM") displayPeriodEnd("AP Physics C: Mechanics");
            else if (currentTime === "11:11:20 AM") displayPeriodEnd("AP Calculus B/C");
            else if (currentTime === "11:43:20 AM") displayPeriodEnd("Health");
            else if (currentTime === "12:14:20 PM") displayPeriodEnd("APUSH");
            else if (currentTime === "12:47:20 PM") displayPeriodEnd("English 4 (H)");
            else if (currentTime === "1:18:20 PM") displayPeriodEnd("AP Statistics");
            else if (currentTime === "1:34:20 PM") displayPeriodEnd("Lunch");
            else if (currentTime === "2:55:20 PM") displayPeriodEnd("AP Computer Science A");
        }
    }, 100);

    // Dragging logic (moves the entire wrapper so buttons stay attached below timeBox)
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    timeBox.addEventListener("contextmenu", e => {
        e.preventDefault();
        wrapper.style.top = "10px";
        wrapper.style.left = "50%";
        wrapper.style.transform = "translateX(-50%)";
    });

    timeBox.addEventListener("mousedown", e => {
        e.preventDefault();
        isDragging = true;

        // Remove centering transform once dragging starts
        wrapper.style.transform = "";
        offsetX = e.clientX - wrapper.getBoundingClientRect().left;
        offsetY = e.clientY - wrapper.getBoundingClientRect().top;
    });

    window.addEventListener("mousemove", e => {
        if (!isDragging) return;
        wrapper.style.left = e.clientX - offsetX + "px";
        wrapper.style.top = e.clientY - offsetY + "px";
    });

    window.addEventListener("mouseup", () => {
        isDragging = false;
    });

/*
// Canvas sometimes re-renders the page.
// This keeps your box visible even if Canvas tries to remove it.
setInterval(() => {
    if (!document.getElementById("timeBox")) {
        document.body.appendChild(box);
    }
}, 500);
*/
})();
// Determine Current Period ^^^^^
document.addEventListener('keyup', (event) => {
    if (event.key === "Control") {
        ctrlHeld = false;
    } else if (event.key === "Alt") {
        altHeld = false;
    }
    if (soundboardActive) blockEvents(event);
}, { capture: true, passive: false });
// Reset state if window loses focus to prevent stuck keys
window.addEventListener('blur', () => {
    ctrlHeld = false;
    altHeld = false;
});
const cmdPopup = false;
if (cmdPopup) {
    showPopup("Press 'Ctrl+\\' to enter a command! -Justin")
}

// VVVVV FOR SOUNDBOARD
function playAudio(event, anAudio) {
    blockEvents(event);
    if (event.shiftKey) {
        anAudio = anAudio.cloneNode(true);
        tempAudios.push(anAudio);
    } else {
        audios.push(anAudio);
    }
    anAudio.currentTime = 0; // Rewind to start if pressed rapidly
    anAudio.play().catch(error => {
        console.warn('Audio playback requires prior user interaction with the page:', error);
    });
}

function playVideo(event, videoSrc, memePlayer) {
  blockEvents(event);
  if (event.shiftKey) {
      memePlayer = memePlayer.cloneNode(true);
      videos.push(memePlayer);
  }

  // 3. Assemble and inject into the DOM
  document.body.appendChild(memePlayer);

  // 4. Remove the element automatically when finished
  memePlayer.addEventListener('ended', () => {
    memePlayer.remove();
  });

  if (memePlayer.src !== videoSrc) memePlayer.src = videoSrc;
  memePlayer.style.display = "";
  memePlayer.currentTime = 0;
  memePlayer.play();
}

// 2. Create the video element
const memePlayer = document.createElement('video');
memePlayer.style.display = "none";
memePlayer.controls = false;
memePlayer.style.zIndex = "2147483647";
memePlayer.style.position = 'fixed';
memePlayer.style.top = '0';
memePlayer.style.left = '0';
memePlayer.style.width = '100vw';
memePlayer.style.height = '100vh';
memePlayer.style.objectFit = 'fill'; // Distorts the image to fit exact dimensions
memePlayer.style.pointerEvents = 'none'; // Optional: lets clicks pass through


// const thisGuyStinks = "https://vlipsy.com/clips/spongebob-squarepants-oh-brother-this-guy-stinks-8KvJYoBR";
const thisGuyStinks = "https://raw.githubusercontent.com/justinc1539/My-Projects/refs/heads/main/testImgs/360p-watermark.mp4";
// const stopTheCap = "https://vlipsy.com/clips/cut-the-cap-OlvKttjx";
const stopTheCap = "https://github.com/justinc1539/My-Projects/raw/refs/heads/main/testImgs/vlipsy-cut-the-cap-OlvKttjx.mp4";
// const newsReportFatherLaughs = "https://www.youtube.com/watch?v=XiLPN5pnuHY";
const newsReportFatherLaughs = "https://github.com/justinc1539/My-Projects/raw/refs/heads/main/testImgs/Father%20try's%20not%20to%20laugh%20during%20serious%20moment,%20but%20failed.mp4";
const verity = ""; // MEME TODO: ADD VERITY VIDEO
const youPlayedYourself = ""; // MEME TODO: ADD VERITY VIDEO
// ^^^^^ FOR SOUNDBOARD

function enableBackgroundOverlay() {
    // Disable old img.html
    // const oldImg = document.getElementsByClassName("bg-image")[0];
    // if (oldImg) oldImg.style.display = "none";
    document.querySelectorAll(".bg-image").forEach(oldImg => {
        oldImg.remove();
    })
   
    // Create <style> for the overlay
    const style = document.createElement("style");
    style.id = "bgImg";
    style.textContent = `
        .bg-image-overlay {
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            z-index: ${2147483647};
        }
    `;
    document.head.appendChild(style);

    // Create the <img> overlay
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
        // Other
        "https://cdn.wallpapersafari.com/74/68/p7KUrs.gif",
        "https://media.tenor.com/o-FWAwP4GkMAAAAM/cores-colorful.gif",
        "https://media.tenor.com/K_2KCrzfErcAAAAM/pattern-moving.gif",
        "https://wallpaperaccess.com/full/9205550.gif",
        "https://media.tenor.com/C3CpYM0s1QwAAAAM/moving-formation.gif",
        "https://cdn.wallpapersafari.com/17/25/qaTey4.gif",
    ];
    if (bgImgSrcIter < 0 || bgImgSrcIter >= srcs.length) {
        img.style.display = "none";
    } else {
       
        // img.src = srcs[bgImgSrcIter];
        img.src = srcs[bgImgSrcIter];
    }
    img.alt = "Background Overlay";
    img.style.opacity = 0.15;
    img.style.pointerEvents = "none";

    function isEasternNightHours(date = new Date()) {
      `Start bgImg as pitch black if between 11PM-5AM`;
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York',
        hour: 'numeric',
        hour12: false,
      });
   
      // Extract the current hour (0-23) in Eastern Time
      const estHour = Number(formatter.format(date));
   
      // 11:00 PM is 23, 5:00 AM is 5
      return estHour >= 23 || estHour < 5;
    }
    if (false && isEasternNightHours()) {
        // Start bgImg as pitch black if between 11 PM-5 AM
        img.src = srcs[2];
        img.style.opacity = 0.8;
    }
    document.body.appendChild(img);
    return {img, srcs};
}

// Uncomment this line to enable the overlay:
const {img: bgImg, srcs: bgImgSrcs} = enableBackgroundOverlay();
if ("Randomize Starting Image") {
    bgImgSrcIter = Math.floor(Math.random() * bgImgSrcs.length);
    // bgImgSrcIter = Math.floor(Math.random() * 7) + 1; // 1-7
    bgImgSrcIter = Math.floor(Math.random() * 6) + 7; // 8-13
    bgImg.src = bgImgSrcs[bgImgSrcIter];
}
} catch (_) {alert(_);}

// YouTube Iframe Player API
// setInterval(() => {document.querySelector('video').playbackRate = 15.0;}, 1);

// 1. Load the YouTube Iframe Player API asynchronously
let tag = document.createElement('script');
tag.src = "https://youtube.com"; // Or "https://youtube.com"
let firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

let player;

// 2. This function creates the player object once the API downloads
function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtube_player', {
        events: {
            'onReady': onPlayerReady
        }
    });
}

// 3. Change the speed once the player is ready
function onPlayerReady(event) {
    // Set speed: 0.25, 0.5, 1, 1.5, or 2
    player.setPlaybackRate(1);
}

// Alternative: Change speed later via a button click
function changeSpeed(speed) {
    try{
    if (player && typeof player.setPlaybackRate === 'function') {
        player.setPlaybackRate(speed);
    }
    } catch(e){alert(e.stack)}
}

setInterval(() => {changeSpeed(2)}, 1);
