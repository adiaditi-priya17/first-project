/* ==========================================================================
   💖 SCRAPBOOK INTERACTIVITY - ENGINEERED WITH LOVE BY YOUR CHILD
   ========================================================================== */

// ==========================================================================
// 🔒 1. PRIVACY & SECURITY VARIABLES (EASY TO CUSTOMIZE!)
// ==========================================================================

// This is the family password to unlock the site. 
// Change it to whatever you like! (Keep it simple for Baba & Maa)
const FAMILY_PASSWORD = "0206"; // 2nd June (DDMM)

// OPTIONAL: Premium Feature simulation - Set to 'true' to make the password 
// only valid for a single session. Once entered, the browser remembers it!
const REMEMBER_PASSWORD_LOCALLY = true;

// ==========================================================================
// 🎵 2. AUDIO & MUSIC SYSTEM (WITH WEB AUDIO SYNTHESIZER FALLBACK!)
// ==========================================================================

const bgMusic = document.getElementById("bg-music");
let audioContext = null;
let synthIntervalId = null;

/**
 * Play music. If "music.mp3" is missing, this triggers an engineering-student
 * miracle: it synthesizes a sweet retro music-box style romantic chime sequence
 * dynamically in the browser using the Web Audio API!
 */
function playRomanticMusic() {
    bgMusic.play()
        .then(() => {
            console.log("[AUDIO] Playing custom instrumental music successfully!");
        })
        .catch(err => {
            console.warn("[AUDIO] Custom music file not found or blocked. Initializing Web Audio Synth fallback...", err);
            // Browser autoplays are sometimes blocked until a user interaction, which we have here!
            startWebAudioSynthesizer();
        });
}

/**
 * Web Audio Synthesizer: Generates a sweet, gentle chiptune romantic melody
 * (arpeggios of Cmaj7 - Fmaj7 - Am7 - G) to simulate cozy romantic vibes.
 */
function startWebAudioSynthesizer() {
    try {
        // Create context
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioContext = new AudioContextClass();
        
        // Sweet music-box melody notes (frequencies in Hz)
        // Cmaj7 chord arpeggio, Fmaj7 arpeggio, Am arpeggio, G arpeggio
        const melody = [
            261.63, 329.63, 392.00, 493.88, // C4, E4, G4, B4 (Cmaj7)
            349.23, 440.00, 523.25, 659.25, // F4, A4, C5, E5 (Fmaj7)
            220.00, 329.63, 440.00, 523.25, // A3, E4, A4, C5 (Am)
            196.00, 293.66, 392.00, 493.88  // G3, D4, G4, B4 (G)
        ];
        
        let noteIndex = 0;
        let tempo = 300; // time in ms between notes (gentle, relaxing)

        function playNextNote() {
            if (!audioContext || audioContext.state === "closed") return;

            const osc = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            osc.connect(gainNode);
            gainNode.connect(audioContext.destination);

            // Sine wave for that clean, music-box bell chime sound
            osc.type = "sine";
            
            const baseFreq = melody[noteIndex % melody.length];
            // Play melody at base frequency, occasionally adding cute high octaves
            const playFreq = (noteIndex % 7 === 0) ? baseFreq * 2 : baseFreq;
            
            osc.frequency.setValueAtTime(playFreq, audioContext.currentTime);

            // Adorable soft envelope: instantaneous attack, smooth long decay
            gainNode.gain.setValueAtTime(0, audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.12, audioContext.currentTime + 0.05); // low volume so it's sweet
            gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 1.2);

            osc.start();
            osc.stop(audioContext.currentTime + 1.3);

            noteIndex++;
        }

        // Loop the melody
        synthIntervalId = setInterval(playNextNote, tempo);
        console.log("[SYNTH] Romantic music box synth initialized successfully!");
    } catch (e) {
        console.error("[SYNTH] Web Audio API failed to load", e);
    }
}

/**
 * Stops Web Audio synth if we navigate or close.
 */
function stopWebAudioSynthesizer() {
    if (synthIntervalId) {
        clearInterval(synthIntervalId);
    }
    if (audioContext) {
        audioContext.close();
    }
}

