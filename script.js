/* ==========================================================================
   RIDHI & BHAVESH — ROYAL PALACE WEDDING INVITATION INTERACTIVITY
   ========================================================================== */

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  injectMughalArchFrames();
  injectMetaIcons();
  injectRoyalDividers();
  prepareHeroNames();
  initGateAndCurtains();
  initFallingPetals();
  initScratchHeart();
  initSaveTheDateICS();
  initCountdown();
  initEditorialLightbox();
  initRSVP();
  initMapModal();
  initBlessings();
  initAutoScroll();
  initMusicPlayer();
  initPremiumAtmosphere();
});

const PASTEL_BUTTERFLY_SVG = `
  <svg viewBox="0 0 40 36" width="26" height="24" aria-hidden="true">
    <path d="M20,16 C14,4 3,4 4,14 C5,20 13,21 20,18 Z" fill="#E8C9C0" stroke="#A88955" stroke-width="0.9" />
    <path d="M20,16 C26,4 37,4 36,14 C35,20 27,21 20,18 Z" fill="#E8C9C0" stroke="#A88955" stroke-width="0.9" />
    <path d="M20,19 C14,21 7,26 10,31 C13,34 18,28 20,21 Z" fill="#FAF7F0" stroke="#C6A46C" stroke-width="0.8" />
    <path d="M20,19 C26,21 33,26 30,31 C27,34 22,28 20,21 Z" fill="#FAF7F0" stroke="#C6A46C" stroke-width="0.8" />
    <line x1="20" y1="11" x2="20" y2="26" stroke="#A88955" stroke-width="1.3" stroke-linecap="round" />
  </svg>
`;

/* --------------------------------------------------------------------------
   1. CUSPED MUGHAL ARCH FRAMES & MANDALA WATERMARKS
   -------------------------------------------------------------------------- */
function injectMughalArchFrames() {
  const cards = document.querySelectorAll('.mughal-arch-card');
  const svgMarkup = `
    <svg class="arch-svg-frame" viewBox="0 0 400 560" preserveAspectRatio="none" aria-hidden="true">
      <path d="M200,8 Q228,36 276,42 Q314,70 356,76 Q388,108 388,154 L388,542 Q388,552 378,552 L22,552 Q12,552 12,542 L12,154 Q12,108 44,76 Q86,70 124,42 Q172,36 200,8 Z"
            fill="rgba(250, 247, 240, 0.54)" stroke="#C6A46C" stroke-width="1.8" vector-effect="non-scaling-stroke" />
      <path d="M200,15 Q226,41 273,47 Q310,74 350,80 Q381,111 381,156 L381,537 Q381,545 373,545 L27,545 Q19,545 19,537 L19,156 Q19,111 50,80 Q90,74 127,47 Q174,41 200,15 Z"
            fill="none" stroke="#E5D7BE" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round" vector-effect="non-scaling-stroke" />
      <path d="M200,22 Q224,46 270,52 Q306,78 345,84 Q374,114 374,158 L374,532 Q374,538 368,538 L32,538 Q26,538 26,532 L26,158 Q26,114 55,84 Q94,78 130,52 Q176,46 200,22 Z"
            fill="none" stroke="#C6A46C" stroke-width="0.9" stroke-opacity="0.7" vector-effect="non-scaling-stroke" />
    </svg>
    <svg class="card-floral-corners" viewBox="0 0 360 500" preserveAspectRatio="none" aria-hidden="true">
      <!-- Delicate romantic rosebud & leaf corner flourishes -->
      <g fill="none" stroke="#C6A46C" stroke-opacity="0.35" stroke-width="1.1">
        <path d="M24,476 Q46,458 64,476 M24,476 Q42,454 24,436" />
        <path d="M336,476 Q314,458 296,476 M336,476 Q318,454 336,436" />
      </g>
      <g fill="#E8C9C0" fill-opacity="0.45">
        <circle cx="36" cy="464" r="5" />
        <circle cx="324" cy="464" r="5" />
      </g>
      <g fill="#A8AD91" fill-opacity="0.38">
        <ellipse cx="48" cy="468" rx="7" ry="3" transform="rotate(-20 48 468)" />
        <ellipse cx="312" cy="468" rx="7" ry="3" transform="rotate(20 312 468)" />
      </g>
    </svg>
  `;
  cards.forEach((card) => card.insertAdjacentHTML('afterbegin', svgMarkup));

  // Add continuous themed motion particles inside each event card
  document.querySelectorAll('.event-card').forEach((card) => {
    const theme = card.dataset.theme || 'wedding';
    const layer = document.createElement('div');
    layer.className = 'card-motion-layer';
    layer.setAttribute('aria-hidden', 'true');

    for (let i = 0; i < 12; i++) {
      const p = document.createElement('span');
      p.className = `motion-particle particle-${theme}`;
      p.style.left = `${8 + Math.random() * 84}%`;
      p.style.top = `${10 + Math.random() * 80}%`;
      p.style.animationDuration = `${5 + Math.random() * 6}s`;
      p.style.animationDelay = `${Math.random() * -6}s`;
      if (i % 3 === 0) p.classList.add('particle-lg');
      layer.appendChild(p);
    }
    card.insertAdjacentElement('afterbegin', layer);
  });

  document.querySelectorAll('.arch-butterfly').forEach((el) => {
    el.innerHTML = PASTEL_BUTTERFLY_SVG;
  });

  const blessingIcon = document.querySelector('.blessing-btn-icon');
  if (blessingIcon) blessingIcon.innerHTML = PASTEL_BUTTERFLY_SVG;
}

