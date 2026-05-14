// =============================================
//  LOCOS X LA YERBA — script.js
// =============================================

// --------------------------------------------
//  NAV: ocultar/mostrar al hacer scroll
// --------------------------------------------
(function () {
  const nav = document.querySelector('nav');
  let lastY = 0;

  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;
    if (currentY > 80) {
      nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
    } else {
      nav.style.boxShadow = 'none';
    }
    lastY = currentY;
  });
})();

// --------------------------------------------
//  NAV: smooth scroll para links internos
// --------------------------------------------
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// --------------------------------------------
//  ANIMACIÓN: aparición con scroll (fade-in)
// --------------------------------------------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

// Seleccionar todos los elementos animables
document.querySelectorAll(
  '.ventaja-card, .producto-card, .test-card, .envio-step, .benefit'
).forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Agregar estilos de animación dinámicamente
const animStyle = document.createElement('style');
animStyle.textContent = `
  .fade-in {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.5s ease, transform 0.5s ease;
  }
  .fade-in.visible {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(animStyle);

// --------------------------------------------
//  BOTÓN "Hacer pedido" en nav → WhatsApp
// --------------------------------------------
const navCta = document.querySelector('.nav-cta');
if (navCta) {
  navCta.addEventListener('click', () => {
    // Reemplazá XXXXXXXXXX por el número real
    window.open('https://wa.me/549XXXXXXXXXX', '_blank');
  });
}

// --------------------------------------------
//  BOTONES "+" de productos → mensaje WhatsApp
// --------------------------------------------
document.querySelectorAll('.btn-add').forEach(btn => {
  btn.addEventListener('click', function () {
    const card    = this.closest('.producto-card');
    const nombre  = card.querySelector('.producto-nombre')?.textContent || 'producto';
    const mensaje = encodeURIComponent(`Hola! Me interesa el producto: ${nombre}. ¿Me podés dar más info?`);
    // Reemplazá XXXXXXXXXX por el número real
    window.open(`https://wa.me/549XXXXXXXXXX?text=${mensaje}`, '_blank');
  });
});

// --------------------------------------------
//  CONTADOR animado en hero-stats
// --------------------------------------------
function animarContador(el, desde, hasta, sufijo, duracion) {
  let inicio = null;
  const step = (timestamp) => {
    if (!inicio) inicio = timestamp;
    const progreso = Math.min((timestamp - inicio) / duracion, 1);
    const valor    = Math.floor(progreso * (hasta - desde) + desde);
    el.textContent = valor.toLocaleString('es-AR') + sufijo;
    if (progreso < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      // 110K seguidores
      if (nums[0]) animarContador(nums[0], 0, 110, 'K', 1200);
      // 1.340 publicaciones
      if (nums[1]) animarContador(nums[1], 0, 1340, '', 1200);
      // 100%
      if (nums[2]) animarContador(nums[2], 0, 100, '%', 1000);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);
