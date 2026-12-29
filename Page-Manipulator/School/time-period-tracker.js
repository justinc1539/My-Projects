// V12.28.2026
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
