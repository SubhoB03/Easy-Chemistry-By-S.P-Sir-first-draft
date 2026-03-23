/* ============================================================
   script.js — Easy Chemistry by S.P. Sir | New-Age Dark Edition
   §1  Custom Cursor (dot + lagging ring)
   §2  Nav scroll effect
   §3  Mobile drawer
   §4  Smooth anchor scroll
   §5  Hero particle network (canvas)
   §6  Marquee builder
   §7  Typed text animation
   §8  Counter animation
   §9  Scroll reveal observer
   §10 Counter trigger observer
   §11 Form submission handler
   ============================================================ */


/* ─────── §1 CUSTOM CURSOR ─────────────────────────────────── */
const curDot  = document.getElementById('cur');
const curRing = document.getElementById('cur-r');
let rx = 0, ry = 0, mx = 0, my = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  curDot.style.left = mx + 'px';
  curDot.style.top  = my + 'px';
});

(function ringLoop() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  curRing.style.left = rx + 'px';
  curRing.style.top  = ry + 'px';
  requestAnimationFrame(ringLoop);
})();


/* ─────── §2 NAVBAR SCROLL ──────────────────────────────────── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', scrollY > 60);
});


/* ─────── §3 MOBILE DRAWER ──────────────────────────────────── */
document.getElementById('ham').onclick = () =>
  document.getElementById('drawer').classList.add('open');

document.getElementById('dClose').onclick = () =>
  document.getElementById('drawer').classList.remove('open');

document.querySelectorAll('.dl').forEach(l =>
  l.addEventListener('click', () =>
    document.getElementById('drawer').classList.remove('open')
  )
);


/* ─────── §4 SMOOTH ANCHOR SCROLL ──────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});


/* ─────── §5 HERO PARTICLE NETWORK ─────────────────────────── */
const canvas = document.getElementById('pcanvas');
const ctx    = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width  = innerWidth;
  canvas.height = innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// 65 particles — alternating violet and cyan tints on dark bg
const particles = Array.from({ length: 65 }, () => ({
  x:  Math.random() * innerWidth,
  y:  Math.random() * innerHeight,
  r:  Math.random() * 2.2 + 0.5,
  vx: (Math.random() - 0.5) * 0.9,
  vy: (Math.random() - 0.5) * 0.9,
  o:  Math.random() * 0.6 + 0.35,
  // alternate particle tint: violet or cyan
  hue: Math.random() > 0.5 ? '129,140,248' : '34,211,238',
}));

(function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0)             p.x = canvas.width;
    if (p.x > canvas.width)  p.x = 0;
    if (p.y < 0)             p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.hue}, ${p.o * 0.85})`;
    ctx.fill();
  });

  // Connection lines between close particles
  particles.forEach((p, i) => {
    particles.slice(i + 1).forEach(q => {
      const dist = Math.hypot(q.x - p.x, q.y - p.y);
      if (dist < 115) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(129,140,248,${0.055 * (1 - dist / 115)})`;
        ctx.lineWidth   = 0.6;
        ctx.stroke();
      }
    });
  });

  requestAnimationFrame(drawParticles);
})();


/* ─────── §6 MARQUEE BUILDER ────────────────────────────────── */
const mqItems = [
  'Physical Chemistry', 'Organic Chemistry', 'Inorganic Chemistry',
  'NEET Chemistry', 'JEE Main & Advanced', 'WBCHSE Board Prep',
  'Chemical Bonding', 'Thermodynamics', 'Electrochemistry',
  'Reaction Mechanisms', 'Coordination Compounds', 'Board Exam Excellence'
];
const mqTrack = document.getElementById('mq');
[...mqItems, ...mqItems].forEach(text => {
  const span = document.createElement('span');
  span.className   = 'mi';
  span.textContent = text;
  mqTrack.appendChild(span);
});


/* ─────── §7 TYPED TEXT ANIMATION ──────────────────────────── */
const typedWords = ['Precision.', 'Confidence.', 'Excellence.', 'Victory.'];
let wi = 0, ci = 0, del = false;
const typedEl = document.getElementById('typed-text');
typedEl.innerHTML = '<span class="tycur"></span>';

