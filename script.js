/* ==========================================================================
   RIDHI & BHAVESH — WEDDING INVITATION INTERACTIVITY
   ========================================================================== */

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  injectMughalArchFrames();
  prepareHeroNames();
  initGateAndCurtains();
  initFallingPetals();
  initScratchHeart();
  initSaveTheDateICS();
  initCountdown();
  initGallery();
  initRSVP();
  initMapModal();
  initBlessings();
  initAutoScroll();
  initMusicPlayer();
});

/* --------------------------------------------------------------------------
   INJECT CUSPED POINTED MUGHAL ARCH WITH DOUBLE PEARL BORDER ON ALL CARDS
   -------------------------------------------------------------------------- */
function injectMughalArchFrames() {
  const cards = document.querySelectorAll('.mughal-arch-card');
  const svgMarkup = `
    <svg class="arch-svg-frame" viewBox="0 0 400 560" preserveAspectRatio="none" aria-hidden="true">
      <path d="M200,8 Q228,36 276,42 Q314,70 356,76 Q388,108 388,154 L388,542 Q388,552 378,552 L22,552 Q12,552 12,542 L12,154 Q12,108 44,76 Q86,70 124,42 Q172,36 200,8 Z"
            fill="#FCF9F4" stroke="#D2B09E" stroke-width="2" vector-effect="non-scaling-stroke" />
      <path d="M200,15 Q226,41 273,47 Q310,74 350,80 Q381,111 381,156 L381,537 Q381,545 373,545 L27,545 Q19,545 19,537 L19,156 Q19,111 50,80 Q90,74 127,47 Q174,41 200,15 Z"
            fill="none" stroke="#EFE4D8" stroke-width="3.2" stroke-dasharray="1 7" stroke-linecap="round" vector-effect="non-scaling-stroke" />
      <path d="M200,22 Q224,46 270,52 Q306,78 345,84 Q374,114 374,158 L374,532 Q374,538 368,538 L32,538 Q26,538 26,532 L26,158 Q26,114 55,84 Q94,78 130,52 Q176,46 200,22 Z"
            fill="none" stroke="#DFC3B5" stroke-width="1.1" vector-effect="non-scaling-stroke" />
    </svg>
  `;
  cards.forEach((card) => {
    card.insertAdjacentHTML('afterbegin', svgMarkup);
  });
}

/* --------------------------------------------------------------------------
   1 & 2. GATE & SILK CURTAIN REVEAL
   -------------------------------------------------------------------------- */
let musicController = null;

function prepareHeroNames() {
  const container = document.getElementById('heroNames');
  if (!container) return;
  const targets = container.querySelectorAll('.name-line, .amp-line');
  targets.forEach((el) => {
    const text = el.textContent.trim();
    el.textContent = '';
    [...text].forEach((ch) => {
      const span = document.createElement('span');
      span.className = 'hero-char';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      el.appendChild(span);
    });
  });
}

let namesRevealed = false;
function revealHeroNames() {
  if (namesRevealed) return;
  namesRevealed = true;
  const chars = document.querySelectorAll('#heroNames .hero-char');
  chars.forEach((ch, idx) => {
    setTimeout(() => {
      ch.classList.add('shown');
    }, idx * 170);
  });
}

function initGateAndCurtains() {
  const gate = document.getElementById('gateOverlay');
  const curtain = document.getElementById('curtainOverlay');
  const skipBtn = document.getElementById('skipIntroBtn');
  let curtainTimer = null;
  let hasOpened = false;

  function finishIntro() {
    if (curtainTimer) clearTimeout(curtainTimer);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    gate.classList.add('hidden');
    curtain.classList.add('fade-out');
    document.body.classList.remove('locked');
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    revealHeroNames();
    initScrollReveal();
    setTimeout(() => {
      curtain.classList.add('hidden');
    }, 1400);
  }

  function openGate() {
    if (hasOpened) return;
    hasOpened = true;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    gate.classList.add('opening');

    // Start gentle ambient music on first user interaction
    if (musicController && !musicController.isPlaying()) {
      musicController.start();
    }

    // Begin parting the silk curtains slowly and naturally as the gate opens
    setTimeout(() => {
      curtain.classList.add('parted');
    }, 320);

    setTimeout(() => {
      gate.classList.add('hidden');
    }, 1300);

    curtainTimer = setTimeout(finishIntro, 4900);
  }

  gate.addEventListener('click', openGate);
  gate.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openGate();
    }
  });

  skipBtn.addEventListener('click', finishIntro);
}

/* --------------------------------------------------------------------------
   FALLING PETALS IN HERO
   -------------------------------------------------------------------------- */
