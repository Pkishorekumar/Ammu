
/* ==================================
   PERSONALIZATION
================================== */

// CHANGE THE NAME HERE
const birthdayName = "Beautiful Soul!";

// CHANGE THE BIRTHDAY MESSAGE IN THE HTML ABOVE

document.getElementById("personName").textContent = birthdayName;
/* ==================================
   Song
================================== */

// const music = document.getElementById("bgMusic");

// window.addEventListener("load", () => {
//    music.volume = 0.7;

//    music.play().catch(() => {
//       document.addEventListener("click", function startMusic() {
//          music.play();
//          document.removeEventListener("click", startMusic);
//       }, { once: true});
//    });
// });

document.addEventListener("DOMContentLoaded", function () {
  const enterBtn = document.getElementById("enterBtn");
  const welcomeScreen = document.getElementById("welcomeScreen");
  const bgMusic = document.getElementById("bgMusic");

  if (!enterBtn || !welcomeScreen || !bgMusic) return;

  enterBtn.addEventListener("click", async function () {
    try {
      await bgMusic.play();
    } catch (error) {
      console.log("Music playback error:", error);
    }

    welcomeScreen.style.transition = "opacity 1s ease";
    welcomeScreen.style.opacity = "0";

    setTimeout(() => {
      welcomeScreen.style.display = "none";
    }, 1000);
  });
});



/* ==================================
   INTRO ANIMATION
================================== */

function enterWebsite() {

    document.getElementById("intro").classList.add("hidden");

    document.getElementById("page").classList.add("visible");

    createBalloons();
    celebration(100);

}


/* ==================================
   STARS
================================== */

const stars = document.getElementById("stars");

for (let i = 0; i < 90; i++) {

    const star = document.createElement("span");

    star.className = "star";
    star.textContent = "✦";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.fontSize = (5 + Math.random() * 12) + "px";
    star.style.animationDelay = Math.random() * 4 + "s";

    stars.appendChild(star);

}


/* ==================================
   FLOATING BALLOONS
================================== */

function createBalloons() {

    const colors = [
        "#ff65aa", "#ffd166", "#8e72ff",
        "#54e5d5", "#ff8a65", "#d58cff"
    ];

    for (let i = 0; i < 22; i++) {

        const balloon = document.createElement("div");

        balloon.className = "balloon";

        balloon.style.left = Math.random() * 100 + "vw";

        balloon.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        balloon.style.animationDuration =
            (10 + Math.random() * 12) + "s";

        balloon.style.animationDelay =
            Math.random() * 10 + "s";

        document.body.appendChild(balloon);

    }

}


/* ==================================
   CONFETTI
================================== */

function celebration(amount = 150) {

    const layer = document.getElementById("confettiLayer");

    const colors = [
        "#ff65aa", "#ffd166", "#8e72ff",
        "#54e5d5", "#ffffff", "#ff8a65"
    ];

    for (let i = 0; i < amount; i++) {

        const piece = document.createElement("div");

        piece.style.position = "absolute";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.top = "-20px";
        piece.style.width = "9px";
        piece.style.height = "14px";

        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.borderRadius =
            Math.random() > .5 ? "50%" : "2px";

        const duration = 2 + Math.random() * 4;

        piece.animate([
            { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            { transform: `translateY(${window.innerHeight + 80}px) rotate(900deg)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            easing: "linear"
        });

        layer.appendChild(piece);

        setTimeout(() => piece.remove(), duration * 1000 + 100);

    }

}


/* ==================================
   BLOW THE CANDLES
================================== */

function blowCandles() {

    const cake = document.getElementById("cake");

    cake.classList.add("blown");

    celebration(180);

}


/* ==================================
   GIFT BOX
================================== */

let giftOpened = false;

function openGift() {

    if (giftOpened) return;

    giftOpened = true;

    const gift = document.getElementById("gift");
    const surprise = document.getElementById("surprise");

    gift.textContent = "💝";

    surprise.classList.add("show");

    celebration(220);

    surprise.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* ==================================
   SCROLL REVEAL
================================== */

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

        }

    });

}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(section => {

    observer.observe(section);

});


/* ==================================
   BACKGROUND MUSIC
   ORIGINAL GENERATED MELODY
================================== */
/*
        let audioContext = null;
        let musicInterval = null;
        let musicOn = false;
        let note = 0;
 
        const melody = [
            392, 392, 440, 392, 523, 494,
            392, 392, 440, 392, 587, 523,
            392, 392, 784, 659, 523, 494, 440,
            698, 698, 659, 523, 587, 523
        ];
 
        function playNote(freq) {
 
            if (!audioContext) return;
 
            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();
 
            oscillator.type = "sine";
            oscillator.frequency.value = freq;
 
            gain.gain.setValueAtTime(0.001, audioContext.currentTime);
 
            gain.gain.exponentialRampToValueAtTime(
                .1, audioContext.currentTime + .04
            );
 
            gain.gain.exponentialRampToValueAtTime(
                .001, audioContext.currentTime + .4
            );
 
            oscillator.connect(gain);
            gain.connect(audioContext.destination);
 
            oscillator.start();
            oscillator.stop(audioContext.currentTime + .45);
 
        }
 
        async function toggleMusic() {
 
            if (!audioContext) {
 
                audioContext = new (
                    window.AudioContext ||
                    window.webkitAudioContext
                )();
 
            }
 
            if (audioContext.state === "suspended") {
                await audioContext.resume();
            }
 
            musicOn = !musicOn;
 
            document.getElementById("musicBtn").textContent =
                musicOn ? "🔊 Music ON" : "🎵 Music OFF";
 
            if (musicOn) {
 
                playNote(melody[note]);
                note = (note + 1) % melody.length;
 
                musicInterval = setInterval(() => {
 
                    if (!musicOn) return;
 
                    playNote(melody[note]);
 
                    note = (note + 1) % melody.length;
 
                }, 450);
 
            } else {
 
                clearInterval(musicInterval);
 
            }
 
        }
          */