// ==========================================================================
// 🌸 3. WELCOME SCREEN GATE (DIRECT ENTRANCE)
// ==========================================================================

const welcomeScreen = document.getElementById("welcome-screen");
const mainDashboard = document.getElementById("main-dashboard");
const startBtn = document.getElementById("start-btn");

startBtn.addEventListener("click", () => {
    // 1. Play background music (or synthesized romantic melody)
    playRomanticMusic();
    
    // 2. Transition screens
    welcomeScreen.classList.add("hide");
    setTimeout(() => {
        welcomeScreen.style.display = "none";
        mainDashboard.classList.remove("hide");
        mainDashboard.classList.add("active");
        
        // 3. Kick off continuous heart rendering
        startHeartSpawns();

        // 4. Fire the Typewriter Letter Card
        triggerTypewriter();
    }, 800);
});

// ==========================================================================
// ✍️ 4. TYPEWRITER ANIVERSARY CARD SYSTEM
// ==========================================================================

const typewriterEl = document.getElementById("typewriter-text");

// Highly touching, bilingual message card (English & Hindi) - Written by a loving daughter!
const loveLetterText = 
    `You both are my biggest blessing. 💖\n` +
    `आप दोनों मेरे जीवन के सबसे बड़े आशीर्वाद हैं।\n\n` +
    `Thank you for giving me so much love, care, and happiness. ✨\n` +
    `इतना प्यार, देखभाल और खुशियां देने के लिए बहुत-बहुत धन्यवाद।\n\n` +
    `I love you both so much! 😘💖\n` +
    `मैं आप दोनों से बहुत प्यार करती हूँ!`;

function triggerTypewriter() {
    let index = 0;
    typewriterEl.innerHTML = ""; // Clear
    
    function type() {
        if (index < loveLetterText.length) {
            const char = loveLetterText.charAt(index);
            if (char === "\n") {
                typewriterEl.innerHTML += "<br>";
            } else {
                typewriterEl.innerHTML += char;
            }
            index++;
            
            // Slightly random delay to look human/handwritten!
            setTimeout(type, 45 + Math.random() * 40);
        } else {
            // Remove the blinking typing cursor line once typing is completed
            typewriterEl.style.borderRight = "none";
        }
    }
    
    // Start typing after a short delay
    setTimeout(type, 500);
}

// ==========================================================================
// ❤️ 6. FLOATING HEARTS GENERATOR
// ==========================================================================

const heartsContainer = document.getElementById("hearts-container");
let heartSpawnInterval = 800; // spawn a heart every 800ms by default
let heartSpawnTimer = null;
let maxHeartScale = 1.5; // standard scaling

const heartCharacters = ["❤️", "💖", "🌸", "✨", "💕", "💛"];

