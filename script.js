// ===== BIRTHDAY SETTINGS =====
const birthdayMonth = 8;   // August
const birthdayDay = 26;

// ===== DAILY MESSAGES =====
const messages = {
    30: "Only one month left! ❤️",
    20: "You make every day beautiful. 💕",
    15: "Every heartbeat whispers your name. ❤️",
    10: "Just a few more days... 🌹",
    7: "One week left! 🎉",
    5: "You're my greatest blessing. 💖",
    3: "Three days left! ✨",
    2: "Tomorrow feels so close! 🥰",
    1: "Tomorrow is your special day! 🎂",
    0: "🎉 Happy Birthday My Love! ❤️"
};

// ===== COUNTDOWN =====
function getBirthday() {
    const now = new Date();
    let target = new Date(now.getFullYear(), birthdayMonth - 1, birthdayDay);

    if (target < now) {
        target.setFullYear(now.getFullYear() + 1);
    }

    return target;
}

const target = getBirthday();

function updateCountdown() {

    const now = new Date();
    const diff = target - now;

    if (diff <= 0) {
        document.getElementById("dailyMessage").innerHTML =
            "🎂 Happy Birthday My Love ❤️";
        return;
    }

    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff/(1000*60*60)) % 24);
    const minutes = Math.floor((diff/(1000*60)) % 60);
    const seconds = Math.floor((diff/1000) % 60);

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

    let text = "Every second brings me closer to you ❤️";

    Object.keys(messages).forEach(key=>{
        if(days <= key){
            text = messages[key];
        }
    });

    document.getElementById("dailyMessage").innerHTML = text;
}

setInterval(updateCountdown,1000);
updateCountdown();

// ===== LOADER =====
window.onload=function(){

setTimeout(()=>{

document.getElementById("loader").style.display="none";

},2000);

}

// ===== FLOATING HEARTS =====

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML=["❤️","💖","💕","💝"][Math.floor(Math.random()*4)];

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.animationDuration=(4+Math.random()*3)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},7000);

}

setInterval(createHeart,300);

// ===== MUSIC =====

const music=document.getElementById("music");

const btn=document.getElementById("musicBtn");

let playing=false;

btn.onclick=function(){

if(!playing){

music.play();

btn.innerHTML="⏸ Pause Music";

playing=true;

}else{

music.pause();

btn.innerHTML="🎵 Play Music";

playing=false;

}

}

// ===== HEART BUTTON =====

document.getElementById("heartBtn").onclick=function(){

alert("❤️ I Love You Forever ❤️");

}
// ===== AUTO PHOTO SLIDESHOW =====
const slides = document.querySelectorAll(".slider img");
let currentSlide = 0;

function showSlide() {
    if (slides.length === 0) return;

    slides.forEach(img => {
        img.style.display = "none";
    });

    slides[currentSlide].style.display = "block";
    currentSlide = (currentSlide + 1) % slides.length;
}

showSlide();
setInterval(showSlide, 3000);

// ===== TYPEWRITER LOVE LETTER =====
const letter = `My Dearest Love ❤️

Every moment with you is a beautiful memory.

Your smile brightens my darkest days.

Thank you for being my happiness,
my peace,
and my forever.

Happy Birthday My Princess ❤️`;

const letterBox = document.getElementById("loveLetter");

if (letterBox) {
    letterBox.innerHTML = "";
    let i = 0;

    function typeWriter() {
        if (i < letter.length) {
            letterBox.innerHTML += letter.charAt(i);
            i++;
            setTimeout(typeWriter, 40);
        }
    }

    typeWriter();
}

// ===== SPARKLE EFFECT =====
function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.innerHTML = "✨";

    sparkle.style.position = "fixed";
    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";
    sparkle.style.fontSize = "20px";
    sparkle.style.pointerEvents = "none";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 1500);

}

setInterval(createSparkle, 500);

// ===== OPEN HEART SURPRISE =====
const heartBtn = document.getElementById("heartBtn");

if (heartBtn) {

    heartBtn.addEventListener("click", () => {

        alert("❤️ You are the best thing that has ever happened to me.\n\nI Love You Forever ❤️");

    });


}
// Birthday Popup

function closePopup(){

document.getElementById("birthdayPopup").style.display="none";

}

// Show popup on birthday

const today=new Date();

if(today.getMonth()+1===8 && today.getDate()===26){

document.getElementById("birthdayPopup").style.display="flex";

}

// Falling Roses

function createRose(){

const rose=document.createElement("div");

rose.innerHTML="🌹";

rose.style.position="fixed";

rose.style.left=Math.random()*100+"vw";

rose.style.top="-50px";

rose.style.fontSize="30px";

rose.style.transition="6s linear";

document.body.appendChild(rose);

setTimeout(()=>{

rose.style.top="110vh";

},100);

setTimeout(()=>{

rose.remove();

},6500);

}

setInterval(createRose,800);

// Simple Firework

function firework(){

const f=document.createElement("div");

f.innerHTML="🎆";

f.style.position="fixed";

f.style.left=Math.random()*100+"vw";

f.style.top=Math.random()*80+"vh";

f.style.fontSize="60px";

document.body.appendChild(f);

setTimeout(()=>{

f.remove();

},1000);

}

if(today.getMonth()+1===8 && today.getDate()===26){

setInterval(firework,700);

}