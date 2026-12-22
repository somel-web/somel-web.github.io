(() => {
  // Nettoyage si une instance existe déjà
  const existingCanvas = document.getElementById('pacman-iife-canvas');
  if (existingCanvas) existingCanvas.remove();

  // Création du canvas
  const canvas = document.createElement('canvas');
  canvas.id = 'pacman-iife-canvas';
  Object.assign(canvas.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100vw',
    height: '100vh',
    pointerEvents: 'none',
    zIndex: '2147483647',
    transition: 'opacity 1.2s ease-out', // Transition douce pour le retour de l'écran
    opacity: '1'
  });
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const pacman = {
    x: -60,
    y: 60,
    radius: 60,
    speed: 14,
    direction: 1,
    mouthAngle: 0,
    mouthSpeed: 0.18,
    mouthOpening: true
  };

  function drawPacman() {
    ctx.save();
    ctx.translate(pacman.x, pacman.y);
    if (pacman.direction === -1) ctx.scale(-1, 1);

    // Corps
    ctx.beginPath();
    ctx.arc(0, 0, pacman.radius, pacman.mouthAngle, Math.PI * 2 - pacman.mouthAngle);
    ctx.lineTo(0, 0);
    ctx.fillStyle = '#FFD700';
    ctx.fill();

    // Œil
    ctx.beginPath();
    ctx.arc(10, -pacman.radius * 0.45, pacman.radius * 0.12, 0, Math.PI * 2);
    ctx.fillStyle = '#000';
    ctx.fill();

    ctx.restore();
  }

  function restoreScreen() {
    // Attend 1 seconde dans le noir complet, puis lance le fondu
    setTimeout(() => {
      canvas.style.opacity = '0';
      // Supprime le canvas du DOM une fois l'animation CSS terminée
      setTimeout(() => canvas.remove(), 1200);
    }, 1000);
  }

  function animate() {
    ctx.fillStyle = '#000000';

    // Nettoyer la zone autour de Pac-Man
    ctx.clearRect(
      pacman.x - pacman.radius - 15,
      pacman.y - pacman.radius,
      pacman.radius * 2 + 30,
      pacman.radius * 2
    );

    // Remplir le noir derrière lui
    if (pacman.direction === 1) {
      ctx.fillRect(0, pacman.y - pacman.radius, Math.max(0, pacman.x), pacman.radius * 2);
    } else {
      ctx.fillRect(pacman.x, pacman.y - pacman.radius, width - pacman.x, pacman.radius * 2);
    }

    // Bouche
    if (pacman.mouthOpening) {
      pacman.mouthAngle += pacman.mouthSpeed;
      if (pacman.mouthAngle >= 0.7) pacman.mouthOpening = false;
    } else {
      pacman.mouthAngle -= pacman.mouthSpeed;
      if (pacman.mouthAngle <= 0.05) pacman.mouthOpening = true;
    }

    pacman.x += pacman.speed * pacman.direction;

    // Changement de ligne aux bords
    if (pacman.direction === 1 && pacman.x > width + pacman.radius) {
      ctx.fillRect(0, pacman.y - pacman.radius, width, pacman.radius * 2);
      pacman.direction = -1;
      pacman.y += pacman.radius * 2;
    } else if (pacman.direction === -1 && pacman.x < -pacman.radius) {
      ctx.fillRect(0, pacman.y - pacman.radius, width, pacman.radius * 2);
      pacman.direction = 1;
      pacman.y += pacman.radius * 2;
    }

    drawPacman();

    if (pacman.y - pacman.radius < height) {
      requestAnimationFrame(animate);
    } else {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);
      restoreScreen(); // Déclenche la restauration de la page
    }
  }

  animate();
})();
