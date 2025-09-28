'use strict';

// Ejecuta todo cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------
  // Efecto: flotación más dinámica
  // --------------------------------------
  document.querySelectorAll('.floating-images img').forEach((img, idx) => {
    if (!img) return;
    img.style.animationDuration = `${8 + idx * 2}s`;
  });

  // --------------------------------------
  // Texto dinámico: Be Creative / Innovative / ...
  // --------------------------------------
  const heroWords = ["Creative", "Innovative", "Bold", "Different", "Future-Ready"];
  let heroWordIndex = 0;
  const changingWordEl = document.querySelector(".changing-word");

  if (changingWordEl) {
    setInterval(() => {
      heroWordIndex = (heroWordIndex + 1) % heroWords.length;
      changingWordEl.textContent = heroWords[heroWordIndex];
    }, 3000);
  }

  // --------------------------------------
  // Fondo (slideshow) con fade
  // --------------------------------------
  const slides = Array.from(document.querySelectorAll('.slide'));
  if (slides.length > 0) {
    let currentSlide = 0;
    if (slides[0]) slides[0].classList.add('active');

    setInterval(() => {
      if (!slides[currentSlide]) return;
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % slides.length;
      if (slides[currentSlide]) slides[currentSlide].classList.add('active');
    }, 5000);
  }

  // --------------------------------------
  // Menú hamburguesa
  // --------------------------------------
  const btn = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');

  if (btn && nav) {
    function toggleMenu(force) {
      const isOpen = typeof force === 'boolean' ? force : !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', isOpen);
      btn.classList.toggle('is-active', isOpen);
      btn.setAttribute('aria-expanded', String(isOpen));
      document.body.classList.toggle('no-scroll', isOpen);
    }

    btn.addEventListener('click', () => toggleMenu());

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') toggleMenu(false);
    });

    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => toggleMenu(false));
    });
  }
});