(function typeLoop() {
  const w = typedWords[wi];
  if (!del) {
    ci++;
    typedEl.innerHTML = w.slice(0, ci) + '<span class="tycur"></span>';
    if (ci === w.length) { del = true; setTimeout(typeLoop, 1900); return; }
  } else {
    ci--;
    typedEl.innerHTML = w.slice(0, ci) + '<span class="tycur"></span>';
    if (ci === 0) { del = false; wi = (wi + 1) % typedWords.length; }
  }
  setTimeout(typeLoop, del ? 52 : 92);
})();


/* ─────── §8 COUNTER ANIMATION ─────────────────────────────── */
function animateCounter(el) {
  const target = +el.dataset.target;
  const t0     = performance.now();
  const dur    = 2200;
  (function step(now) {
    const p = Math.min((now - t0) / dur, 1);
    const e = 1 - Math.pow(1 - p, 3);          // ease-out cubic
    el.textContent = Math.floor(e * target).toLocaleString();
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString();
  })(t0);
}


/* ─────── §9 SCROLL REVEAL OBSERVER ────────────────────────── */
document.querySelectorAll('.rv').forEach(el => {
  new IntersectionObserver((entries, obs) => {
    if (entries[0].isIntersecting) {
      el.classList.add('in');
      obs.unobserve(el);
    }
  }, { threshold: 0.12 }).observe(el);
});


/* ─────── §10 COUNTER OBSERVER ─────────────────────────────── */
const seen = new Set();
document.querySelectorAll('[data-target]').forEach(el => {
  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !seen.has(el)) {
      seen.add(el);
      animateCounter(el);
    }
  }, { threshold: 0.5 }).observe(el);
});


/* ─────── §11 FORM SUBMISSION ───────────────────────────────── */
function fSub(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.fsub');
  btn.textContent      = '✓ Enquiry Sent!';
  btn.style.background = 'linear-gradient(135deg,#059669,#10b981)';
  setTimeout(() => {
    btn.textContent      = 'Send Enquiry →';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
}


/* ─────── §12 UNIVERSAL SLIDER FACTORY ─────────────────────── */
function makeSlider({ trackId, prevId, nextId, dotsId, autoInterval, visibleCount }) {
  const track  = document.getElementById(trackId);
  const prev   = document.getElementById(prevId);
  const next   = document.getElementById(nextId);
  const dotsEl = document.getElementById(dotsId);
  if (!track) return;

  const cards = Array.from(track.children);
  const total  = cards.length;
  let current  = 0;
  let timer;

  /* — responsive visible count — */
  function getVisible() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 960) return Math.min(2, visibleCount);
    return visibleCount;
  }

  /* — set card widths based on viewport — */
  function sizeCards() {
    const vis = getVisible();
    const gap = 20;
    const vw  = track.parentElement.offsetWidth;
    const w   = (vw - gap * (vis - 1)) / vis;
    cards.forEach(c => {
      c.style.flex        = `0 0 ${w}px`;
      c.style.maxWidth    = `${w}px`;
      c.style.marginRight = `${gap}px`;
    });
    goTo(current, false);
  }

  /* — create dot indicators — */
  function buildDots() {
    if (!dotsEl) return;
    dotsEl.innerHTML = '';
    const vis  = getVisible();
    const pages = Math.ceil(total / vis);
    for (let i = 0; i < pages; i++) {
      const d = document.createElement('button');
      d.className   = 'sdot';
      d.setAttribute('aria-label', `Slide ${i + 1}`);
      d.addEventListener('click', () => goTo(i * vis));
      dotsEl.appendChild(d);
    }
    updateDots();
  }

  function updateDots() {
    if (!dotsEl) return;
    const vis   = getVisible();
    const page  = Math.floor(current / vis);
    Array.from(dotsEl.children).forEach((d, i) => {
      d.classList.toggle('active', i === page);
    });
  }

  /* — go to slide index — */
  function goTo(index, animate = true) {
    const vis = getVisible();
    const max = Math.max(0, total - vis);
    current   = Math.max(0, Math.min(index, max));
    const gap = 20;
    const cardW = cards[0] ? cards[0].offsetWidth + gap : 0;
    track.style.transition = animate ? 'transform 0.55s cubic-bezier(.4,0,.2,1)' : 'none';
    track.style.transform  = `translateX(-${current * cardW}px)`;
    updateDots();
  }

  function goNext() { goTo(current + getVisible()); }
  function goPrev() { goTo(current - getVisible()); }

  /* — auto loop wraps back to start — */
  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => {
      const vis = getVisible();
      if (current + vis >= total) goTo(0);
      else goNext();
    }, autoInterval);
  }

  /* — event listeners — */
  if (next) next.addEventListener('click', () => { goNext(); startAuto(); });
  if (prev) prev.addEventListener('click', () => { goPrev(); startAuto(); });

  track.parentElement.addEventListener('mouseenter', () => clearInterval(timer));
  track.parentElement.addEventListener('mouseleave', startAuto);

  /* — resize handler — */
  window.addEventListener('resize', () => { sizeCards(); buildDots(); });

  /* — init — */
  sizeCards();
  buildDots();
  startAuto();
}

