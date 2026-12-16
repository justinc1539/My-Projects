// V12.16.2026
// Active Websites: All

function clearCorrectFunc(x) {
    document.querySelectorAll("div.LearnosityDistractor.--valid").forEach(lol => {
        lol.style.display = x;
    });
}
let clearCorrectInterval = setInterval(clearCorrectFunc, 1, "");
function allCorrectFunc(x) {
    const scoreSpan = document.querySelector('span[data-test-performance-icon-score="true"]');
    scoreSpan.firstChild.nodeValue = "1";

    document.querySelectorAll(".x-mark-big").forEach(mark => {
        allCorrect[5].push([
            mark,
            mark.className
        ]);
        mark.className = "v-mark-big";
    });
}
let allCorrectInterval;

function inputChoice(num) {
    const event = new KeyboardEvent('keydown', {
      key: {"1":"!","2":"@","3":"#","4":"$","5":"%"}[num], // On some US keyboards, Shift+1 produces '!'
      code: `Digit${num}`,
      keyCode: 48 + Number(num), // Included for legacy browser/library compatibility
      which: 48 + Number(num),
      ctrlKey: true,
      shiftKey: true,
      bubbles: true,
      cancelable: true
    });
    
    document.dispatchEvent(event);
}

const style = document.createElement("style");
const allCorrect = [
    [],
    [
        [], []
    ],
    [],
    [],
    [],
    [],
    []
];
const allGuess = [
    [],
    [],
    []
];

function isDeeplyEmpty(arr) {
  // If the item isn't an array, it shouldn't be here (means there is data inside)
  if (!Array.isArray(arr)) {
    return false;
  }
  
  // Check if every single item in this array passes the same emptiness test
  return arr.every(item => isDeeplyEmpty(item));
}

