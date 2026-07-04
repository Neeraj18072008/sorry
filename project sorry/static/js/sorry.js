// ======================================
// ELEMENTS
// ======================================

const letterBtn = document.getElementById("letterBtn");
const music = document.getElementById("bgMusic");


// ======================================
// PLAY MUSIC
// ======================================

function startMusic() {

    if (!music) return;

    music.volume = 0.35;

    music.play().catch(() => {
        console.log("Music will start after user interaction.");
    });

}

// Browser requires interaction
document.body.addEventListener("click", startMusic, { once: true });


// ======================================
// LETTER BUTTON
// ======================================

letterBtn.addEventListener("click", function () {

    letterBtn.innerHTML = "Opening Letter ❤️";

    document.body.style.transition = "0.8s ease";

    document.body.style.opacity = "0";

    setTimeout(() => {

        // Flask Route
        window.location.href = "/letter";

        // OR if using HTML files only:
        // window.location.href = "letter.html";

    }, 800);

});


// ======================================
// HEART EFFECT
// ======================================

document.body.addEventListener("click", function (e) {

    createHeart(e.clientX, e.clientY);

});

function createHeart(x, y) {

    const heart = document.createElement("span");

    heart.innerHTML = "❤";

    heart.style.position = "fixed";

    heart.style.left = x + "px";

    heart.style.top = y + "px";

    heart.style.transform = "translate(-50%, -50%)";

    heart.style.fontSize = "20px";

    heart.style.color = "#ff6b9c";

    heart.style.pointerEvents = "none";

    heart.style.zIndex = "9999";

    heart.style.animation = "heartFloat 1s ease forwards";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 1000);

}


// ======================================
// HEART ANIMATION
// ======================================

const style = document.createElement("style");

style.innerHTML = `

@keyframes heartFloat{

0%{

opacity:1;

transform:translate(-50%,-50%) scale(1);

}

100%{

opacity:0;

transform:translate(-50%,-150%) scale(1.6);

}

}

`;

document.head.appendChild(style);