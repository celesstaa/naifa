/* ==========================================
   BIRTHDAY WEBSITE - JavaScript
   ========================================== */

// =====================
// CONFETTI SYSTEM
// =====================
const confettiCanvas = document.getElementById('confettiCanvas');
const ctx = confettiCanvas.getContext('2d');

confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
});

const COLORS = ['#FF6B9D','#FFD93D','#6BCB77','#4D96FF','#C77DFF','#FF6B6B','#FF9A3C'];
const SHAPES = ['circle', 'square', 'triangle', 'star'];

class ConfettiPiece {
  constructor(x, y, burst = false) {
    this.x = x ?? Math.random() * confettiCanvas.width;
    this.y = y ?? -20;
    this.size = Math.random() * 10 + 6;
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    this.vx = (Math.random() - 0.5) * (burst ? 14 : 4);
    this.vy = burst ? (Math.random() * -12 - 4) : (Math.random() * 4 + 2);
    this.gravity = burst ? 0.4 : 0.1;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = (Math.random() - 0.5) * 10;
    this.opacity = 1;
    this.fade = burst ? 0.015 : 0.008;
    this.alive = true;
  }

  update() {
    this.x += this.vx;
    this.vy += this.gravity;
    this.y += this.vy;
    this.rotation += this.rotationSpeed;
    this.opacity -= this.fade;
    if (this.opacity <= 0 || this.y > confettiCanvas.height + 50) {
      this.alive = false;
    }
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.fillStyle = this.color;

    if (this.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.shape === 'square') {
      ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    } else if (this.shape === 'triangle') {
      ctx.beginPath();
      ctx.moveTo(0, -this.size / 2);
      ctx.lineTo(this.size / 2, this.size / 2);
      ctx.lineTo(-this.size / 2, this.size / 2);
      ctx.closePath();
      ctx.fill();
    } else if (this.shape === 'star') {
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
        const x = Math.cos(angle) * this.size / 2;
        const y = Math.sin(angle) * this.size / 2;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}

let confettiPieces = [];
let confettiRunning = false;
let confettiTimer = null;

function startConfetti(duration = 4000) {
  confettiRunning = true;
  if (confettiTimer) clearTimeout(confettiTimer);
  confettiTimer = setTimeout(() => { confettiRunning = false; }, duration);
}

function burstConfetti(x, y, count = 60) {
  for (let i = 0; i < count; i++) {
    confettiPieces.push(new ConfettiPiece(x, y, true));
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  if (confettiRunning && Math.random() < 0.6) {
    confettiPieces.push(new ConfettiPiece());
    if (Math.random() < 0.3) {
      confettiPieces.push(new ConfettiPiece(Math.random() * confettiCanvas.width));
    }
  }

  confettiPieces = confettiPieces.filter(p => p.alive);
  confettiPieces.forEach(p => { p.update(); p.draw(); });

  requestAnimationFrame(animateConfetti);
}
animateConfetti();

// Auto-start confetti on page load
setTimeout(() => startConfetti(5000), 500);

// =====================
// FLOATING BUBBLES BG
// =====================
const bubblesContainer = document.getElementById('bubblesContainer');
const BUBBLE_COLORS = ['#FF6B9D','#FFD93D','#6BCB77','#4D96FF','#C77DFF'];

function createBubble() {
  const bubble = document.createElement('div');
  bubble.classList.add('bubble');
  const size = Math.random() * 60 + 20;
  const color = BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)];
  bubble.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    background: ${color};
    left: ${Math.random() * 100}%;
    animation-duration: ${Math.random() * 15 + 10}s;
    animation-delay: ${Math.random() * 5}s;
  `;
  bubblesContainer.appendChild(bubble);
  setTimeout(() => bubble.remove(), 25000);
}

setInterval(createBubble, 1200);
for (let i = 0; i < 8; i++) createBubble();

// =====================
// HERO STARS
// =====================
const heroStars = document.getElementById('heroStars');
const starEmojis = ['⭐','🌟','✨','💫','🌸','🎀','💕'];
for (let i = 0; i < 20; i++) {
  const star = document.createElement('span');
  star.classList.add('star-particle');
  star.textContent = starEmojis[Math.floor(Math.random() * starEmojis.length)];
  star.style.cssText = `
    top: ${Math.random() * 100}%;
    left: ${Math.random() * 100}%;
    font-size: ${Math.random() * 20 + 14}px;
    animation-delay: ${Math.random() * 3}s;
    animation-duration: ${Math.random() * 2 + 1.5}s;
  `;
  heroStars.appendChild(star);
}

// =====================
// MUSIC PLAYER (Web Audio API - Happy Birthday melody)
// =====================
let audioCtx = null;
let musicPlaying = false;
let melodyTimeout = null;
let melodyPlaying = false;

const happyBirthdayNotes = [
  {note: 'C4', dur: 0.3}, {note: 'C4', dur: 0.1}, {note: 'D4', dur: 0.4},
  {note: 'C4', dur: 0.4}, {note: 'F4', dur: 0.4}, {note: 'E4', dur: 0.8},
  {note: 'C4', dur: 0.3}, {note: 'C4', dur: 0.1}, {note: 'D4', dur: 0.4},
  {note: 'C4', dur: 0.4}, {note: 'G4', dur: 0.4}, {note: 'F4', dur: 0.8},
  {note: 'C4', dur: 0.3}, {note: 'C4', dur: 0.1}, {note: 'C5', dur: 0.4},
  {note: 'A4', dur: 0.4}, {note: 'F4', dur: 0.4}, {note: 'E4', dur: 0.4}, {note: 'D4', dur: 0.8},
  {note: 'Bb4', dur: 0.3}, {note: 'Bb4', dur: 0.1}, {note: 'A4', dur: 0.4},
  {note: 'F4', dur: 0.4}, {note: 'G4', dur: 0.4}, {note: 'F4', dur: 1.0},
];

const noteFreqs = {
  'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23,
  'G4': 392.00, 'A4': 440.00, 'Bb4': 466.16, 'C5': 523.25,
};

function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function playNote(freq, startTime, duration) {
  const ac = getAudioCtx();
  const oscillator = ac.createOscillator();
  const gainNode = ac.createGain();
  oscillator.connect(gainNode);
  gainNode.connect(ac.destination);
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(freq, startTime);
  gainNode.gain.setValueAtTime(0, startTime);
  gainNode.gain.linearRampToValueAtTime(0.3, startTime + 0.02);
  gainNode.gain.linearRampToValueAtTime(0.2, startTime + duration * 0.7);
  gainNode.gain.linearRampToValueAtTime(0, startTime + duration);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration);
}

function playMelody() {
  if (!melodyPlaying) return;
  const ac = getAudioCtx();
  let time = ac.currentTime + 0.1;
  happyBirthdayNotes.forEach(({ note, dur }) => {
    if (noteFreqs[note]) playNote(noteFreqs[note], time, dur * 0.9);
    time += dur;
  });
  const totalDuration = happyBirthdayNotes.reduce((sum, n) => sum + n.dur, 0);
  melodyTimeout = setTimeout(() => {
    if (melodyPlaying) playMelody();
  }, totalDuration * 1000 + 500);
}

function playCelebrationSound() {
  const ac = getAudioCtx();
  const celebNotes = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5];
  let time = ac.currentTime;
  celebNotes.forEach(freq => { playNote(freq, time, 0.15); time += 0.12; });
}

const musicToggle = document.getElementById('musicToggle');
const musicIcon = document.querySelector('.music-icon');
const musicLabel = musicToggle.querySelector('.music-label');

function startMusic() {
  if (musicPlaying) return;
  melodyPlaying = true;
  playMelody();
  musicPlaying = true;
  musicToggle.classList.remove('paused');
  musicIcon.style.animation = 'musicPulse 1.5s infinite';
  musicLabel.textContent = 'Pause';
}

function stopMusic() {
  melodyPlaying = false;
  if (melodyTimeout) clearTimeout(melodyTimeout);
  musicPlaying = false;
  musicToggle.classList.add('paused');
  musicIcon.style.animation = 'none';
  musicLabel.textContent = 'Musik';
}

// Tombol pause/play manual
musicToggle.addEventListener('click', () => {
  if (!musicPlaying) startMusic(); else stopMusic();
});

// ✨ Autoplay saat interaksi pertama (klik / sentuh / tekan tombol)
// Browser memblokir audio sebelum ada interaksi — ini trik standarnya!
const startMusicOnce = () => {
  startMusic();
  document.removeEventListener('click',     startMusicOnce);
  document.removeEventListener('touchstart', startMusicOnce);
  document.removeEventListener('keydown',   startMusicOnce);
};
document.addEventListener('click',     startMusicOnce);
document.addEventListener('touchstart', startMusicOnce);
document.addEventListener('keydown',   startMusicOnce);

// =====================
// CAKE & CANDLES
// =====================
let litCandles = 5;
const candleStatus = document.getElementById('candleStatus');
const cakeWish = document.getElementById('cakeWish');

function blowCandle(index) {
  const flame = document.getElementById(`flame${index}`);
  if (flame && !flame.classList.contains('blown')) {
    flame.classList.add('blown');
    litCandles--;
    const rect = flame.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 30);
    if (litCandles === 0) {
      candleStatus.textContent = '🎉 Semua lilin sudah ditiup! Selamat! 🎉';
      cakeWish.classList.remove('hidden');
      startConfetti(6000);
      playCelebrationSound();
    } else {
      candleStatus.textContent = `${litCandles} lilin masih menyala 🔥`;
    }
  }
}

document.querySelectorAll('.candle-wrap').forEach(wrap => {
  wrap.addEventListener('click', (e) => {
    blowCandle(parseInt(wrap.dataset.index));
    e.stopPropagation();
  });
});

document.getElementById('cake').addEventListener('click', () => {
  for (let i = 0; i < 5; i++) {
    const flame = document.getElementById(`flame${i}`);
    if (flame && !flame.classList.contains('blown')) { blowCandle(i); break; }
  }
});

// =====================
// LETTER / ENVELOPE
// =====================
const letterEnvelope = document.getElementById('letterEnvelope');
const letterContent  = document.getElementById('letterContent');

letterEnvelope.addEventListener('click', () => {
  letterEnvelope.classList.add('hidden');
  letterContent.classList.remove('hidden');
  burstConfetti(window.innerWidth / 2, letterEnvelope.getBoundingClientRect().top + 80, 40);
});

// =====================
// GALLERY — load from photos.js config
// =====================
const galleryGrid  = document.getElementById('galleryGrid');
const galleryEmpty = document.getElementById('galleryEmpty');
let lightboxIndex  = 0;

function buildGallery() {
  galleryGrid.innerHTML = '';

  if (!GALLERY_ITEMS || GALLERY_ITEMS.length === 0) {
    galleryEmpty.classList.remove('hidden');
    return;
  }

  galleryEmpty.classList.add('hidden');
  GALLERY_ITEMS.forEach((item, index) => renderGalleryItem(item, index));
}

function renderGalleryItem(item, index) {
  const div = document.createElement('div');
  div.classList.add('gallery-item');
  div.dataset.index = index;

  // Caption badge (if any)
  if (item.caption) {
    const cap = document.createElement('div');
    cap.classList.add('item-caption');
    cap.textContent = item.caption;
    div.appendChild(cap);
  }

  const overlay = document.createElement('div');
  overlay.classList.add('item-overlay');
  overlay.textContent = item.type === 'image' ? '🔍' : '▶️';

  if (item.type === 'image') {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.caption || `Foto ${index + 1}`;
    img.loading = 'lazy';
    div.appendChild(img);
  } else {
    const video = document.createElement('video');
    video.src = item.src;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    div.appendChild(video);

    const badge = document.createElement('div');
    badge.classList.add('video-badge');
    badge.textContent = '▶ Video';
    div.appendChild(badge);

    div.addEventListener('mouseenter', () => video.play());
    div.addEventListener('mouseleave', () => { video.pause(); video.currentTime = 0; });
  }

  div.appendChild(overlay);

  div.addEventListener('click', () => openLightbox(index));
  galleryGrid.appendChild(div);
}

buildGallery();

// =====================
// LIGHTBOX
// =====================
const lightbox        = document.getElementById('lightbox');
const lightboxMedia   = document.getElementById('lightboxMedia');
const lightboxClose   = document.getElementById('lightboxClose');
const lightboxPrev    = document.getElementById('lightboxPrev');
const lightboxNext    = document.getElementById('lightboxNext');
const lightboxOverlay = document.getElementById('lightboxOverlay');

function openLightbox(index) {
  if (!GALLERY_ITEMS || GALLERY_ITEMS.length === 0) return;
  lightboxIndex = index;
  renderLightbox();
  lightbox.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.add('hidden');
  document.body.style.overflow = '';
  lightboxMedia.innerHTML = '';
}

function renderLightbox() {
  lightboxMedia.innerHTML = '';
  const item = GALLERY_ITEMS[lightboxIndex];
  if (!item) return;

  if (item.type === 'image') {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.caption || '';
    lightboxMedia.appendChild(img);
  } else {
    const video = document.createElement('video');
    video.src = item.src;
    video.controls = true;
    video.autoplay = true;
    lightboxMedia.appendChild(video);
  }

  // Update nav visibility
  lightboxPrev.style.visibility = lightboxIndex > 0 ? 'visible' : 'hidden';
  lightboxNext.style.visibility = lightboxIndex < GALLERY_ITEMS.length - 1 ? 'visible' : 'hidden';
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxOverlay.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => { if (lightboxIndex > 0) { lightboxIndex--; renderLightbox(); } });
lightboxNext.addEventListener('click', () => { if (lightboxIndex < GALLERY_ITEMS.length - 1) { lightboxIndex++; renderLightbox(); } });

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (lightbox.classList.contains('hidden')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowLeft')   lightboxPrev.click();
  if (e.key === 'ArrowRight')  lightboxNext.click();
});

// =====================
// SWIPE GESTURE (mobile lightbox)
// =====================
let touchStartX = 0;
let touchStartY = 0;

lightbox.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

lightbox.addEventListener('touchend', (e) => {
  if (lightbox.classList.contains('hidden')) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  // Hanya proses swipe horizontal yang dominan
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
    if (dx < 0 && lightboxIndex < GALLERY_ITEMS.length - 1) {
      lightboxIndex++; renderLightbox(); // swipe kiri = foto berikutnya
    } else if (dx > 0 && lightboxIndex > 0) {
      lightboxIndex--; renderLightbox(); // swipe kanan = foto sebelumnya
    }
  }
  // Swipe ke bawah = tutup lightbox
  if (dy > 80 && Math.abs(dx) < 50) closeLightbox();
}, { passive: true });

// =====================
// SCROLL ANIMATIONS
// =====================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.section-container').forEach(el => observer.observe(el));

window.addEventListener('scroll', () => {
  const scrollHint = document.getElementById('scrollHint');
  if (scrollHint) scrollHint.style.opacity = window.scrollY > 80 ? '0' : '1';
}, { passive: true });

// =====================
// CLICK / TAP BURST CONFETTI
// =====================
const isTouchDevice = window.matchMedia('(hover: none)').matches;

document.addEventListener('click', (e) => {
  if (e.target.closest('.gallery-item') ||
      e.target.closest('.lightbox') ||
      e.target.closest('.music-btn') ||
      e.target.closest('.candle-wrap')) return;
  // Di HP cukup 8 partikel biar ringan, di desktop 15
  const count = isTouchDevice ? 8 : 15;
  if (Math.random() < 0.4) burstConfetti(e.clientX, e.clientY, count);
});

console.log('🎉 Happy Birthday website loaded! 🎂✨');
