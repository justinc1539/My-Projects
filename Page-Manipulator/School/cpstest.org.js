// V12.3.2026
const clickIntervals = [];
let clickingInterval;
let rank = document.querySelector("#h2-text");
document.querySelector("#start").addEventListener("click", () => {
    clickingInterval = setInterval(() => {
        if (getComputedStyle(document.querySelector("#start.btn.btn-light")).inset === "0px") {
            /*
            The start button, when availabe, has inset to 0px
            When it is not available, inset is set to auto
            I found that out by copying the value of
            JSON.stringify(getComputedStyle(document.querySelector("#start.btn.btn-light")), null, 2)
            for when it is available and when it is not
            and pasting both into https://diffchecker.com
            */
            clearInterval(clickingInterval);
            clickIntervals.forEach(interval => {
                clearInterval(interval);
            })
            clearIntervals.length = 0;
        } else {
            clickIntervals.push(setInterval(() => {document.querySelector("#clickarea").click()}, 1));
            // Did you know that the CPS increases even after the timer ends if you keep clicking the area?
        }
    }, 1);
});

// MEME TODO: ADD OOOOOOOOOOOOOOOOOOO BANANA
// MEME TODO: add get rekt noob meme
// POWERSCHOOL TODO: make an analyze button to calculate current GPA for each trimester that takes into account if "AP" or "(H)" is in the name
// LOCKDOWN TODO: use lucid to make diagrams for ap stats in free response to cheat lol
// CYBERPATRIOT TODO: GET ANSWER KEYS ASAP & START ON SCRIPTS

// getComputedStyle(document.querySelector("button.btn.btn-lg.gradient-orange.br-20")).display
// getComputedStyle(document.querySelector("#start.btn.btn-light")).inset
