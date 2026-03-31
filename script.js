/* ==============================================================
   High‑Tech 4D Birthday Page Logic
   --------------------------------------------------------------
   Customize the CONFIG SECTION below.
   Everything else drives animations, countdown, particles, etc.
   ============================================================== */

// ---------------------------- CONFIG SECTION ---------------------------- //
const DISPLAY_NAME = "My Life"; // change to actual name if you like
const HEADLINE_TEXT = "Happy Birthday my queen";

// Target date/time (Asia/Karachi = UTC+5). We'll build a Date from UTC and adjust.
// Set to Aug 14 2025 00:00:00 local Asia/Karachi.
// Because JS Date auto-converts, we'll use Date.UTC then add offset OR simply new Date('2025-08-13T19:00:00Z')
// which equals 00:00 14 Aug PKT.
const COUNTDOWN_TARGET = new Date('2025-08-13T19:00:00Z');

// Placeholder photo URLs (replace with your own relative paths or URLs)
const PHOTO_URLS = [
  'assets/img/p1.jpg',
  'assets/img/p2.jpg',
  'assets/img/p3.jpg',
  'assets/img/p4.jpg',
  'assets/img/p5.jpg',
  'assets/img/p6.jpg'
];

// Short lines for typewriter intro (romantic vibe)
const ROMANTIC_LINES = [
  "From the first moment I saw you, every star got jealous.",
  "In every galaxy, every timeline, I'd still find you.",
  "You are my gravity, my light, my forever.",
  "Happy Birthday, my queen — my life."
];

// Memory timeline data (6 steps to match range 0-5)
// Provide a short title + text + optional img override.
const MEMORIES = [
  {
    title: 'First Hello',
    text: 'The day we first talked — I didn\'t know my universe just expanded.',
    img: PHOTO_URLS[0]
  },
  {
    title: 'Inside Joke',
    text: 'We laughed so hard that time... still my favorite sound.',
    img: PHOTO_URLS[1]
  },
  {
    title: 'First Photo',
    text: 'I saved it instantly. I still look at it when I miss you.',
    img: PHOTO_URLS[2]
  },
  {
    title: 'Late Night Chat',
    text: 'Time stopped. We kept going. That\'s how I knew.',
    img: PHOTO_URLS[3]
  },
  {
    title: 'We Dream Big',
    text: 'Talking future plans with you makes everything feel possible.',
    img: PHOTO_URLS[4]
  },
  {
    title: 'Today — Your Day',
    text: 'All of me is here to celebrate all of you. Always.',
    img: PHOTO_URLS[5]
  }
];

// Long message HTML (feel free to personalize heavily)
const LONG_MESSAGE_HTML = `
  <p>My Life,<br><br>
  In a universe full of stars, you are the one I wake up wishing on. You turn ordinary days into constellations of moments I never want to forget. Your smile bends time. Your laugh recharges my heart. Your kindness is the gravity that keeps me grounded and the light that sends me flying at the same time.<br><br>
  Today is <strong>your</strong> day — but loving you makes every day feel like a celebration written in cosmic light. No matter where we are in the galaxy, I am always right beside you. Happy Birthday, my queen. I love you more than starlight.</p>
`;

// Music file
const MUSIC_SRC = 'assets/music/your-song.mp3';

// ----------------------------------------------------------------------- //

// Cached DOM refs
const headlineEl = document.getElementById('headline');
const displayNameEl = document.getElementById('displayName');
const cdDaysEl = document.getElementById('cd-days');
const cdHoursEl = document.getElementById('cd-hours');
const cdMinsEl = document.getElementById('cd-mins');
const cdSecsEl = document.getElementById('cd-secs');
const typewriterEl = document.getElementById('typewriter');
const memoryRangeEl = document.getElementById('memoryRange');
const memoryDisplayEl = document.getElementById('memoryDisplay');
const holoMessageEl = document.getElementById('holoMessage');
const giftBoxEl = document.getElementById('giftBox');
const giftRevealEl = document.getElementById('giftReveal');
const musicToggleEl = document.getElementById('musicToggle');
const bgMusicEl = document.getElementById('bgMusic');
const celebrateNowEl = document.getElementById('celebrateNow');
const gateEl = document.getElementById('gate');
const enterBtnEl = document.getElementById('enterBtn');