function initFallingPetals() {
  const container = document.getElementById('heroPetals');
  if (!container) return;

  const petalCount = 18;
  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${7 + Math.random() * 7}s`;
    petal.style.animationDelay = `${Math.random() * 6}s`;
    petal.style.width = `${8 + Math.random() * 7}px`;
    petal.style.height = `${11 + Math.random() * 8}px`;
    container.appendChild(petal);
  }

  const fireflies = document.getElementById('heroFireflies');
  if (fireflies) {
    for (let i = 0; i < 16; i++) {
      const dot = document.createElement('span');
      dot.className = 'firefly';
      dot.style.left = `${8 + Math.random() * 84}%`;
      dot.style.top = `${15 + Math.random() * 70}%`;
      dot.style.animationDuration = `${3.5 + Math.random() * 4}s`;
      dot.style.animationDelay = `${Math.random() * 3}s`;
      fireflies.appendChild(dot);
    }
  }
}

/* --------------------------------------------------------------------------
   SCROLL REVEAL OBSERVER
   -------------------------------------------------------------------------- */
let scrollObserverStarted = false;
function initScrollReveal() {
  if (scrollObserverStarted) return;
  scrollObserverStarted = true;

  const elements = document.querySelectorAll('.reveal-on-scroll');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -55px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. INTERACTIVE SCRATCH-TO-REVEAL HEART
   -------------------------------------------------------------------------- */
function initScratchHeart() {
  const canvas = document.getElementById('scratchCanvas');
  const hint = document.getElementById('scratchHint');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  let isDrawing = false;
  let isRevealed = false;

  function drawHeartPath(c) {
    c.beginPath();
    c.moveTo(160, 268);
    c.bezierCurveTo(160, 268, 36, 190, 36, 103);
    c.bezierCurveTo(36, 56, 73, 28, 113, 28);
    c.bezierCurveTo(136, 28, 152, 42, 160, 54);
    c.bezierCurveTo(168, 42, 184, 28, 207, 28);
    c.bezierCurveTo(247, 28, 284, 56, 284, 103);
    c.bezierCurveTo(284, 190, 160, 268, 160, 268);
    c.closePath();
  }

  // Paint sage-green glittery scratch coating inside heart
  ctx.save();
  drawHeartPath(ctx);
  ctx.clip();

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#93A47E');
  grad.addColorStop(0.5, '#7E8F69');
  grad.addColorStop(1, '#687954');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle shimmer speckles
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.22)' : 'rgba(220,235,205,0.2)';
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 2 + 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = w / rect.width;
    const scaleY = h / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function scratchAt(x, y) {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function checkRevealProgress() {
    if (isRevealed) return;
    const imageData = ctx.getImageData(60, 50, 200, 180).data;
    let transparent = 0;
    const total = imageData.length / 4;
    for (let i = 3; i < imageData.length; i += 16) {
      if (imageData[i] < 40) transparent++;
    }
    const sampledTotal = total / 4;
    if (transparent / sampledTotal > 0.42) {
      isRevealed = true;
      canvas.classList.add('revealed');
      if (hint) hint.style.opacity = '0';
      spawnScratchConfetti();
    }
  }

  function spawnScratchConfetti() {
    const box = document.getElementById('scratchConfetti');
    if (!box) return;
    const colors = ['#C59884', '#7E8F69', '#E8B954', '#E8A99B', '#F4D7D0'];
    for (let i = 0; i < 24; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.setProperty('--tx', `${(Math.random() - 0.5) * 220}px`);
      piece.style.setProperty('--ty', `${(Math.random() - 0.6) * 200}px`);
      piece.style.setProperty('--rot', `${Math.random() * 360}deg`);
      box.appendChild(piece);
      setTimeout(() => piece.remove(), 1400);
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (isRevealed) return;
    isDrawing = true;
    canvas.setPointerCapture(e.pointerId);
    if (hint) hint.style.opacity = '0';
    const { x, y } = getPos(e);
    scratchAt(x, y);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isDrawing || isRevealed) return;
    const { x, y } = getPos(e);
    scratchAt(x, y);
    checkRevealProgress();
  });

  canvas.addEventListener('pointerup', () => {
    isDrawing = false;
    checkRevealProgress();
  });

  canvas.addEventListener('pointercancel', () => {
    isDrawing = false;
  });
}

/* --------------------------------------------------------------------------
   SAVE THE DATE (.ICS DOWNLOAD)
   -------------------------------------------------------------------------- */
function initSaveTheDateICS() {
  const btn = document.getElementById('downloadIcsBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Ridhi & Bhavesh Wedding//EN',
      'BEGIN:VEVENT',
      'UID:ridhi-bhavesh-2027@weddinginvite',
      'DTSTAMP:20261228T120000Z',
      'DTSTART:20270219T053000Z',
      'DTEND:20270220T180000Z',
      'SUMMARY:Ridhi & Bhavesh Wedding Celebrations',
      'DESCRIPTION:Haldi Hues (19 Feb 11am), The Sangeet Filmfare (19 Feb 7pm), Mehendi (20 Feb 10am), A Royal Ever After Varmala & Phera (20 Feb 6pm).',
      'LOCATION:Wedding Venue',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Ridhi-and-Bhavesh-Wedding.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
}

/* --------------------------------------------------------------------------
   7. COUNTDOWN TIMER — TARGET: 20 FEB 2027, 6:00 PM IST
   -------------------------------------------------------------------------- */
function initCountdown() {
  const daysEl = document.getElementById('cdDays');
  const hoursEl = document.getElementById('cdHours');
  const minsEl = document.getElementById('cdMinutes');
  const secsEl = document.getElementById('cdSeconds');
  if (!daysEl) return;

  const targetDate = new Date('2027-02-20T18:00:00+05:30').getTime();

  function update() {
    const now = Date.now();
    const diff = Math.max(0, targetDate - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(mins).padStart(2, '0');
    secsEl.textContent = String(secs).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* --------------------------------------------------------------------------
   8. PHOTO GALLERY CAROUSEL
   -------------------------------------------------------------------------- */
function initGallery() {
  const slides = document.querySelectorAll('.gallery-slide');
  const dots = document.querySelectorAll('.gallery-dots .dot');
  const prevBtn = document.getElementById('galleryPrev');
  const nextBtn = document.getElementById('galleryNext');
  if (!slides.length) return;

  let current = 0;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  prevBtn?.addEventListener('click', () => showSlide(current - 1));
  nextBtn?.addEventListener('click', () => showSlide(current + 1));
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.index));
    });
  });

  setInterval(() => showSlide(current + 1), 5000);
}

/* --------------------------------------------------------------------------
   9. RSVP FORM
   -------------------------------------------------------------------------- */
function initRSVP() {
  const form = document.getElementById('rsvpForm');
  const confirmation = document.getElementById('rsvpConfirmation');
  const confirmText = document.getElementById('rsvpConfirmText');
  const editBtn = document.getElementById('editRsvpBtn');
  const attendBtns = document.querySelectorAll('.attend-btn');
  const attendanceInput = document.getElementById('attendanceValue');
  const guestsGroup = document.getElementById('guestsCountGroup');
  if (!form) return;

  attendBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      attendBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      attendanceInput.value = btn.dataset.value;
      if (guestsGroup) {
        guestsGroup.style.display = btn.dataset.value === 'Regretfully decline' ? 'none' : 'block';
      }
    });
  });

  function showConfirmation(data) {
    form.classList.add('hidden');
    confirmation.classList.remove('hidden');
    const guestNote =
      data.attendance === 'Joyfully accept'
        ? `We can't wait to celebrate with you (${data.guests} ${Number(data.guests) === 1 ? 'guest' : 'guests'}).`
        : `You will be missed, ${data.name}. Thank you for letting us know!`;
    confirmText.textContent = `${data.name} — ${data.attendance}. ${guestNote}`;
  }

  const saved = localStorage.getItem('ridhi_bhavesh_rsvp');
  if (saved) {
    try {
      showConfirmation(JSON.parse(saved));
    } catch {
      localStorage.removeItem('ridhi_bhavesh_rsvp');
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('guestName');
    const name = nameInput.value.trim();
    if (!name) {
      nameInput.focus();
      return;
    }

    const payload = {
      name,
      phone: document.getElementById('guestPhone').value.trim(),
      attendance: attendanceInput.value,
      guests: document.getElementById('guestCount').value || '1',
      message: document.getElementById('guestMessage').value.trim(),
    };

    localStorage.setItem('ridhi_bhavesh_rsvp', JSON.stringify(payload));
    showConfirmation(payload);
  });

  editBtn?.addEventListener('click', () => {
    confirmation.classList.add('hidden');
    form.classList.remove('hidden');
  });
}

