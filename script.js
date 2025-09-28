// Ejecuta todo cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------
    // Efecto: flotación más dinámica
    // --------------------------------------
    document.querySelectorAll('.floating-images img').forEach((img, idx) => {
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
    const slides = document.querySelectorAll('.slide');
    if (slides.length) {
      let currentSlide = 0;
      // Asegurar que el primer slide esté visible al inicio
      slides[currentSlide].classList.add('active');
  
      setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
      }, 5000); // cambia cada 5s
    }
  });
  