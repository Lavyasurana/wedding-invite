/* ==========================================================================
   RIDHI & BHAVESH — ROYAL INDIAN WEDDING INVITATION
   Reusable Components: DecorativeSectionHeading, EventDetailsPage,
   CouplePhotoFrame / GalleryPhotoFrame, RSVPLayout, InvitationPageLayout
   ========================================================================== */

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  renderDecorativeSectionHeadings();
  renderEventArchFrames();
  renderMetaIcons();
  renderGalleryPhotoFrame();
  prepareHeroNames();
  initGateAndCurtains();
  initFallingPetals();
  initScratchHeart();
  initSaveTheDateICS();
  initCountdown();
  initRSVP();
  initMapModal();
  initBlessings();
  initAutoScroll();
  initMusicPlayer();
});

const PASTEL_BUTTERFLY_SVG = `
  <svg viewBox="0 0 40 36" width="24" height="22" aria-hidden="true">
    <path d="M20,16 C14,4 3,4 4,14 C5,20 13,21 20,18 Z" fill="#E8C9C0" stroke="#B49A73" stroke-width="0.8" />
    <path d="M20,16 C26,4 37,4 36,14 C35,20 27,21 20,18 Z" fill="#E8C9C0" stroke="#B49A73" stroke-width="0.8" />
    <path d="M20,19 C14,21 7,26 10,31 C13,34 18,28 20,21 Z" fill="#FAF7F0" stroke="#C6A46C" stroke-width="0.7" />
    <path d="M20,19 C26,21 33,26 30,31 C27,34 22,28 20,21 Z" fill="#FAF7F0" stroke="#C6A46C" stroke-width="0.7" />
    <line x1="20" y1="11" x2="20" y2="26" stroke="#B49A73" stroke-width="1.2" stroke-linecap="round" />
  </svg>
`;

/* --------------------------------------------------------------------------
   COMPONENT: DecorativeSectionHeading
   -------------------------------------------------------------------------- */
function renderDecorativeSectionHeadings() {
  document.querySelectorAll('.decorative-heading').forEach((el) => {
    const eyebrow = el.dataset.eyebrow || '';
    const title = el.dataset.title || '';
    el.innerHTML = `
      <p class="section-eyebrow">${eyebrow}</p>
      <h2 class="section-script-title">${title}</h2>
    `;
  });
}

/* --------------------------------------------------------------------------
   COMPONENT: EventDetailsPage & RSVPLayout Thin 1px Double Gold Arch Frames
   -------------------------------------------------------------------------- */
function renderEventArchFrames() {
  const cards = document.querySelectorAll('.mughal-arch-card');
  const svgMarkup = `
    <svg class="arch-svg-frame" viewBox="0 0 400 560" preserveAspectRatio="none" aria-hidden="true">
      <path d="M200,8 Q228,36 276,42 Q314,70 356,76 Q388,108 388,154 L388,542 Q388,552 378,552 L22,552 Q12,552 12,542 L12,154 Q12,108 44,76 Q86,70 124,42 Q172,36 200,8 Z"
            fill="#FAF7F0" fill-opacity="0.92" stroke="#C6A46C" stroke-width="1" stroke-opacity="0.75" vector-effect="non-scaling-stroke" />
      <path d="M200,14 Q226,40 273,46 Q310,73 350,79 Q381,110 381,155 L381,537 Q381,545 373,545 L27,545 Q19,545 19,537 L19,155 Q19,110 50,79 Q90,73 127,46 Q174,40 200,14 Z"
            fill="none" stroke="#B49A73" stroke-width="0.75" stroke-opacity="0.45" vector-effect="non-scaling-stroke" />
    </svg>
  `;
  cards.forEach((card) => card.insertAdjacentHTML('afterbegin', svgMarkup));

  document.querySelectorAll('.arch-butterfly').forEach((el) => {
    el.innerHTML = PASTEL_BUTTERFLY_SVG;
  });

  const blessingIcon = document.querySelector('.blessing-btn-icon');
  if (blessingIcon) blessingIcon.innerHTML = PASTEL_BUTTERFLY_SVG;
}

function renderMetaIcons() {
  const icons = {
    calendar: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    map: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
  };
  document.querySelectorAll('.meta-svg').forEach((el) => {
    const key = el.dataset.icon;
    if (icons[key]) el.innerHTML = icons[key];
  });
}

/* --------------------------------------------------------------------------
   COMPONENT: CouplePhotoFrame & GalleryPhotoFrame (Consistent Sage & Pearl Frame)
   -------------------------------------------------------------------------- */
