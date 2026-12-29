// V12.28.2026
const mode = "Auto";
const inCanvas = window.location.href.match(/^https:\/\/pcti\.instructure\.com\/?(?:\?.*)?$/);
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzDqR-FTtykTQ1hEylz8Onyma9xfHP33EcyAes_oQL3Z9v66EH8gIW-bVZaPqZ93sWirw/exec";
if (mode === "Send" || (mode === "Auto" && inCanvas)) {
    try {
        (function() {
            if (!inCanvas) return;
            const seeMoreBtn = document.querySelector("#better-todo-see-more.canvasrefined-custom-btn");
            if (seeMoreBtn) seeMoreBtn.click();
            
            const now = new Date();
            const datePart = now.toLocaleDateString("en-US", { month: "short", day: "numeric" });
            const timePart = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
            
            const lines = [`Last Check: ${datePart} at ${timePart}`];
            
            document.querySelectorAll(".better-todo-dueheader").forEach(header => {
                const labelEl = header.querySelector(".better-todo-section-label");
                const countEl = header.querySelector(".better-todo-section-count");
                if (!labelEl || !countEl) return;
            
                const count = countEl.textContent.trim();
                if (!count) return; // skip empty/hidden categories
            
                const label = labelEl.textContent.trim(); // e.g., "Overdue", "Due 4 days", "Due 1 weeks"
            
                if (label.toLowerCase() === "overdue") {
                    lines.push(`You have ${count} overdue.`);
                } else if (label.toLowerCase().startsWith("due ")) {
                    const rest = label.slice(4).trim(); // e.g., "4 days", "1 weeks", "Today", "Tomorrow"
                    const isWordDay = /^(today|tomorrow)$/i.test(rest);
                    lines.push(`You have ${count} due ${isWordDay ? rest.toLowerCase() : `in ${rest}`}.`);
                } else {
                    lines.push(`You have ${count} ${label.toLowerCase()}.`);
                }
            });
            
            const datesMessage = lines.join("\n");
       
          // Send Message to Google Apps Script (GET avoids CORS preflight issues)
          (async () => {
            if (!datesMessage) return;
            await fetch(`${SCRIPT_URL}?text=${encodeURIComponent(datesMessage)}`, {
              method: "GET",
              mode: "no-cors"
            });
          })();
        })();
    } catch (e) {alert(e.stack)}
} else if (mode === "Receive" || (mode === "Auto" && !inCanvas)) {
    (async () => {
      const response = await fetch(SCRIPT_URL);
      const message = (await response.text()) || "No text was found!";
     
        // Black Time Box Window
        (function() {
            // Create the todoBox
            const todoBox = document.createElement("div");
            todoBox.id = "todoBox";
            todoBox.style.position = "fixed";        // fixed beats Canvas layout
            // VVVVV Prevent Box stretching to oblivion when right = 0
            todoBox.style.width = "max-content";
            todoBox.style.height = "max-content";
            // ^^^^^ Prevent Box stretching to oblivion when right = 0
            todoBox.style.top = "0";
            todoBox.style.right = "0";
            todoBox.style.padding = "6px 10px";
            todoBox.style.background = "black";
            todoBox.style.color = "white";
            todoBox.style.fontFamily = "monospace";
            todoBox.style.fontSize = "12px";
            todoBox.style.borderRadius = "4px";
            todoBox.style.cursor = "move";
            todoBox.style.zIndex = "2147483646";      // Canvas can't beat this
            todoBox.style.whiteSpace = 'pre-line';
            // todoBox.textContent = new Date().toLocaleTimeString();
            document.body.appendChild(todoBox);
       
            // Update time every second
            setInterval(() => {
                const dayType = "normal"; // Time Tracker: Not a Normal School Day? Not a Full Day? Change This!
                // todoBox.textContent = new Date().toLocaleTimeString();
                currentTime = new Date().toLocaleTimeString("en-US", { timeZone: "America/New_York" });
                todoBox.textContent = message;
               
                const displayPeriodEnd = className => {
                    for (let i = 0; i < 10; i++) {
                        alert(`${className} is ending!`);
                    }
                }
       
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
       
            // Dragging logic
            let isDragging = false;
            let offsetX = 0;
            let offsetY = 0;
       
            todoBox.addEventListener("mousedown", e => {
                event.preventDefault();
                isDragging = true;
       
                // Remove centering transform once dragging starts
                todoBox.style.transform = "";
       
                offsetX = e.clientX - todoBox.getBoundingClientRect().left;
                offsetY = e.clientY - todoBox.getBoundingClientRect().top;
            });
       
            window.addEventListener("mousemove", e => {
                if (!isDragging) return;
                todoBox.style.left = e.clientX - offsetX + "px";
                todoBox.style.top = e.clientY - offsetY + "px";
            });
       
            window.addEventListener("mouseup", () => {
                isDragging = false;
            });
        })();
    })();
} else alert("Invalid mode!");