/* --------------------------------------------------------------------------
   FINE-LINE ANTIQUE GOLD ICONS FOR EVENT METADATA
   -------------------------------------------------------------------------- */
function injectMetaIcons() {
  const icons = {
    calendar: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    map: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
  };
  document.querySelectorAll('.meta-svg').forEach((el) => {
    const key = el.dataset.icon;
    if (icons[key]) el.innerHTML = icons[key];
  });
}

/* --------------------------------------------------------------------------
   ORNATE ROYAL LOTUS DIVIDERS
   -------------------------------------------------------------------------- */
function injectRoyalDividers() {
  const sectionIds = ['save-the-date', 'celebrations', 'countdown', 'moments', 'rsvp', 'thank-you'];
  const dividerHtml = `
    <div class="royal-divider reveal-on-scroll" aria-hidden="true">
      <svg viewBox="0 0 280 34">
        <line x1="8" y1="17" x2="108" y2="17" stroke="#C6A46C" stroke-width="1" stroke-opacity="0.65" />
        <line x1="172" y1="17" x2="272" y2="17" stroke="#C6A46C" stroke-width="1" stroke-opacity="0.65" />
        <circle cx="114" cy="17" r="2.2" fill="#A88955" />
        <circle cx="166" cy="17" r="2.2" fill="#A88955" />
        <path d="M140,4 C146,11 148,17 140,29 C132,17 134,11 140,4 Z" fill="#E8C9C0" stroke="#A88955" stroke-width="1" />
        <path d="M140,11 C149,12 154,17 156,23 C148,24 143,21 140,17 Z" fill="#A8AD91" opacity="0.85" />
        <path d="M140,11 C131,12 126,17 124,23 C132,24 137,21 140,17 Z" fill="#A8AD91" opacity="0.85" />
      </svg>
    </div>
  `;
  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.insertAdjacentHTML('beforebegin', dividerHtml);
  });
}

/* --------------------------------------------------------------------------
   2 & 3. HERO LETTER-BY-LETTER REVEAL & GATE / CURTAIN OPENING
   -------------------------------------------------------------------------- */