// Set headline & display name
headlineEl.textContent = HEADLINE_TEXT;
displayNameEl.textContent = DISPLAY_NAME;

// Set music source
bgMusicEl.querySelector('source').src = MUSIC_SRC;
bgMusicEl.load();

// ------------------------ Countdown Logic ------------------------ //
let countdownInterval = null;
function updateCountdown() {
  const now = new Date().getTime();
  const target = COUNTDOWN_TARGET.getTime();
  const diff = target - now;

  if (diff <= 0) {
    // Reached!
    clearInterval(countdownInterval);
    cdDaysEl.textContent = '00';
    cdHoursEl.textContent = '00';
    cdMinsEl.textContent = '00';
    cdSecsEl.textContent = '00';
    triggerCelebration();
    return;
  }
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);
  cdDaysEl.textContent = String(d).padStart(2, '0');
  cdHoursEl.textContent = String(h).padStart(2, '0');
  cdMinsEl.textContent = String(m).padStart(2, '0');
  cdSecsEl.textContent = String(s).padStart(2, '0');
}

// ------------------------ Typewriter ------------------------ //
let twIndex = 0;
let twChar = 0;
let currentLine = '';
let twState = 'typing'; // typing | pause | erase (optional)
const TW_TYPE_SPEED = 60;  // ms per char
const TW_LINE_PAUSE = 1500; // pause after line typed

function typewriterStep() {
  if (twIndex >= ROMANTIC_LINES.length) return; // done
  const fullLine = ROMANTIC_LINES[twIndex];

  if (twState === 'typing') {
    currentLine += fullLine.charAt(twChar);
    typewriterEl.textContent = currentLine;
    twChar++;
    if (twChar >= fullLine.length) {
      twState = 'pause';
      setTimeout(() => {
        twIndex++;
        twChar = 0;
        currentLine += '\n';
        typewriterEl.textContent = currentLine;
        twState = 'typing';
        typewriterStep();
      }, TW_LINE_PAUSE);
    } else {
      setTimeout(typewriterStep, TW_TYPE_SPEED);
    }
  }
}

// ------------------------ Memories Slider ------------------------ //
function renderMemory(idx) {
  const mem = MEMORIES[idx];
  if (!mem) return;
  memoryDisplayEl.innerHTML = `
    <h4 class="glow-text">${mem.title}</h4>
    <p>${mem.text}</p>
    ${mem.img ? `<img src="${mem.img}" alt="${mem.title}" />` : ''}
  `;
}

memoryRangeEl.addEventListener('input', e => {
  renderMemory(Number(e.target.value));
  spawnHeartBurst(window.innerWidth/2, memoryDisplayEl.getBoundingClientRect().top + window.scrollY);
});

// Init memory 0
renderMemory(0);

// ------------------------ Hologram Message ------------------------ //
function displayLongMessage() {
  holoMessageEl.innerHTML = LONG_MESSAGE_HTML;
}

displayLongMessage();

// ------------------------ Gift Unlock ------------------------ //
function openGift() {
  giftBoxEl.classList.add('open');
  giftBoxEl.setAttribute('aria-pressed', 'true');
  giftRevealEl.classList.remove('hidden');
  requestAnimationFrame(() => giftRevealEl.classList.add('visible'));
  spawnConfetti(200);
  spawnHeartBurstFromElement(giftBoxEl, 30);
}

giftBoxEl.addEventListener('click', openGift);
// keyboard
giftBoxEl.addEventListener('keypress', e => {if (e.key === 'Enter' || e.key === ' ') {openGift();}});

