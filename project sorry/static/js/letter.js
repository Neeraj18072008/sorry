// ==========================================
// ELEMENTS
// ==========================================

const nextBtn = document.getElementById("nextBtn");
const flowers = document.getElementById("flowers");
const music = document.getElementById("bgMusic");
const letterText = document.getElementById("letterText");

// ==========================================
// PLAY MUSIC
// ==========================================

function playMusic(){

    if(!music) return;

    music.volume = 0.35;

    music.play().catch(()=>{});

}

document.body.addEventListener("click",playMusic,{once:true});


// ==========================================
// TYPEWRITER EFFECT
// ==========================================

const originalText = letterText.innerHTML;

letterText.innerHTML = "";

let index = 0;

function typeWriter(){

    if(index < originalText.length){

        letterText.innerHTML += originalText.charAt(index);

        index++;

        setTimeout(typeWriter,18);

    }

}

window.addEventListener("load",()=>{

    setTimeout(typeWriter,500);

});


// ==========================================
// FLOWER PETALS
// ==========================================

const petals = ["🌸","🌺","🌼"];

function createFlower(){

    const flower = document.createElement("div");

    flower.className = "petal";

    flower.innerHTML = petals[Math.floor(Math.random()*petals.length)];

    flower.style.left = Math.random()*100 + "vw";

    flower.style.animationDuration =
    (6 + Math.random()*5) + "s";

    flower.style.fontSize =
    (20 + Math.random()*18) + "px";

    flowers.appendChild(flower);

    setTimeout(()=>{

        flower.remove();

    },11000);

}

setInterval(createFlower,700);


// ==========================================
// FLOATING HEARTS
// ==========================================

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    const hearts=["❤️","🤍","💕","💖"];

    heart.innerHTML =
    hearts[Math.floor(Math.random()*hearts.length)];

    heart.style.left =
    Math.random()*100 + "vw";

    heart.style.fontSize =
    (18+Math.random()*18)+"px";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },6500);

}

setInterval(createHeart,1800);


// ==========================================
// PAGE TRANSITION
// ==========================================

nextBtn.addEventListener("click",()=>{

    nextBtn.innerHTML = "Opening Memory Book... 📖";

    document.body.style.transition = ".8s";

    document.body.style.opacity = "0";

    setTimeout(()=>{

        window.location.href="/memories";

    },800);

});


// ==========================================
// PAGE FADE
// ==========================================

document.body.style.opacity = "0";

window.onload = ()=>{

    document.body.style.transition = ".8s";

    document.body.style.opacity = "1";

};