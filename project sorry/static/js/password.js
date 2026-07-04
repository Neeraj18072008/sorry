// ==========================================
// PASSWORD SETTINGS
// ==========================================

const PASSWORD = "1820"; // <-- Change your password here

let enteredPassword = "";

// ==========================================
// ELEMENTS
// ==========================================

const dots = document.querySelectorAll(".dot");
const keys = document.querySelectorAll(".key");

const deleteBtn = document.getElementById("deleteBtn");
const heartBtn = document.getElementById("heartBtn");

const message = document.getElementById("message");
const glassCard = document.getElementById("glassCard");

const passwordInput = document.getElementById("passwordInput");
const unlockForm = document.getElementById("unlockForm");

// ==========================================
// UPDATE DOTS
// ==========================================

function updateDots() {

    dots.forEach((dot, index) => {

        dot.classList.remove("active");

        if (index < enteredPassword.length) {
            dot.classList.add("active");
        }

    });

}

// ==========================================
// NUMBER BUTTONS
// ==========================================

keys.forEach(key => {

    key.addEventListener("click", () => {

        if (enteredPassword.length >= 4) return;

        enteredPassword += key.dataset.value;

        updateDots();

        buttonPop(key);

        if (enteredPassword.length === 4) {
            setTimeout(checkPassword, 250);
        }

    });

});

// ==========================================
// DELETE
// ==========================================

deleteBtn.addEventListener("click", () => {

    enteredPassword = enteredPassword.slice(0, -1);

    updateDots();

    buttonPop(deleteBtn);

});

// ==========================================
// CHECK PASSWORD
// ==========================================

function checkPassword() {

    if (enteredPassword === PASSWORD) {

        message.style.color = "#8dffb1";
        message.innerHTML = "Unlocked ❤️";

        passwordInput.value = enteredPassword;

        glassCard.style.transition = "0.8s";

        glassCard.style.transform = "scale(.92)";
        glassCard.style.opacity = "0";

        setTimeout(() => {

            unlockForm.submit();

        }, 800);

    }

    else {

        message.style.color = "#ffd3df";
        message.innerHTML = "Hmm... that's not the right passcode ❤️";

        glassCard.classList.add("shake");

        if (navigator.vibrate) {
            navigator.vibrate(150);
        }

        setTimeout(() => {

            glassCard.classList.remove("shake");

            enteredPassword = "";

            updateDots();

        }, 500);

    }

}

// ==========================================
// BUTTON POP
// ==========================================

function buttonPop(button){

    button.style.transform="scale(.90)";

    setTimeout(()=>{

        button.style.transform="scale(1)";

    },120);

}

// ==========================================
// FLOATING HEARTS
// ==========================================

const particles=document.getElementById("particles");

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    const hearts=["❤️","💕","💖","💗"];

    heart.innerHTML=hearts[Math.floor(Math.random()*hearts.length)];

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(12+Math.random()*18)+"px";

    heart.style.animationDuration=(6+Math.random()*5)+"s";

    particles.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },11000);

}

setInterval(createHeart,900);

// ==========================================
// PARTICLES
// ==========================================

function createParticle(){

    const p=document.createElement("div");

    p.className="particle";

    p.style.left=Math.random()*100+"vw";

    p.style.animationDuration=(10+Math.random()*10)+"s";

    p.style.opacity=Math.random();

    particles.appendChild(p);

    setTimeout(()=>{

        p.remove();

    },20000);

}

setInterval(createParticle,350);

// ==========================================
// ENTER KEY SUPPORT
// ==========================================

document.addEventListener("keydown",(e)=>{

    if(!isNaN(e.key)){

        if(enteredPassword.length<4){

            enteredPassword+=e.key;

            updateDots();

            if(enteredPassword.length===4){

                setTimeout(checkPassword,200);

            }

        }

    }

    if(e.key==="Backspace"){

        enteredPassword=enteredPassword.slice(0,-1);

        updateDots();

    }

});

// ==========================================
// PAGE LOAD
// ==========================================

window.addEventListener("load",()=>{

    glassCard.style.opacity="0";

    glassCard.style.transform="translateY(40px)";

    setTimeout(()=>{

        glassCard.style.transition="1s";

        glassCard.style.opacity="1";

        glassCard.style.transform="translateY(0)";

    },150);

});