// ------------------------ Music Control ------------------------ //
let musicPlaying = false;
function toggleMusic(forcePlay=false) {
  if (forcePlay) {
    bgMusicEl.play().catch(()=>{});
    musicPlaying = true;
  } else {
    if (musicPlaying) {
      bgMusicEl.pause();
      musicPlaying = false;
    } else {
      bgMusicEl.play().catch(()=>{});
      musicPlaying = true;
    }
  }
  updateMusicButton();
}
function updateMusicButton() {
  musicToggleEl.textContent = musicPlaying ? 'Pause Music ❚❚' : 'Play Music ▶';
}

musicToggleEl.addEventListener('click', () => toggleMusic());

// ------------------------ Celebration Trigger ------------------------ //
function triggerCelebration() {
  spawnConfetti(300);
  launchFireworks();
  spawnHeartBurst(window.innerWidth/2, window.innerHeight/2, 50);
  toggleMusic(true);
}

celebrateNowEl.addEventListener('click', triggerCelebration);

// ------------------------ Gate Enter ------------------------ //
enterBtnEl.addEventListener('click', () => {
  gateEl.classList.remove('visible');
  setTimeout(()=>gateEl.classList.add('hidden'), 450);
  document.getElementById('mainExperience').classList.remove('hidden');
  document.getElementById('mainExperience').focus();
  // Start everything
  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);
  typewriterStep();
  startStarfield();
});

// ------------------------ Hearts / Love Meter ------------------------ //
// Spawn hearts at pointer position
const heartLayerEl = document.getElementById('heart-layer');
let loveScore = 0;

function spawnHeart(x, y, char='❤️') {
  const el = document.createElement('div');
  el.className = 'heart-particle';
  el.textContent = char;
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  heartLayerEl.appendChild(el);
  setTimeout(()=>el.remove(), 3000);
}

function spawnHeartBurst(x, y, count=10) {
  for (let i=0; i<count; i++) {
    setTimeout(()=>spawnHeart(x + (Math.random()*80-40), y + (Math.random()*40-20)), i*25);
  }
  loveScore += count;
  updateLoveMeter();
}

function spawnHeartBurstFromElement(el, count=10) {
  const rect = el.getBoundingClientRect();
  const x = rect.left + rect.width/2;
  const y = rect.top + rect.height/2 + window.scrollY;
  spawnHeartBurst(x, y, count);
}

// Love meter draws a subtle ring glow around hero headline based on loveScore
function updateLoveMeter() {
  const intensity = Math.min(loveScore / 200, 1); // 0-1
  headlineEl.style.textShadow = `0 0 ${10 + intensity*30}px var(--accent1), 0 0 ${20 + intensity*40}px var(--accent2)`;
}

// click anywhere to spawn hearts
window.addEventListener('click', e => {
  if (e.target.closest('#giftBox')) return; // handled separately
  spawnHeart(e.clientX, e.clientY + window.scrollY);
  loveScore++;
  updateLoveMeter();
});

// ------------------------ Confetti ------------------------ //
// Lightweight confetti using absolutely positioned divs.
function spawnConfetti(amount=100) {
  const colors = ['#ff00ff', '#00ffff', '#ffffff', '#ffdd00'];
  for (let i=0; i<amount; i++) {
    const conf = document.createElement('div');
    conf.className = 'confetti-piece';
    const size = Math.random()*6+4;
    conf.style.position = 'fixed';
    conf.style.left = (Math.random()*100) + 'vw';
    conf.style.top = '-10px';
    conf.style.width = size + 'px';
    conf.style.height = size*0.6 + 'px';
    conf.style.background = colors[Math.floor(Math.random()*colors.length)];
    conf.style.opacity = 0.9;
    conf.style.transform = `rotate(${Math.random()*360}deg)`;
    conf.style.zIndex = 1000;
    conf.style.pointerEvents = 'none';
    document.body.appendChild(conf);
    // animate fall
    const fall = 3000 + Math.random()*2000;
    const drift = (Math.random()*2-1)*200;
    conf.animate([
      {transform: `translate(0,0) rotate(0deg)`, opacity:1},
      {transform: `translate(${drift}px,100vh) rotate(${Math.random()*720}deg)`, opacity:0.2}
    ], {duration: fall, easing: 'ease-out'}).onfinish = () => conf.remove();
  }
}

