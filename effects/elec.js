(() => {
  // Création d'une feuille de style temporaire pour les animations
  const style = document.createElement('style');
  style.id = 'creepy-fx-style';
  style.textContent = `
    @keyframes creepy-shake {
      0% { transform: translate(0, 0) skew(0deg); }
      20% { transform: translate(-8px, 4px) skew(3deg); }
      40% { transform: translate(6px, -6px) skew(-4deg); }
      60% { transform: translate(-4px, -2px) skew(2deg); }
      80% { transform: translate(8px, 5px) skew(-2deg); }
      100% { transform: translate(0, 0) skew(0deg); }
    }
    .creepy-glitch-active {
      animation: creepy-shake 0.12s infinite;
      filter: invert(1) contrast(250%) hue-rotate(180deg);
    }
  `;
  document.head.appendChild(style);

  // Ajout d'un voile de bruit visuel / vignette sombre
  const overlay = document.createElement('div');
  Object.assign(overlay.style, {
    position: 'fixed',
    inset: '0',
    pointerEvents: 'none',
    zIndex: '999999',
    boxShadow: 'inset 0 0 120px rgba(0, 0, 0, 0.95)',
    backgroundColor: 'rgba(120, 0, 0, 0.15)',
    mixBlendMode: 'multiply'
  });
  document.body.appendChild(overlay);

  // Déclenchement aléatoire des spasmes visuels
  const interval = setInterval(() => {
    const isGlitching = Math.random() > 0.65;
    document.body.classList.toggle('creepy-glitch-active', isGlitching);
    
    // Décalage aléatoire léger de la page
    if (isGlitching) {
      document.body.style.filter = `invert(${Math.round(Math.random())}) contrast(${150 + Math.random() * 200}%)`;
    } else {
      document.body.style.filter = 'none';
    }
  }, 150);

  // Arrêt automatique après 8 secondes pour ne pas bloquer l'utilisateur
  setTimeout(() => {
    clearInterval(interval);
    document.body.classList.remove('creepy-glitch-active');
    document.body.style.filter = 'none';
    overlay.remove();
    style.remove();
  }, 8000);
})();
