// ======================================
// ELEMENTS
// ======================================

const yesBtn = document.getElementById("yesBtn");
const thinkBtn = document.getElementById("thinkBtn");

const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupText = document.getElementById("popupText");

const music = document.getElementById("bgMusic");


// ======================================
// PLAY MUSIC
// ======================================

function playMusic(){

    if(!music) return;

    music.volume = 0.35;

    music.play().catch(()=>{});

}

document.body.addEventListener("click",playMusic,{once:true});


// ======================================
// YES BUTTON
// ======================================

yesBtn.addEventListener("click",()=>{

    popup.classList.remove("hidden");

    popupTitle.innerHTML="❤️ Thank You ❤️";

    popupText.innerHTML=`
    Thank you for reading everything.

    <br><br>

    I promise I'll keep trying
    to become a better person
    every single day.

    <br><br>

    Thank you for giving me
    another chance. 🌸
    `;

    celebration();

});


// ======================================
// THINK BUTTON
// ======================================

thinkBtn.addEventListener("click",()=>{

    popup.classList.remove("hidden");

    popupTitle.innerHTML="🌸 Take Your Time";

    popupText.innerHTML=`
    That's completely okay.

    <br><br>

    Thank you for reading everything.

    <br><br>

    Whatever you decide,

    I truly appreciate
    the time you spent here.

    ❤️
    `;

});


// ======================================
// CLOSE POPUP
// ======================================

popup.addEventListener("click",()=>{

    popup.classList.add("hidden");

});


// ======================================
// CELEBRATION
// ======================================

function celebration(){

    for(let i=0;i<45;i++){

        setTimeout(()=>{

            createHeart();

            createPetal();

        },i*80);

    }

}


// ======================================
// HEARTS
// ======================================

function createHeart(){

    const heart=document.createElement("div");

    heart.className="floating-heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*window.innerWidth+"px";

    heart.style.top=(window.innerHeight+30)+"px";

    heart.style.fontSize=(18+Math.random()*18)+"px";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },2200);

}


// ======================================
// PETALS
// ======================================

function createPetal(){

    const petal=document.createElement("div");

    petal.className="petal";

    petal.innerHTML="🌸";

    petal.style.left=Math.random()*window.innerWidth+"px";

    petal.style.animationDuration=(4+Math.random()*3)+"s";

    petal.style.fontSize=(18+Math.random()*12)+"px";

    document.body.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },7000);

}


// ======================================
// PAGE FADE
// ======================================

window.addEventListener("load",()=>{

    document.body.style.opacity="0";

    document.body.style.transition=".8s";
    
    document.querySelector(".final-card").style.filter = "blur(6px)";

    document.querySelector(".final-card").style.filter = "blur(0)";

    setTimeout(()=>{

        document.body.style.opacity="1";

    },100);

});