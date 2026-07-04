// ==========================================
// ELEMENTS
// ==========================================

const music = document.getElementById("bgMusic");
const giftBtn = document.getElementById("giftBtn");
const memories = document.querySelectorAll(".memory");
const photos = document.querySelectorAll(".photo");


// ==========================================
// PLAY MUSIC
// ==========================================

function playMusic() {

    if (!music) return;

    music.volume = 0.35;

    music.play().catch(() => {});

}

document.body.addEventListener("click", playMusic, { once: true });


// ==========================================
// SCROLL REVEAL
// ==========================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

},{
    threshold:0.25
});

memories.forEach(memory => {

    memory.style.opacity = "0";
    memory.style.transform = "translateY(50px)";
    memory.style.transition = "0.8s ease";

    observer.observe(memory);

});


// ==========================================
// PHOTO CLICK EFFECT
// ==========================================

photos.forEach(photo => {

    photo.addEventListener("click", () => {

        photo.classList.toggle("zoom");

    });

});


// ==========================================
// BUTTON
// ==========================================

giftBtn.addEventListener("click", () => {

    giftBtn.innerHTML = "Opening Gifts... 🎁";

    document.body.style.transition = ".8s";
    document.body.style.opacity = "0";

    setTimeout(() => {

        // Flask Route
        window.location.href = "/final";

        // HTML only:
        // window.location.href = "gifts.html";

    },800);

});


// ==========================================
// HEART EFFECT
// ==========================================

document.body.addEventListener("click", function(e){

    createHeart(e.clientX,e.clientY);

});

function createHeart(x,y){

    const heart=document.createElement("div");

    heart.innerHTML="❤";

    heart.className="floating-heart";

    heart.style.left=x+"px";

    heart.style.top=y+"px";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },1200);

}


// ==========================================
// HEART STYLE
// ==========================================

const style=document.createElement("style");

style.innerHTML=`

.floating-heart{

position:fixed;

pointer-events:none;

font-size:20px;

color:#ff6b9c;

z-index:9999;

animation:heartFloat 1.2s ease forwards;

transform:translate(-50%,-50%);

}

@keyframes heartFloat{

0%{

opacity:1;

transform:translate(-50%,-50%) scale(1);

}

100%{

opacity:0;

transform:translate(-50%,-170%) scale(1.8);

}

}

/* Photo Zoom */

.photo{

cursor:pointer;

}

.photo.zoom{

transform:scale(1.08) rotate(0deg);

z-index:10;

transition:.4s ease;

}

`;

document.head.appendChild(style);