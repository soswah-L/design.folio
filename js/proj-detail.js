/* ========================================
   work-1.js
   - Smooth scroll (custom lerp-based)
   - Sticky sidebar: unstick when bottom of
     sidebar aligns with bottom of content
   - Image reveal on scroll
======================================== */

(function () {
  'use strict';

  /* ── 1. SMOOTH SCROLL (lerp) ─────────────────────────── */
  const LERP = 0.1; // 0–1, lower = smoother/slower
  let currentY = window.scrollY;
  let targetY  = window.scrollY;
  let rafId    = null;
  let isScrolling = false;

  // Capture wheel/touch to set targetY
  window.addEventListener('wheel', (e) => {
    e.preventDefault();
    targetY += e.deltaY * 0.8;
    targetY  = Math.max(0, Math.min(targetY, maxScroll()));
    if (!isScrolling) startLoop();
  }, { passive: false });

  // Touch support
  let touchStartY = 0;
  window.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    const dy = touchStartY - e.touches[0].clientY;
    touchStartY = e.touches[0].clientY;
    targetY += dy * 1.2;
    targetY  = Math.max(0, Math.min(targetY, maxScroll()));
    if (!isScrolling) startLoop();
  }, { passive: true });

  // Keyboard arrows / page up/down / home/end
  window.addEventListener('keydown', (e) => {
    const map = {
      ArrowDown:  80,
      ArrowUp:   -80,
      PageDown:   window.innerHeight * 0.85,
      PageUp:    -window.innerHeight * 0.85,
      Home:      -999999,
      End:        999999,
    };
    if (map[e.key] !== undefined) {
      e.preventDefault();
      targetY += map[e.key];
      targetY  = Math.max(0, Math.min(targetY, maxScroll()));
      if (!isScrolling) startLoop();
    }
  });

  function maxScroll() {
    return document.documentElement.scrollHeight - window.innerHeight;
  }

  function startLoop() {
    isScrolling = true;
    rafId = requestAnimationFrame(loop);
  }

  function loop() {
    currentY += (targetY - currentY) * LERP;

    // Snap when very close
    if (Math.abs(targetY - currentY) < 0.5) {
      currentY = targetY;
      window.scrollTo(0, currentY);
      isScrolling = false;
      return;
    }

    window.scrollTo(0, currentY);
    rafId = requestAnimationFrame(loop);
  }

  /* ── 2. STICKY SIDEBAR ───────────────────────────────── */
  const sidebar     = document.querySelector('.case-sidebar');
  const sidebarInner = document.querySelector('.sidebar-inner');
  const caseContent  = document.querySelector('.case-content');
  const header       = document.querySelector('.site-header');
  
  function updateSidebar() {
    const navEl = document.getElementById('navbar');
  if (!sidebar) return;
  console.log('sidebar top:', sidebar.style.top);

  if (window.innerWidth <= 900) {
    sidebar.style.position = '';
    sidebar.style.top = '';
    return;
  }

  const navH = navEl ? navEl.offsetHeight : 80;

  sidebar.style.position = 'sticky';
  sidebar.style.top = navH + 'px';
}

  // Make parent relative so absolute positioning works
  document.addEventListener('DOMContentLoaded', () => {
    const layout = document.querySelector('.case-layout');
    if (layout) layout.style.position = 'relative';
  });

  window.addEventListener('scroll', updateSidebar, { passive: true });
  window.addEventListener('resize', updateSidebar);
  document.addEventListener('DOMContentLoaded', updateSidebar);

  /* ── 3. IMAGE REVEAL ON SCROLL ───────────────────────── */
  function setupImageReveal() {
    const images = document.querySelectorAll('.case-image');
    if (!images.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    });

    images.forEach((img) => observer.observe(img));
  }

  document.addEventListener('DOMContentLoaded', setupImageReveal);



})();

const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical', // vertical, horizontal
  gestureDirection: 'vertical', // vertical, horizontal, both
  smoothWheel: true,
  touchMultiplier: 2,
  infinite: false,
});

// ── Nav: add border on scroll ──────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Scroll Reveal ───────────────────────────────
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // fire once
    }
  });
}, {
  threshold: 0.05
});


revealElements.forEach(el => revealObserver.observe(el));

const setNavHeight = () => {
  const nav = document.getElementById('navbar');
  if (nav) document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
};

setNavHeight();
window.addEventListener('resize', setNavHeight);

// ── Image Lightbox ──────────────────────────────
function setupLightbox() {
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  lightbox.innerHTML = `
    <div class="lightbox-backdrop"></div>
    <div class="lightbox-inner">
      <img class="lightbox-img" src="" alt="">
      <button class="lightbox-close">✕</button>
    </div>
  `;
  document.body.appendChild(lightbox);

  // Open on case-image click
  document.querySelectorAll('.case-image img').forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      lightbox.querySelector('.lightbox-img').src = img.src;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close
  const close = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  lightbox.querySelector('.lightbox-close').addEventListener('click', close);
  lightbox.querySelector('.lightbox-backdrop').addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

document.addEventListener('DOMContentLoaded', setupLightbox);