/* --------------------------------------------------------------------------
   VENUE MAP MODAL
   -------------------------------------------------------------------------- */
function initMapModal() {
  const modal = document.getElementById('mapModal');
  const titleEl = document.getElementById('mapModalTitle');
  const venueEl = document.getElementById('mapModalVenue');
  const closeBtn = document.getElementById('closeMapModal');
  const mapsLink = document.getElementById('openGoogleMapsLink');
  const mapButtons = document.querySelectorAll('.map-btn');
  if (!modal) return;

  mapButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const eventName = btn.dataset.event || 'Event Venue';
      const venueName = btn.dataset.venue || 'Wedding Venue';
      titleEl.textContent = eventName;
      venueEl.textContent = venueName;
      mapsLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venueName)}`;
      modal.classList.remove('hidden');
    });
  });

  closeBtn?.addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });
}

/* --------------------------------------------------------------------------
   10. SEND A BLESSING — FLYING BUTTERFLIES
   -------------------------------------------------------------------------- */
function initBlessings() {
  const btn = document.getElementById('sendBlessingBtn');
  const layer = document.getElementById('butterfliesLayer');
  const counterEl = document.getElementById('blessingCounter');
  if (!btn || !layer) return;

  let count = Number(localStorage.getItem('ridhi_bhavesh_blessings') || 0);
  if (count > 0 && counterEl) {
    counterEl.textContent = `${count} blessing${count === 1 ? '' : 's'} sent with love`;
  }

  btn.addEventListener('click', () => {
    count += 1;
    localStorage.setItem('ridhi_bhavesh_blessings', String(count));
    if (counterEl) {
      counterEl.textContent = `${count} blessing${count === 1 ? '' : 's'} sent with love`;
    }

    for (let i = 0; i < 3; i++) {
      const b = document.createElement('span');
      b.className = 'flying-butterfly';
      b.textContent = '🦋';
      b.style.left = `${42 + Math.random() * 16}%`;
      b.style.setProperty('--drift', `${(Math.random() - 0.5) * 140}px`);
      b.style.animationDelay = `${i * 0.22}s`;
      layer.appendChild(b);
      setTimeout(() => b.remove(), 4000);
    }
  });
}

/* --------------------------------------------------------------------------
   AUTO-SCROLL CONTROL
   -------------------------------------------------------------------------- */
function initAutoScroll() {
  const btn = document.getElementById('autoScrollBtn');
  const icon = document.getElementById('autoScrollIcon');
  if (!btn) return;

  let isScrolling = false;
  let rafId = null;

  function step() {
    if (!isScrolling) return;
    window.scrollBy(0, 1.1);
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom) {
      stopAutoScroll();
      return;
    }
    rafId = requestAnimationFrame(step);
  }

  function startAutoScroll() {
    isScrolling = true;
    btn.classList.add('active');
    if (icon) icon.textContent = '❚❚';
    rafId = requestAnimationFrame(step);
  }

  function stopAutoScroll() {
    isScrolling = false;
    btn.classList.remove('active');
    if (icon) icon.textContent = '▶';
    if (rafId) cancelAnimationFrame(rafId);
  }

  btn.addEventListener('click', () => {
    if (isScrolling) stopAutoScroll();
    else startAutoScroll();
  });

  // Pause auto-scroll if user scrolls manually via wheel or touch
  window.addEventListener('wheel', () => { if (isScrolling) stopAutoScroll(); }, { passive: true });
  window.addEventListener('touchstart', () => { if (isScrolling) stopAutoScroll(); }, { passive: true });
}

/* --------------------------------------------------------------------------
   SOFT AMBIENT MUSIC SYNTHESIZER (NO EXTERNAL AUDIO NEEDED)
   -------------------------------------------------------------------------- */
function initMusicPlayer() {
  const btn = document.getElementById('musicToggleBtn');
  if (!btn) return;

  let audioCtx = null;
  let playing = false;
  let loopTimer = null;

  // Gentle Indian pentatonic / Raag Bhopali-inspired notes (C4, D4, E4, G4, A4, C5)
  const melody = [261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66];
  let stepIdx = 0;

  function playNote(freq) {
    if (!audioCtx || !playing) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.045, audioCtx.currentTime + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.2);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 2.3);
  }

  function start() {
    if (playing) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    playing = true;
    btn.classList.add('playing');

    playNote(melody[stepIdx % melody.length]);
    stepIdx += 1;

    loopTimer = setInterval(() => {
      playNote(melody[stepIdx % melody.length]);
      stepIdx += 1;
    }, 1450);
  }

  function stop() {
    playing = false;
    btn.classList.remove('playing');
    if (loopTimer) {
      clearInterval(loopTimer);
      loopTimer = null;
    }
  }

  btn.addEventListener('click', () => {
    if (playing) stop();
    else start();
  });

  musicController = {
    start,
    stop,
    isPlaying: () => playing,
  };
}