function renderGalleryPhotoFrame() {
  const mount = document.getElementById('galleryMount');
  if (!mount) return;

  const photos = [
    { src: 'images/couple-1.jpg', alt: 'Ridhi and Bhavesh — Sacred Steps', caption: 'Golden Hour Promises' },
    { src: 'images/couple-2.jpg', alt: 'Ridhi and Bhavesh — Palace Colonnade', caption: 'Royal Heritage' },
    { src: 'images/couple-3.jpg', alt: 'Ridhi and Bhavesh — Courtyard Joy', caption: 'Forever Begins' },
  ];

  const floralEmbellishment = `
    <svg viewBox="0 0 90 30" width="72" height="24" aria-hidden="true">
      <ellipse cx="22" cy="15" rx="10" ry="4" transform="rotate(-15 22 15)" fill="#A4AD8D" />
      <ellipse cx="68" cy="15" rx="10" ry="4" transform="rotate(15 68 15)" fill="#A4AD8D" />
      <circle cx="45" cy="15" r="9" fill="#E8C9C0" stroke="#B49A73" stroke-width="0.7" />
      <circle cx="45" cy="15" r="3.5" fill="#FAF7F0" />
    </svg>
  `;

  mount.innerHTML = `
    <div class="ornate-gallery-wrap">
      <button class="gallery-arrow gallery-prev" id="galleryPrev" type="button" aria-label="Previous photo">‹</button>
      <div class="ornate-sage-frame">
        <div class="frame-floral-top">${floralEmbellishment}</div>
        <div class="frame-pearl-border">
          <div class="gallery-viewport" id="galleryViewport" title="Tap to view full screen">
            ${photos
              .map(
                (p, i) =>
                  `<img src="${p.src}" alt="${p.alt}" class="gallery-slide ${i === 0 ? 'active' : ''}" data-caption="${p.caption}" />`
              )
              .join('')}
          </div>
        </div>
        <div class="frame-floral-bottom">${floralEmbellishment}</div>
      </div>
      <button class="gallery-arrow gallery-next" id="galleryNext" type="button" aria-label="Next photo">›</button>
    </div>
    <div class="gallery-dots" id="galleryDots">
      ${photos
        .map((_, i) => `<button class="dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Photo ${i + 1}"></button>`)
        .join('')}
    </div>
  `;

  const slides = mount.querySelectorAll('.gallery-slide');
  const dots = mount.querySelectorAll('.dot');
  const prevBtn = document.getElementById('galleryPrev');
  const nextBtn = document.getElementById('galleryNext');
  const viewport = document.getElementById('galleryViewport');

  let current = 0;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  prevBtn?.addEventListener('click', () => showSlide(current - 1));
  nextBtn?.addEventListener('click', () => showSlide(current + 1));
  dots.forEach((dot) => dot.addEventListener('click', () => showSlide(Number(dot.dataset.index))));

  // Full-screen Lightbox
  const lightbox = document.getElementById('albumLightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCaption');
  const lbCount = document.getElementById('lightboxCounter');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');

  function updateLightbox(idx) {
    showSlide(idx);
    lbImg.src = photos[current].src;
    lbImg.alt = photos[current].alt;
    lbCap.textContent = photos[current].caption;
    lbCount.textContent = `${current + 1} / ${photos.length}`;
  }

  viewport?.addEventListener('click', () => {
    updateLightbox(current);
    lightbox?.classList.remove('hidden');
  });

  lbPrev?.addEventListener('click', () => updateLightbox(current - 1));
  lbNext?.addEventListener('click', () => updateLightbox(current + 1));
  lbClose?.addEventListener('click', () => lightbox?.classList.add('hidden'));
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.add('hidden');
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') lightbox.classList.add('hidden');
    if (e.key === 'ArrowLeft') updateLightbox(current - 1);
    if (e.key === 'ArrowRight') updateLightbox(current + 1);
  });
}

/* --------------------------------------------------------------------------
   OPENING GATE, CURTAIN REVEAL & HERO CALLIGRAPHY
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
    setTimeout(() => ch.classList.add('shown'), idx * 165);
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
    setTimeout(() => curtain.classList.add('hidden'), 1200);
  }

  function openGate() {
    if (hasOpened) return;
    hasOpened = true;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    gate.classList.add('opening');

    if (musicController && sessionStorage.getItem('ridhi_bhavesh_music') !== 'off') {
      musicController.start();
    }

    setTimeout(() => curtain.classList.add('parted'), 320);
    setTimeout(() => gate.classList.add('hidden'), 1300);
    curtainTimer = setTimeout(finishIntro, 4500);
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

function initFallingPetals() {
  const container = document.getElementById('heroPetals');
  if (!container) return;

  for (let i = 0; i < 12; i++) {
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
   SCRATCH-TO-REVEAL HEART & .ICS DOWNLOAD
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
  grad.addColorStop(0, '#B2BA9E');
  grad.addColorStop(0.5, '#A4AD8D');
  grad.addColorStop(1, '#899473');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 130; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.2)' : 'rgba(198,164,108,0.2)';
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.6 + 0.5, 0, Math.PI * 2);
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
    const colors = ['#C6A46C', '#A4AD8D', '#667B5B', '#E8C9C0'];
    for (let i = 0; i < 18; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.setProperty('--tx', `${(Math.random() - 0.5) * 180}px`);
      piece.style.setProperty('--ty', `${(Math.random() - 0.6) * 170}px`);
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

  canvas.addEventListener('pointerup', () => { isDrawing = false; checkRevealProgress(); });
  canvas.addEventListener('pointercancel', () => { isDrawing = false; });
}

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
   COUNTDOWN TIMER — TARGET: 20 FEB 2027, 6:00 PM IST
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
    daysEl.textContent = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0');
    hoursEl.textContent = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0');
    minsEl.textContent = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0');
    secsEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* --------------------------------------------------------------------------
   RSVP FORM (RSVPLayout)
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
   SEND A BLESSING — BUTTERFLY & QUOTE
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
   AUTO-SCROLL & INSTRUMENTAL MUSIC (REMEMBERS SESSION)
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

function initMusicPlayer() {
  const btn = document.getElementById('musicToggleBtn');
  if (!btn) return;

  let audioCtx = null;
  let playing = false;
  let loopTimer = null;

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
