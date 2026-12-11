// 12.11.2026
(function() {
      if (!window.location.href.includes("https://scoreboard.uscyberpatriot.org")) return;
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
              <input type="text" id="aceSearchInput" class="ace-search-input" value=".cp-team-link" placeholder="Search selector..." spellcheck="false" />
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
   
function runSearch() { // TODO: Make it prevent scrolling on auto updates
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
      
      // Auto update query
      document.querySelectorAll("select").forEach(select => {
        select.addEventListener("change", () => {
          runSearch(false);
        });
      });
   
      // Initial Run
      setTimeout(runSearch, 1000, false);
    })();

(function() {
  if (!window.location.href.includes("https://scoreboard.uscyberpatriot.org")) return;
  const TEAM_DATA = {
    "19-3356": {
      cp: "CP1",
      group: "Team 1 (Wahi's Group)",
      members: [
        "Mohammed Khalil",
        "Oscar Lopez",
        "Vidda Cruz",
        "Mit Patel",
        "Olivia Schmookler",
        "Caiden Smith"
      ]
    },
    "19-3357": {
      cp: "CP2",
      group: "Team 2 (Wahi's Group)",
      members: [
        "Farhan Khan 270278@pcti.mobi",
        "Jaineil Rana 270629@pcti.mobi 12th",
        "Angel Castelan 270219@pcti.mobi 12th",
        "Nahidur Choudhury 270376@pcti.mobi 12th",
        "Justin Chua 270221@pcti.mobi 12th",
        "Erick Rivera 270889@pcti.mobi 12th"
      ]
    },
    "19-3358": {
      cp: "CP3",
      group: "Team 3",
      members: [
        "Cody Dong 280749@stu.pctvs.org 11th",
        "Anthony Onofre 280155@stu.pctvs.org 11th",
        "King Carter 280027@stu.pctvs.org 11th",
        "Jillian Chua 280284@stu.pctvs.org 11th",
        "Jeremy Bandala 280744@stu.pctvs.org 11th",
        "Josue Sanchez 280233@stu.pctvs.org 11th"
      ]
    },
    "19-3360": {
      cp: "CP4",
      group: "Team 4",
      members: [
        "Eithan Prinz 280537@stu.pctvs.org 11th",
        "Qusai Qasem 280559@stu.pctvs.org 11th",
        "Enaetul Hoque 280562@stu.pctvs.org 11th",
        "Tahmid Ahmed 280232@stu.pctvs.org 11th",
        "Bryan Taveras 280237@stu.pctvs.org 11th",
        "Santiago Navarrete 280226@stu.pctvs.org 11th"
      ]
    },
    "19-3586": {
      cp: "CP5",
      group: "Team 5",
      members: [
        "Nicholas Abdalla 290427@stu.pctvs.org 10th",
        "Dhruv Prajapati 290419@stu.pctvs.org 10th",
        "Dhruv Rana 290420@stu.pctvs.org 10th",
        "Dhyey Rana 290015@stu.pctvs.org 10th",
        "Ashley Garcia Cruz 290911@stu.pctvs.org 10th",
        "London Williams 291254@stu.pctvs.org 10th"
      ]
    },
    "19-3636": {
      cp: "CP6",
      group: "Team 6",
      members: [
        "Lostan Darouka 300582@stu.pctvs.org 9th",
        "Daniel Ogden 300489@stu.pctvs.org 9th",
        "Rafik Al Bizri 300478@stu.pctvs.org 9th",
        "Ramiz Mert 290520@stu.pctvs.org 10th",
        "Jeremiah Fatal 281462@stu.pctvs.org 11th",
        "Noah Alfaro 281272@stu.pctvs.org 11th"
      ]
    },
    "19-3637": {
      cp: "CP7",
      group: "Team 7",
      members: [
        "Mattias Fatzler 280539@stu.pctvs.org 11th",
        "Talib Orhan 281020@stu.pctvs.org 11th",
        "Frederick Delgado 280230@stu.pctvs.org 11th",
        "Bryce Page 281589@stu.pctvs.org 11th",
        "Anferney Bisono 270345@pcti.mobi 12th",
        "Franco Cuya 271800@stu.pctvs.org 12th"
      ]
    }
  };

  // Inject CSS for row highlighting, custom link, and popup modal
  const style = document.createElement("style");
  style.textContent = `
    #table-teams tbody tr.highlight-target-team,
    #table-teams tbody tr.highlight-target-team > td {
      background-color: #ffe066 !important;
      color: #111111 !important;
      font-weight: 700 !important;
    }
    /* Prevent the row's invisible Bootstrap .stretched-link from stealing clicks */
    #table-teams tbody tr.highlight-target-team a.stretched-link {
      pointer-events: none !important;
    }
    .cp-team-link {
      position: relative;
      z-index: 5;
      color: #0056b3 !important;
      text-decoration: underline !important;
      cursor: pointer !important;
    }
    #cp-team-modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 999999;
    }
    #cp-team-modal {
      background: #ffffff;
      color: #111111;
      border-radius: 8px;
      padding: 20px 24px;
      max-width: 440px;
      width: 90%;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
      font-family: system-ui, -apple-system, sans-serif;
    }
    #cp-team-modal h3 {
      margin: 0 0 4px 0;
      font-size: 1.25rem;
    }
    #cp-team-modal .cp-subtitle {
      color: #555;
      font-size: 0.9rem;
      margin-bottom: 12px;
    }
    #cp-team-modal pre {
      background: #f6f8fa;
      border: 1px solid #d0d7de;
      border-radius: 6px;
      padding: 12px;
      margin: 0 0 16px 0;
      font-family: inherit;
      font-size: 0.92rem;
      line-height: 1.5;
      white-space: pre-wrap;
    }
    #cp-team-modal button {
      background: #0056b3;
      color: #fff;
      border: none;
      border-radius: 5px;
      padding: 7px 16px;
      cursor: pointer;
      font-weight: 600;
      float: right;
    }
  `;
  document.head.appendChild(style);

  function showTeamPopup(teamId, info) {
    const existing = document.getElementById("cp-team-modal-backdrop");
    if (existing) existing.remove();

    const backdrop = document.createElement("div");
    backdrop.id = "cp-team-modal-backdrop";

    const popupText = `Team ${info.cp}\n${info.members.join("\n")}`;

    backdrop.innerHTML = `
      <div id="cp-team-modal" role="dialog" aria-modal="true">
        <h3>Team ${info.cp} (${teamId})</h3>
        <div class="cp-subtitle">${info.group}</div>
        <pre>${popupText}</pre>
        <button type="button" id="cp-modal-close">Close</button>
      </div>
    `;

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop || e.target.id === "cp-modal-close") {
        backdrop.remove();
      }
    });

    document.body.appendChild(backdrop);
  }

  function enhanceRows() {
    const tbody = document.querySelector("#table-teams tbody");
    if (!tbody) return;

    tbody.querySelectorAll("tr").forEach(row => {
      const teamCell = row.cells[1];
      if (!teamCell) return;

      const teamId = teamCell.textContent.trim();
      const info = TEAM_DATA[teamId];

      row.classList.toggle("highlight-target-team", Boolean(info));

      if (info && !teamCell.querySelector(".cp-team-link")) {
        // Keep any existing hidden stretched-link if present, replace raw text node with clickable link
        const existingStretched = teamCell.querySelector("a.stretched-link");
        teamCell.textContent = "";

        const link = document.createElement("a");
        link.href = "#";
        link.className = "cp-team-link";
        link.textContent = teamId;
        link.title = `View ${info.cp} (${info.group}) members`;
        link.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          showTeamPopup(teamId, info);
        });

        teamCell.appendChild(link);
        if (existingStretched) teamCell.appendChild(existingStretched);
      }
    });
  }

  enhanceRows();

  const tbody = document.querySelector("#table-teams tbody");
  if (tbody) {
    new MutationObserver(enhanceRows).observe(tbody, { childList: true });
  }
})();