if (location.href.includes("collegeboard.org")) {
    document.addEventListener('keydown', (event) => {
        if (event.key === "x") {
            if (event.ctrlKey) {
                if (isDeeplyEmpty(allCorrect)) {
                    // Deselect current answer
                    document.querySelectorAll(".letter.--chosen").forEach(letter => {
                        allCorrect[0].push([
                            letter,
                            letter.className
                        ]);
                        letter.className = "letter";
                    });
    
                    // For Undo feature
                    document.querySelectorAll(".AccessibilityWrapper.mcq-option.--incorrect").forEach(option => {
                        allCorrect[1][0].push(option);
                    });
                    // Auto select correct answer
                    document.querySelectorAll(".AccessibilityWrapper.mcq-option").forEach(option => {
                        if (!option.className.includes("--correct") && option.querySelector(".response-analysis-wrapper").querySelector(".icon.--correct")) {
                            option.click();
                        }
                    });
                    document.querySelectorAll(".AccessibilityWrapper.mcq-option.--correct").forEach(letter => {
                        allCorrect[1][1].push([
                            letter.querySelector(".letter"),
                            letter.querySelector(".letter").className
                        ]);
                        letter.querySelector(".letter").className = "letter --chosen";
                    });
                    
                    // Move percentage line to the very right
                    allCorrect[2] = [
                        document.querySelector(".percentage-line.percentage-line__right"),
                        document.querySelector(".percentage-line.percentage-line__right").style.marginRight
                    ];
                    document.querySelector(".percentage-line.percentage-line__right").style.marginRight= "0%";
                    
                    // Set score to max
                    document.querySelectorAll(".flex.items-center.h-8.dark.performance-score").forEach(score => {
                        allCorrect[3].push([
                            score,
                            score.textContent
                        ]);
                        score.textContent = `${score.textContent.split("/")[1]}/${score.textContent.split("/")[1]}`;
                    })
                    
                    // TODO: Determine what to do with this cuz it doesn't work...
                    // // Change all responses to correct
                    // alert(1)
                    // alert(document.querySelectorAll(".font-normal.text-default.text-red-500").length)
                    // document.querySelectorAll(".font-normal.text-default.text-red-500").forEach(s => {
                    //     allCorrect[4].push([
                    //         s,
                    //         s.textContent,
                    //         s.className
                    //     ]);
                    //     alert(s.textContent)
                    //     s.textContent = "1/1";
                    //     alert(3)
                    //     alert(s.textContent)
                    //     s.className = ".font-normal text-default text-green-500"
                    // });
                    // alert(2)
                    allCorrectInterval = setInterval(allCorrectFunc, 1, "");
                    allCorrect[6] = [
                        document.querySelector('span[data-test-performance-icon-score="true"]'),
                        document.querySelector('span[data-test-performance-icon-score="true"]').textContent
                    ];
                    // TODO: WHY DOES CHANGING THE TEXT CONTENT MAKE IT SO COLLEGEBOARD CAN'T CHANGE THE SCORE VIA ITS JAVASCIPT??!?!?!??!
                    // document.querySelector('span[data-test-performance-icon-score="true"]').textContent = "1/1";
                } else {
                    clearInterval(allCorrectInterval);
                    // OPTIONAL TODO: somehow make it so we don't need to wait for CollegeBoard to get a correct/incorrect question to reset everything to original
                    // Auto deselect correct answer (MUST COME BEFORE SELECT CURRENT IN CASE CURRENT WAS CORRECT)
                    allCorrect[1][0].forEach(option => {
                        option.click();
                    });
                    allCorrect[1][1].forEach(letter => {
                        letter[0].className = letter[1];
                    });
    
                    // Select current answer
                    allCorrect[0].forEach(letter => {
                        letter[0].className = letter[1];
                    });
                    
                    // Move percentage line back
                    allCorrect[2][0].style.marginRight = allCorrect[2][1];
                    
                    // Reverse
                    allCorrect[3].forEach(score => {
                        score[0].textContent = score[1];
                    })
                    
                    // Change all responses to original
                    allCorrect[4].forEach(s => {
                        alert(`${s[1]}\n${allCorrect[4].length}`)
                        s[0].textContent = s[1];
                        s[0].className = s[2];
                    });
                    allCorrect[5].forEach(mark => {
                        mark[0].className = mark[1];
                    });
                    // allCorrect[6][0].textContent = allCorrect[6][1];
                    const scoreSpan = document.querySelector('span[data-test-performance-icon-score="true"]');
                    if (document.querySelector("i.x-mark-big") && scoreSpan?.firstChild) {
                      scoreSpan.firstChild.nodeValue = "0";
                    }
    
                    // Clear allCorrect
                    for (let i = 0; i < allCorrect.length; i++) {
                        if (i === 1) {
                            allCorrect[i][0].length = 0;
                            allCorrect[i][1].length = 0;
                        } else {
                            allCorrect[i].length = 0;
                        }
                    }
                }
            } else if (event.altKey) {
                if (isDeeplyEmpty(allGuess)) {
                    clearInterval(clearCorrectInterval);
                    clearCorrectInterval = setInterval(clearCorrectFunc, 1, "none");
                    // Injects a persistent CSS override across all questions
                    style.textContent = `
                      div.AccessibilityWrapper.mcq-option.--correct {
                        border: 1px solid rgba(59, 130, 246, 0) !important;
                        background-color: rgba(59, 130, 246, 0) !important;
                      }
                    `;
                    document.head.appendChild(style);
    
                    document.querySelectorAll(".letter.--chosen").forEach(letter => {
                        allGuess[0].push([
                            letter,
                            letter.className
                        ]);
                        letter.className = "letter";
                    });
                    document.querySelectorAll(".icon.--correct").forEach(icon => {
                        allGuess[1].push([
                            icon,
                            icon.className
                        ]);
                        icon.className = "icon";
                    });
                    document.querySelectorAll("AccessibilityWrapper.mcq-option.--correct").forEach(option => {
                        allGuess[2].push([
                            option,
                            option.className
                        ]);
                        option.className = "AccessibilityWrapper mcq-option";
                    });
                } else {
                    clearInterval(clearCorrectInterval);
                    clearCorrectInterval = setInterval(clearCorrectFunc, 1, "");
                    style.remove();
    
                    allGuess[0].forEach(letter => {
                        letter[0].className = letter[1];
                    });
                    allGuess[1].forEach(icon => {
                        icon[0].className = icon[1];
                    });
                    allGuess[2].forEach(option => {
                        option[0].className = option[1];
                    });
                    for (let i = 0; i < allGuess.length; i++) {
                        allGuess[i].length = 0;
                    }
                }
            } else {
                const nextBtn = document.querySelectorAll(".RI_header__button")[1];
                if (nextBtn) nextBtn.click();
            }
        } if (event.key === "b") {
            const prevBtn = document.querySelectorAll(".RI_header__button")[0];
            if (prevBtn) prevBtn.click();
        }
        
        // During Quiz taking
        if (["ArrowLeft", "ArrowRight", "b", "x", ",", "."].includes(event.key) && !(event.ctrlKey || event.shiftKey || event.altKey)) {
            const gradedBackAndNext = document.querySelectorAll(".RI_header__button");
            if (gradedBackAndNext.length > 0) gradedBackAndNext[event.key === "ArrowLeft" ? 0 : 1].click();
            document.querySelectorAll("*").forEach(ele => {
                if (ele.textContent === (["ArrowLeft", "b", ","].includes(event.key) ? "Back" : "Next")) ele.click();
            })
        }
    
        if (["1", "2", "3", "4", "5"].includes(event.key)) {
            inputChoice(event.key)
        }
    }, true);
}