function prepareHeroNames() {
  const container = document.getElementById('heroNames');
  if (!container) return;
  container.querySelectorAll('.name-line, .amp-line').forEach((el) => {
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
  document.querySelectorAll('#heroNames .hero-char').forEach((ch, idx) => {
    setTimeout(() => ch.classList.add('shown'), idx * 170);
  });
}

let musicController = null;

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
    setTimeout(() => curtain.classList.add('hidden'), 1300);
  }

  function openGate() {
    if (hasOpened) return;
    hasOpened = true;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    gate.classList.add('opening');

    // Start music only if user had not explicitly muted it in this session
    if (musicController && sessionStorage.getItem('ridhi_bhavesh_music') !== 'off') {
      musicController.start();
    }

    setTimeout(() => curtain.classList.add('parted'), 320);
    setTimeout(() => gate.classList.add('hidden'), 1300);
    curtainTimer = setTimeout(finishIntro, 4700);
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
   HERO FALLING PETALS
   -------------------------------------------------------------------------- */
function initFallingPetals() {
  const container = document.getElementById('heroPetals');
  if (!container) return;

  for (let i = 0; i < 14; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${8 + Math.random() * 7}s`;
    petal.style.animationDelay = `${Math.random() * 6}s`;
    petal.style.width = `${8 + Math.random() * 6}px`;
    petal.style.height = `${11 + Math.random() * 7}px`;
    container.appendChild(petal);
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

  ctx.save();
  drawHeartPath(ctx);
  ctx.clip();

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#B5BA9F');
  grad.addColorStop(0.5, '#A8AD91');
  grad.addColorStop(1, '#8E9478');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 140; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.22)' : 'rgba(198,164,108,0.22)';
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.8 + 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (w / rect.width),
      y: (e.clientY - rect.top) * (h / rect.height),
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

  function spawnScratchConfetti() {
    const box = document.getElementById('scratchConfetti');
    if (!box) return;
    const colors = ['#C6A46C', '#A88955', '#244B3B', '#E8C9C0'];
    for (let i = 0; i < 20; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.setProperty('--tx', `${(Math.random() - 0.5) * 200}px`);
      piece.style.setProperty('--ty', `${(Math.random() - 0.6) * 180}px`);
      piece.style.setProperty('--rot', `${Math.random() * 360}deg`);
      box.appendChild(piece);
      setTimeout(() => piece.remove(), 1400);
    }
  }

  function checkRevealProgress() {
    if (isRevealed) return;
    const data = ctx.getImageData(60, 50, 200, 180).data;
    let transparent = 0;
    const sampledTotal = data.length / 16;
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] < 40) transparent++;
    }
    if (transparent / sampledTotal > 0.42) {
      isRevealed = true;
      canvas.classList.add('revealed');
      if (hint) hint.style.opacity = '0';
      spawnScratchConfetti();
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
  canvas.addEventListener('pointercancel', () => { isDrawing = false; });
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
    const diff = Math.max(0, targetDate - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(mins).padStart(2, '0');
    const secStr = String(secs).padStart(2, '0');
    if (secsEl.textContent !== secStr) {
      secsEl.textContent = secStr;
      secsEl.classList.remove('tick');
      void secsEl.offsetWidth;
      secsEl.classList.add('tick');
    }
  }

  update();
  setInterval(update, 1000);
}

/* --------------------------------------------------------------------------
   8. EDITORIAL WEDDING ALBUM LIGHTBOX
   -------------------------------------------------------------------------- */
function initEditorialLightbox() {
  const pieces = document.querySelectorAll('.album-piece');
  const lightbox = document.getElementById('albumLightbox');
  const imgEl = document.getElementById('lightboxImg');
  const capEl = document.getElementById('lightboxCaption');
  const countEl = document.getElementById('lightboxCounter');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  if (!pieces.length || !lightbox) return;

  const items = Array.from(pieces).map((p) => ({
    src: p.querySelector('img').getAttribute('src'),
    alt: p.querySelector('img').getAttribute('alt'),
    caption: p.querySelector('.album-caption')?.textContent || '',
  }));

  let current = 0;

  function show(index) {
    current = (index + items.length) % items.length;
    imgEl.src = items[current].src;
    imgEl.alt = items[current].alt;
    capEl.textContent = items[current].caption;
    countEl.textContent = `${current + 1} / ${items.length}`;
  }

  function open(index) {
    show(index);
    lightbox.classList.remove('hidden');
  }

  function close() {
    lightbox.classList.add('hidden');
  }

  pieces.forEach((p) => {
    const idx = Number(p.dataset.index || 0);
    p.addEventListener('click', () => open(idx));
    p.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(idx);
      }
    });
  });

  closeBtn?.addEventListener('click', close);
  prevBtn?.addEventListener('click', () => show(current - 1));
  nextBtn?.addEventListener('click', () => show(current + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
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
  const nameInput = document.getElementById('guestName');
  const nameError = document.getElementById('nameError');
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

  nameInput?.addEventListener('input', () => {
    if (nameError) nameError.textContent = '';
  });

  function showConfirmation(data) {
    form.classList.add('hidden');
    confirmation.classList.remove('hidden');
    const guestNote =
      data.attendance === 'Joyfully accept'
        ? `We can't wait to celebrate with you (${data.guests} ${Number(data.guests) === 1 ? 'guest' : 'guests'}).`
        : `You will be missed, ${data.name}. Thank you for letting us know.`;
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
    const name = nameInput.value.trim();
    if (!name) {
      if (nameError) nameError.textContent = 'Please enter your full name.';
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
  if (!modal) return;

  document.querySelectorAll('.map-btn').forEach((btn) => {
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
   10. SEND A BLESSING — ANIMATED BUTTERFLY & BLESSING QUOTE
   -------------------------------------------------------------------------- */
function initBlessings() {
  const btn = document.getElementById('sendBlessingBtn');
  const input = document.getElementById('blessingInput');
  const layer = document.getElementById('butterfliesLayer');
  const counterEl = document.getElementById('blessingCounter');
  const quoteEl = document.getElementById('latestBlessingQuote');
  if (!btn || !layer) return;

  let count = Number(localStorage.getItem('ridhi_bhavesh_blessings') || 0);
  const savedQuote = localStorage.getItem('ridhi_bhavesh_latest_blessing');

  if (count > 0 && counterEl) {
    counterEl.textContent = `${count} blessing${count === 1 ? '' : 's'} sent with love`;
  }
  if (savedQuote && quoteEl) {
    quoteEl.textContent = `“${savedQuote}”`;
    quoteEl.classList.remove('hidden');
  }

  btn.addEventListener('click', () => {
    count += 1;
    localStorage.setItem('ridhi_bhavesh_blessings', String(count));
    if (counterEl) {
      counterEl.textContent = `${count} blessing${count === 1 ? '' : 's'} sent with love`;
    }

    const note = input?.value.trim();
    if (note && quoteEl) {
      localStorage.setItem('ridhi_bhavesh_latest_blessing', note);
      quoteEl.textContent = `“${note}”`;
      quoteEl.classList.remove('hidden');
      input.value = '';
    }

    for (let i = 0; i < 3; i++) {
      const b = document.createElement('span');
      b.className = 'flying-butterfly';
      b.innerHTML = PASTEL_BUTTERFLY_SVG;
      b.style.left = `${42 + Math.random() * 16}%`;
      b.style.setProperty('--drift', `${(Math.random() - 0.5) * 140}px`);
      b.style.animationDelay = `${i * 0.25}s`;
      layer.appendChild(b);
      setTimeout(() => b.remove(), 4200);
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
    window.scrollBy(0, 1.05);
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

  btn.addEventListener('click', () => (isScrolling ? stopAutoScroll() : startAutoScroll()));
  window.addEventListener('wheel', () => { if (isScrolling) stopAutoScroll(); }, { passive: true });
  window.addEventListener('touchstart', () => { if (isScrolling) stopAutoScroll(); }, { passive: true });
}

/* --------------------------------------------------------------------------
   SOFT INSTRUMENTAL MUSIC SYNTHESIZER (NEVER AUTOPLAYS; REMEMBERS SESSION)
   -------------------------------------------------------------------------- */
function initMusicPlayer() {
  const btn = document.getElementById('musicToggleBtn');
  if (!btn) return;

  let audioCtx = null;
  let playing = false;
  let loopTimer = null;

  // Gentle Raag Bhopali-inspired soft flute/sitar-like sine melody
  const melody = [261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66];
  let stepIdx = 0;

  function playNote(freq) {
    if (!audioCtx || !playing) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.04, audioCtx.currentTime + 0.35);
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
    sessionStorage.setItem('ridhi_bhavesh_music', 'on');
    btn.classList.add('playing');

    playNote(melody[stepIdx % melody.length]);
    stepIdx += 1;
    loopTimer = setInterval(() => {
      playNote(melody[stepIdx % melody.length]);
      stepIdx += 1;
    }, 1500);
  }

  function stop() {
    playing = false;
    sessionStorage.setItem('ridhi_bhavesh_music', 'off');
    btn.classList.remove('playing');
    if (loopTimer) {
      clearInterval(loopTimer);
      loopTimer = null;
    }
  }

  btn.addEventListener('click', () => (playing ? stop() : start()));
  musicController = { start, stop, isPlaying: () => playing };
}

/* --------------------------------------------------------------------------
   RESTRAINED AMBIENT ATMOSPHERE & PROGRESS RIBBON
   -------------------------------------------------------------------------- */
function initPremiumAtmosphere() {
  const bar = document.getElementById('scrollProgressBar');
  if (bar) {
    window.addEventListener(
      'scroll',
      () => {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        bar.style.width = `${pct}%`;
      },
      { passive: true }
    );
  }

  const shimmerLayer = document.getElementById('globalShimmer');
  if (!shimmerLayer) return;

  const auroras = [
    { top: '18%', left: '-12%', color: 'rgba(232, 201, 192, 0.34)', size: '340px', dur: '18s' },
    { top: '38%', left: '54%', color: 'rgba(198, 164, 108, 0.22)', size: '350px', dur: '22s' },
    { top: '58%', left: '-10%', color: 'rgba(168, 173, 145, 0.26)', size: '340px', dur: '20s' },
    { top: '78%', left: '50%', color: 'rgba(232, 201, 192, 0.3)', size: '330px', dur: '24s' },
  ];
  auroras.forEach((cfg, idx) => {
    const orb = document.createElement('div');
    orb.className = 'aurora-blob';
    orb.style.top = cfg.top;
    orb.style.left = cfg.left;
    orb.style.width = cfg.size;
    orb.style.height = cfg.size;
    orb.style.background = `radial-gradient(circle, ${cfg.color} 0%, transparent 70%)`;
    orb.style.animationDuration = cfg.dur;
    orb.style.animationDelay = `${idx * -3}s`;
    shimmerLayer.appendChild(orb);
  });

  const florals = [
    { top: '22%', right: '-40px', size: '170px' },
    { top: '42%', left: '-40px', size: '180px' },
    { top: '64%', right: '-40px', size: '170px' },
    { top: '84%', left: '-35px', size: '165px' },
  ];
  florals.forEach((pos, idx) => {
    const f = document.createElement('div');
    f.className = 'bg-floral-orb';
    f.style.top = pos.top;
    if (pos.left) f.style.left = pos.left;
    if (pos.right) f.style.right = pos.right;
    f.style.width = pos.size;
    f.style.height = pos.size;
    f.style.animationDelay = `${idx * -2.5}s`;
    f.innerHTML = `
      <svg viewBox="0 0 160 160" width="100%" height="100%">
        <g fill="none" stroke="#C6A46C" stroke-opacity="0.35" stroke-width="1.2">
          <path d="M20,130 Q65,95 95,45" />
          <path d="M55,105 Q95,108 125,85" />
        </g>
        <g fill="#E8C9C0" fill-opacity="0.5">
          <circle cx="95" cy="45" r="14" />
          <circle cx="85" cy="42" r="8" fill="#FAF7F0" fill-opacity="0.6" />
          <circle cx="125" cy="85" r="11" />
        </g>
        <g fill="#A8AD91" fill-opacity="0.45">
          <ellipse cx="62" cy="85" rx="14" ry="6" transform="rotate(-35 62 85)" />
          <ellipse cx="105" cy="64" rx="13" ry="5.5" transform="rotate(20 105 64)" />
          <ellipse cx="82" cy="112" rx="13" ry="5.5" transform="rotate(15 82 112)" />
        </g>
      </svg>
    `;
    shimmerLayer.appendChild(f);
  });

  for (let i = 0; i < 16; i++) {
    const mote = document.createElement('span');
    mote.className = 'shimmer-mote';
    mote.style.left = `${6 + Math.random() * 88}%`;
    mote.style.top = `${16 + Math.random() * 80}%`;
    mote.style.animationDuration = `${5 + Math.random() * 5}s`;
    mote.style.animationDelay = `${Math.random() * 4}s`;
    shimmerLayer.appendChild(mote);
  }

  for (let i = 0; i < 16; i++) {
    const p = document.createElement('span');
    p.className = 'ambient-petal';
    p.style.left = `${6 + Math.random() * 88}%`;
    p.style.top = `${16 + Math.random() * 76}%`;
    p.style.animationDuration = `${9 + Math.random() * 7}s`;
    p.style.animationDelay = `${Math.random() * 5}s`;
    shimmerLayer.appendChild(p);
  }
}