/* — Instantiate all three sliders — */
makeSlider({
  trackId:       'courseTrack',
  prevId:        'coursePrev',
  nextId:        'courseNext',
  dotsId:        'courseDots',
  autoInterval:  3200,
  visibleCount:  3
});

makeSlider({
  trackId:       'storyTrack',
  prevId:        'storyPrev',
  nextId:        'storyNext',
  dotsId:        'storyDots',
  autoInterval:  4000,
  visibleCount:  3
});

makeSlider({
  trackId:       'reviewTrack',
  prevId:        'reviewPrev',
  nextId:        'reviewNext',
  dotsId:        'reviewDots',
  autoInterval:  4000,
  visibleCount:  3
});


/* ─────── §13 STORY CARD READ MORE ─────────────────────────── */
(function initReadMore() {
  const CLAMP_LINES = 5;
  const LINE_H      = 1.85;   /* matches line-height in .s-quote */
  const FONT_SIZE   = 13.92;  /* 0.87rem × 16px */
  const MAX_H       = Math.ceil(CLAMP_LINES * LINE_H * FONT_SIZE); /* ~128px */

  let currentExpanded = null; /* track which card is open */

  function collapseCard(card) {
    if (!card) return;
    card.classList.remove('sc-expanded');
    const btn = card.querySelector('.s-read-more');
    if (btn) btn.innerHTML = 'Read More <span class="s-rm-arrow">↓</span>';
    currentExpanded = null;
  }

  /* Inject a Read More button into every story card whose quote overflows */
  document.querySelectorAll('#storyTrack .story-card').forEach(card => {
    const quote = card.querySelector('.s-quote');
    if (!quote) return;

    /* Check if text actually overflows the clamped height */
    const clampedH  = MAX_H;
    const naturalH  = quote.scrollHeight;

    if (naturalH <= clampedH + 4) return; /* fits — no button needed */

    /* Build button */
    const btn = document.createElement('button');
    btn.className   = 's-read-more';
    btn.innerHTML   = 'Read More <span class="s-rm-arrow">↓</span>';
    btn.setAttribute('aria-label', 'Read more of this story');

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const isExpanded = card.classList.contains('sc-expanded');

      /* Collapse previously open card first */
      if (currentExpanded && currentExpanded !== card) {
        collapseCard(currentExpanded);
      }

      if (isExpanded) {
        collapseCard(card);
      } else {
        card.classList.add('sc-expanded');
        btn.innerHTML = 'Show Less <span class="s-rm-arrow">↓</span>';
        currentExpanded = card;
      }
    });

    /* Insert button right after the quote paragraph */
    quote.insertAdjacentElement('afterend', btn);
  });

  /* Collapse on scroll */
  let scrollTimer;
  window.addEventListener('scroll', function () {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      if (currentExpanded) collapseCard(currentExpanded);
    }, 120);
  }, { passive: true });

})();
