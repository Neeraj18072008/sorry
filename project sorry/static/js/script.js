// ======================================
// Floating Hearts Generator
// ======================================

const body = document.body;

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤";

    heart.className = "floating-heart";

    heart.style.left = Math.random() * window.innerWidth + "px";

    heart.style.fontSize = (10 + Math.random() * 20) + "px";

    heart.style.animationDuration = (6 + Math.random() * 6) + "s";

    body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    },12000);

}

setInterval(createHeart,900);


// ======================================
// Button Click Animation
// ======================================

const btn = document.querySelector("button");

btn.addEventListener("click",(e)=>{

    btn.style.transform="scale(.95)";

    setTimeout(()=>{

        btn.style.transform="scale(1.05)";

    },120);

});


// ======================================
// Card Fade In
// ======================================

window.onload=()=>{

    const card=document.querySelector(".card");

    card.style.opacity="0";

    card.style.transform="translateY(40px)";

    setTimeout(()=>{

        card.style.transition="1.2s";

        card.style.opacity="1";

        card.style.transform="translateY(0px)";

    },200);

};


// ======================================
// Mouse Glow Effect
// ======================================

document.addEventListener("mousemove",(e)=>{

    const glow=document.createElement("div");

    glow.className="cursor-glow";

    glow.style.left=e.pageX+"px";

    glow.style.top=e.pageY+"px";

    body.appendChild(glow);

    setTimeout(()=>{

        glow.remove();

    },600);

});