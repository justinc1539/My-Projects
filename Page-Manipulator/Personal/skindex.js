// V12.30.2026
function switchBodyHTML() {
    const bodyParts = [
        ['head.ed_head', '7'],
        ['armR.ed_leftarm', 'y'],
        ['body.ed_body', 'j'],
        ['armL.ed_leftarm', 'i'],
        ['legL.ed_leg_left', 'h'],
        ['legR.ed_leg_right', 'k'],
    ];
    const newBinds = document.querySelector('div.head.ed_head a').innerHTML === '&nbsp;';
    for (let i = 0; i < bodyParts.length; i++) document.querySelector(`div.${bodyParts[i][0]} a`).innerHTML = newBinds ? `[${bodyParts[i][1]}]` : '&nbsp;';
}

if (window.location.href.includes("minecraftskins.com/skin-editor")) {
    const canvas = document.getElementById('model-render');
    
    // 1. Capture the pointer the moment you press down on the canvas
    canvas.addEventListener('pointerdown', (e) => {
        try {
            canvas.setPointerCapture(e.pointerId);
            // console.log("Pointer captured successfully!");
        } catch (err) {
            console.error("Failed to capture pointer:", err);
        }
    });
    
    // 2. Track movement globally across the whole screen while held down
    canvas.addEventListener('pointermove', (e) => {
        if (canvas.hasPointerCapture(e.pointerId)) {
            // Put your custom canvas logic / coordinate handling here:
            // console.log(`Tracking outside - Screen X: ${e.screenX}, Screen Y: ${e.screenY}`);
        }
    });
    
    // 3. Release capture when you let go of the mouse button
    canvas.addEventListener('pointerup', (e) => {
        if (canvas.hasPointerCapture(e.pointerId)) {
            canvas.releasePointerCapture(e.pointerId);
        }
    });
    
    // Add keyboard shortcut texts
    document.querySelector('#colorholder_chose i').insertAdjacentHTML('afterbegin', '<span style="display: block;">[p] - Pencil</span>');
    document.querySelector('#erasepixel i').insertAdjacentHTML('afterbegin', '<span style="display: block;">[e] - Eraser</span>');
    document.querySelector('#autotone i').insertAdjacentHTML('afterbegin', '<span style="display: block;">[a] - Auto Tone</span>');
    document.querySelector('#pickcolor i').insertAdjacentHTML('afterbegin', '<span style="display: block;">[c] - Color Picker</span>');
    document.querySelector('#bucket i').insertAdjacentHTML('afterbegin', '<span style="display: block;">[b] - Bucket</span>');
    document.querySelector('#undo i').insertAdjacentHTML('afterbegin', '<span style="display: block;">[u] - Undo</span>');
    document.querySelector('#redo i').insertAdjacentHTML('afterbegin', '<span style="display: block;">[r] - Redo</span>');
    document.querySelector('#darker i').insertAdjacentHTML('afterbegin', '<span style="display: block;">[z] - Darken Color</span>');
    document.querySelector('#lighter i').insertAdjacentHTML('afterbegin', '<span style="display: block;">[x] - Lighten Color</span>');
    document.querySelector('#zoom-in i').insertAdjacentHTML('afterbegin', '<span style="display: block;">[q] - Zoom In</span>');
    document.querySelector('#zoom-out i').insertAdjacentHTML('afterbegin', '<span style="display: block;">[w] - Zoom Out</span>');
    document.querySelector('#mirrorTool i').insertAdjacentHTML('afterbegin', '<span style="display: block;">[m] - Mirror</span>');
    
    document.querySelector('#showObject').textContent = `[6] - ${document.querySelector('#showObject').textContent}`;
    document.querySelector('#showOverlay').textContent = `[8] - ${document.querySelector('#showOverlay').textContent}`;

    /*
    document.querySelector('div.head.ed_head a').innerHTML = '[7]';
    document.querySelector('div.armR.ed_leftarm a').innerHTML = '[y]';
    document.querySelector('div.body.ed_body a').innerHTML = '[j]';
    document.querySelector('div.armL.ed_leftarm a').innerHTML = '[i]';
    document.querySelector('div.legL.ed_leg_left a').innerHTML = '[h]';
    document.querySelector('div.legR.ed_leg_right a').innerHTML = '[k]';
    /**/
    switchBodyHTML();
    
    window.addEventListener("click", event => {
        console.log(1)
        switchBodyHTML();
    }, true);
    
    window.addEventListener("click", event => {
        console.log(2)
        switchBodyHTML();
    });
    
    window.addEventListener("keydown", event => {
        if (event.key === "6") document.querySelector('#showObject').click()
        if (event.key === "8") document.querySelector('#showOverlay').click()
        
        if (event.key === "7") document.querySelector("div.head.ed_head").click();
        if (event.key === "y") document.querySelector("div.armR.ed_leftarm").click();
        if (event.key === "j") document.querySelector("div.body.ed_body").click();
        if (event.key === "i") document.querySelector("div.armL.ed_leftarm").click();
        if (event.key === "h") document.querySelector("div.legL.ed_leg_left").click();
        if (event.key === "k") document.querySelector("div.legR.ed_leg_right").click();
        
        // TODO: after using the above keys, have it click back to the original option
        if (["u", "r", "z", "x", "q", "w"].includes(event.key)) document.querySelectorAll(".active").forEach(ele => ele.classList.remove("active"));
        if (event.key === "u") document.querySelector('#undo').className += " active";
        if (event.key === "r") document.querySelector('#redo').className += " active";
        if (event.key === "z") document.querySelector('#darker').className += " active";
        if (event.key === "x") document.querySelector('#lighter').className += " active";
        if (event.key === "q") document.querySelector('#zoom-in').className += " active";
        if (event.key === "w") document.querySelector('#zoom-out').className += " active";
    }, true);
    
    document.querySelector(".editor-heading").textContent += " (Active)"
}
