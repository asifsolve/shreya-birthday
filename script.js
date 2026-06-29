/* ============================================
   BIRTHDAY SURPRISE — script.js
   For Shreya 🌸
   ============================================ */

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');
let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Smooth trail
function animateTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  cursorTrail.style.left = trailX + 'px';
  cursorTrail.style.top  = trailY + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();

/* ============================================================
   FLOATING BACKGROUND DECORATIONS
   ============================================================ */
const DECORATIONS = ['✨','💖','🌸','⭐','💫','🌟','❤️','🦋','🍀'];

function createDecoration() {
  const el = document.createElement('span');
  const type = DECORATIONS[Math.floor(Math.random() * DECORATIONS.length)];
  el.textContent = type;
  el.style.cssText = `
    left: ${Math.random() * 100}vw;
    bottom: -30px;
    font-size: ${Math.random() * 14 + 10}px;
    animation-duration: ${Math.random() * 12 + 10}s;
    animation-delay: ${Math.random() * 8}s;
    opacity: 0;
  `;
  el.classList.add('sparkle');
  document.getElementById('bgDecorations').appendChild(el);

  // Remove and re-create to loop
  const dur = parseFloat(el.style.animationDuration) * 1000
            + parseFloat(el.style.animationDelay) * 1000;
  setTimeout(() => {
    el.remove();
    createDecoration();
  }, dur + 500);
}

// Create initial batch
for (let i = 0; i < 22; i++) {
  setTimeout(createDecoration, i * 400);
}

/* ============================================================
   HERO HEADING — TYPING EFFECT
   ============================================================ */
const headingEl  = document.getElementById('heroHeading');
const headingText = 'Happy Birthday Shreya ❤️';
let   charIndex   = 0;
let   typingDone  = false;

function typeHeading() {
  if (charIndex < headingText.length) {
    headingEl.textContent += headingText[charIndex];
    charIndex++;
    setTimeout(typeHeading, charIndex < 6 ? 120 : 75);
  } else {
    typingDone = true;
    headingEl.classList.add('done');   // hides blinking cursor
  }
}

// Start typing after fade-in
setTimeout(typeHeading, 900);

/* ============================================================
   SCROLL TO MYSTERY SECTION
   ============================================================ */
function scrollToMystery() {
  document.getElementById('mysterySection').scrollIntoView({ behavior: 'smooth' });
}

/* ============================================================
   MYSTERY BOX OPENING
   ============================================================ */
const openedBoxes = new Set();
let totalBoxes = 5;

function openBox(id) {
  if (openedBoxes.has(id)) return;   // Open only once
  openedBoxes.add(id);

  const box  = document.getElementById('box' + id);
  const card = document.getElementById('card' + id);

  // Step 1: Add opening class (lid lifts, glow)
  box.classList.add('opening', 'opened');

  // Step 2: Trigger confetti burst
  startConfetti(300, box.getBoundingClientRect());

  // Step 3: Check if all boxes opened
  if (openedBoxes.size === totalBoxes) {
    setTimeout(triggerCelebration, 1800);
  }
}

/* ============================================================
   CONFETTI
   ============================================================ */
const confettiCanvas = document.getElementById('confettiCanvas');
const ctx = confettiCanvas.getContext('2d');
let confettiPieces = [];
let confettiAnimId = null;

const CONFETTI_COLORS = [
  '#ffd6e7','#e8ddff','#f4a0cc','#c8b8f8',
  '#ffb3d4','#d4b4f8','#ffe4f5','#bdb0f8'
];

function resizeCanvas() {
  confettiCanvas.width  = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function startConfetti(count, sourceRect) {
  confettiCanvas.style.display = 'block';

  const cx = sourceRect
    ? sourceRect.left + sourceRect.width  / 2
    : window.innerWidth  / 2;
  const cy = sourceRect
    ? sourceRect.top  + sourceRect.height / 2
    : window.innerHeight / 2;

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6 + 2;
    confettiPieces.push({
      x: cx, y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (Math.random() * 5 + 3),
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      size: Math.random() * 7 + 4,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 8,
      gravity: 0.18 + Math.random() * 0.1,
      life: 1,
      decay: Math.random() * 0.008 + 0.004,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
    });
  }

  if (!confettiAnimId) animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettiPieces = confettiPieces.filter(p => p.life > 0.01);

  confettiPieces.forEach(p => {
    p.x  += p.vx;
    p.y  += p.vy;
    p.vy += p.gravity;
    p.rotation += p.rotSpeed;
    p.life -= p.decay;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation * Math.PI / 180);
    ctx.fillStyle = p.color;

    if (p.shape === 'rect') {
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });

  if (confettiPieces.length > 0) {
    confettiAnimId = requestAnimationFrame(animateConfetti);
  } else {
    confettiAnimId = null;
    confettiCanvas.style.display = 'none';
  }
}

/* ============================================================
   CELEBRATION — ALL BOXES OPENED
   ============================================================ */
const celebrationOverlay = document.getElementById('celebrationOverlay');
const celebHearts = document.getElementById('celebHearts');

const HEART_EMOJIS = ['❤️','💖','💗','💓','💕','💞','🎉','🌸','✨','🎂'];

function triggerCelebration() {
  // Spawn a LOT of confetti
  startConfetti(600);

  // Show overlay
  celebrationOverlay.classList.add('active');

  // Animate hearts in overlay
  HEART_EMOJIS.forEach((emoji, i) => {
    setTimeout(() => {
      const span = document.createElement('span');
      span.textContent = emoji;
      span.style.animation = `emojiSpin ${1.5 + Math.random()}s ease-in-out infinite alternate`;
      span.style.animationDelay = (i * 0.1) + 's';
      celebHearts.appendChild(span);
    }, i * 120);
  });

  // Keep confetti going in waves
  const waveIntervals = [1200, 2500, 4000];
  waveIntervals.forEach(delay => {
    setTimeout(() => startConfetti(300), delay);
  });
}

/* ============================================================
   SCROLL-TRIGGERED FADE-IN FOR MYSTERY SECTION
   ============================================================ */
const mysterySection = document.getElementById('mysterySection');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'slideUp 0.8s ease forwards';
    }
  });
}, { threshold: 0.1 });

observer.observe(mysterySection);

/* ============================================================
   PARALLAX — subtle movement on blob decorations
   ============================================================ */
document.addEventListener('mousemove', (e) => {
  const xRatio = (e.clientX / window.innerWidth  - 0.5) * 20;
  const yRatio = (e.clientY / window.innerHeight - 0.5) * 20;

  const blobs = document.querySelectorAll('.blob');
  blobs.forEach((blob, i) => {
    const factor = (i + 1) * 0.4;
    blob.style.transform = `translate(${xRatio * factor}px, ${yRatio * factor}px)`;
  });
});

/* ============================================================
   CURSOR HOVER EFFECTS
   ============================================================ */
const interactiveEls = document.querySelectorAll('.gift-box, .btn-surprise');

interactiveEls.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1.8)';
    cursor.style.background = 'radial-gradient(circle, #e878c8, #a840a8)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    cursor.style.background = 'radial-gradient(circle, #e8b4d8, #c084aa)';
  });
});

/* ============================================================
   WINDOW RESIZE — re-attach cursor effect to any new elements
   ============================================================ */
window.addEventListener('resize', resizeCanvas);
