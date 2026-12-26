// Petites interactions pour rendre la page un peu plus vivante sans en faire trop

document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll pour les liens internes
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Petit effet au survol des cartes (déjà en CSS, mais on peut logger ou rien)
  const cards = document.querySelectorAll('.app-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.boxShadow = '0 12px 30px rgba(0,0,0,0.25)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.boxShadow = 'none';
    });
  });
});
