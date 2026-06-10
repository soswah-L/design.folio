// ── Nav border on scroll ───────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Lenis smooth scroll ────────────────────────
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  touchMultiplier: 2,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// ── Form: ready for email integration ─────────
// To connect to Formspree:
// 1. Go to https://formspree.io and create a free account
// 2. Create a new form and copy your form ID
// 3. Replace the form action="#" with action="https://formspree.io/f/YOUR_ID"
// 4. Change method to "POST" — done, no backend needed

const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // UI feedback — swap to sending state
    const btn = form.querySelector('.form-submit');
    const btnText = btn.querySelector('.form-submit-text');
    const original = btnText.textContent;

    btnText.textContent = 'Sending…';
    btn.disabled = true;

    // Simulate send for UI purposes
    // Remove this timeout block when Formspree is connected
    setTimeout(() => {
      btnText.textContent = 'Message sent!';
      btn.style.background = '#4a7c59';
      setTimeout(() => {
        btnText.textContent = original;
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
      }, 2500);
    }, 1000);
  });
}