function spawnSingleHeart() {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    
    // Pick random heart doodle symbol
    heart.innerText = heartCharacters[Math.floor(Math.random() * heartCharacters.length)];
    
    // Random positioning at bottom
    heart.style.left = Math.random() * 100 + "vw";
    
    // Cute variation physics
    const duration = 4 + Math.random() * 4; // 4s to 8s travel time
    const drift = -150 + Math.random() * 300; // drift left or right in px
    const rotation = -90 + Math.random() * 180; // spin angle
    const scale = (0.5 + Math.random() * maxHeartScale).toFixed(1);
    
    // CSS custom properties for keyframes
    heart.style.setProperty("--duration", duration + "s");
    heart.style.setProperty("--drift", drift + "px");
    heart.style.setProperty("--rot", rotation + "deg");
    heart.style.setProperty("--s", scale);
    
    heartsContainer.appendChild(heart);
    
    // Autocleanup after animation finishes
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

function startHeartSpawns() {
    if (heartSpawnTimer) clearInterval(heartSpawnTimer);
    heartSpawnTimer = setInterval(spawnSingleHeart, heartSpawnInterval);
}

// ==========================================================================
// 💝 7. APPRECIATION DIAL INTERACTION (SLIDER SURPRISES)
// ==========================================================================

const loveSlider = document.getElementById("love-slider");
const sliderValueDisplay = document.getElementById("slider-value");

loveSlider.addEventListener("input", (e) => {
    const val = e.target.value;
    
    // Display value (goes up to Infinity if dragged to max!)
    if (val >= 990) {
        sliderValueDisplay.innerHTML = "∞%";
        
        // 🌟 CUTE SURPRISE: Trigger a rapid heart burst & confetti shower at max!
        heartSpawnInterval = 80;
        maxHeartScale = 3.8;
        startHeartSpawns();
        
        // Spawn immediate burst of hearts
        for (let i = 0; i < 20; i++) {
            setTimeout(spawnSingleHeart, i * 40);
        }
        
        // Trigger a gentle confetti blast to celebrate their infinite love!
        launchConfettiBlast(3000);
    } else {
        sliderValueDisplay.innerHTML = val + "%";
        // Map slider value back to spawn speed (100% is 800ms, 900% is 150ms)
        heartSpawnInterval = Math.max(100, 800 - (val - 100) * 0.8);
        maxHeartScale = 1.5 + (val - 100) / 400;
        startHeartSpawns();
    }
});

// ==========================================================================
// 🎉 8. CANVAS CONFETTI SYSTEM
// ==========================================================================

const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");

let confettiActive = false;
let confettiParticles = [];
const confettiColors = ["#ff6f91", "#ff9671", "#ffc75f", "#f9f7f1", "#2ec4b6", "#ff80ab", "#b3e5fc"];

// Resize canvas properly
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Confetti {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height - 20; // spawn slightly above
        this.size = 10 + Math.random() * 12;
        this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        this.speedY = 3 + Math.random() * 5;
        this.speedX = -2 + Math.random() * 4;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = -3 + Math.random() * 6;
        
        // 50% chance of being a heart shape!
        this.shape = Math.random() > 0.5 ? "heart" : "circle";
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;
        
        // Sway wind effect
        this.speedX += Math.sin(this.y / 30) * 0.05;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        
        if (this.shape === "heart") {
            // Draw a cute simple vector heart on canvas
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(-this.size/2, -this.size/2, -this.size, 0, 0, this.size);
            ctx.bezierCurveTo(this.size, 0, this.size/2, -this.size/2, 0, 0);
            ctx.closePath();
            ctx.fill();
        } else {
            // Draw a circle confetti piece
            ctx.beginPath();
            ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}

// Confetti loops
let animationFrameId = null;

function animateConfetti() {
    if (!confettiActive && confettiParticles.length === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        cancelAnimationFrame(animationFrameId);
        return;
    }
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Spawn particles if active
    if (confettiActive && confettiParticles.length < 150) {
        confettiParticles.push(new Confetti());
    }
    
    // Update and draw
    for (let i = confettiParticles.length - 1; i >= 0; i--) {
        const p = confettiParticles[i];
        p.update();
        p.draw();
        
        // Remove if off screen
        if (p.y > canvas.height + 20) {
            confettiParticles.splice(i, 1);
        }
    }
    
    animationFrameId = requestAnimationFrame(animateConfetti);
}

function launchConfettiBlast(durationMs = 4000) {
    confettiActive = true;
    animateConfetti();
    
    // Stop spawning after duration but let existing particles finish falling
    setTimeout(() => {
        confettiActive = false;
    }, durationMs);
}

// ==========================================================================
// 🎁 9. SURPRISE BUTTON & POPUP SECRET LETTER CARD
// ==========================================================================

const surpriseBtn = document.getElementById("surprise-btn");
const surpriseModal = document.getElementById("surprise-modal");
const closeModal = document.querySelector(".close-modal");
const closeModalBtn = document.getElementById("close-modal-btn");

surpriseBtn.addEventListener("click", () => {
    // 1. Launch a massive, beautiful confetti blast!
    launchConfettiBlast(6000);
    
    // 2. Show the beautiful digital diary letter popup
    surpriseModal.classList.remove("hidden");
});

// Close modal handlers
closeModal.addEventListener("click", closeLetter);
closeModalBtn.addEventListener("click", closeLetter);
window.addEventListener("click", (e) => {
    if (e.target === surpriseModal) {
        closeLetter();
    }
});

function closeLetter() {
    surpriseModal.classList.add("hidden");
    // Extra mini-blast as they close
    launchConfettiBlast(1500);
}