// ------------------------ Fireworks ------------------------ //
const fwCanvas = document.getElementById('fireworksCanvas');
const fwCtx = fwCanvas.getContext('2d');
let fwActive = false;
let fwParticles = [];

function resizeFW() {
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeFW);
resizeFW();

function launchFireworks(duration=5000) {
  fwActive = true;
  const start = performance.now();

  function launch() {
    const x = Math.random()*fwCanvas.width;
    const y = Math.random()*fwCanvas.height*0.5 + fwCanvas.height*0.1;
    createFirework(x, y);
  }
  const launchInterval = setInterval(launch, 400);

  function animateFireworks(ts) {
    const elapsed = ts - start;
    fwCtx.clearRect(0,0,fwCanvas.width,fwCanvas.height);
    updateFireworks();
    if (elapsed < duration || fwParticles.length) {
      requestAnimationFrame(animateFireworks);
    } else {
      fwActive = false;
    }
  }
  requestAnimationFrame(animateFireworks);

  setTimeout(()=>clearInterval(launchInterval), duration);
}

function createFirework(x,y) {
  const colorChoices = ['#ff00ff','#00ffff','#ffffff','#ffdd00'];
  const parts = 40 + Math.floor(Math.random()*40);
  for (let i=0;i<parts;i++) {
    const angle = (Math.PI*2/parts)*i;
    const speed = Math.random()*3+1;
    fwParticles.push({
      x,y,
      vx: Math.cos(angle)*speed,
      vy: Math.sin(angle)*speed,
      life: 60 + Math.random()*30,
      color: colorChoices[Math.floor(Math.random()*colorChoices.length)]
    });
  }
}

function updateFireworks() {
  for (let i=fwParticles.length-1;i>=0;i--) {
    const p = fwParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.03; // gravity
    p.life--;
    if (p.life <= 0) {
      fwParticles.splice(i,1);
      continue;
    }
    fwCtx.fillStyle = p.color;
    fwCtx.globalAlpha = Math.max(p.life/90,0);
    fwCtx.fillRect(p.x,p.y,2,2);
  }
  fwCtx.globalAlpha = 1;
}

// ------------------------ Starfield Background ------------------------ //
const starCanvas = document.getElementById('starfield');
const starCtx = starCanvas.getContext('2d');
let stars = [];

function startStarfield() {
  resizeStarfield();
  createStars(500); // adjust density
  requestAnimationFrame(drawStars);
}

function resizeStarfield() {
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeStarfield);

function createStars(count) {
  stars = [];
  for (let i=0;i<count;i++) {
    stars.push({
      x: Math.random()*starCanvas.width,
      y: Math.random()*starCanvas.height,
      z: Math.random()*starCanvas.width,
      o: Math.random()*0.8+0.2
    });
  }
}

function drawStars() {
  starCtx.clearRect(0,0,starCanvas.width,starCanvas.height);
  const cx = starCanvas.width/2;
  const cy = starCanvas.height/2;
  const speed = 2; // star travel speed
  for (let i=0;i<stars.length;i++) {
    const s = stars[i];
    s.z -= speed;
    if (s.z <= 0) {
      s.x = Math.random()*starCanvas.width;
      s.y = Math.random()*starCanvas.height;
      s.z = starCanvas.width;
    }
    const k = 128 / s.z;
    const px = (s.x - cx)*k + cx;
    const py = (s.y - cy)*k + cy;
    if (px < 0 || px >= starCanvas.width || py < 0 || py >= starCanvas.height) continue;
    const size = (1 - s.z/starCanvas.width)*2 + 0.5;
    starCtx.fillStyle = `rgba(255,255,255,${s.o})`;
    starCtx.fillRect(px, py, size, size);
  }
  requestAnimationFrame(drawStars);
}

// ----------------------------------------------------------------------- //
// End of main.js