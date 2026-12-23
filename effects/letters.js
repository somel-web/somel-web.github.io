(() => {
  // 0. Exécution préalable de accessAccueil
  const simParam = new URLSearchParams(window.location.search).get('sim');
  if (typeof accessAccueil === 'function') {
    accessAccueil(simParam, '');
  }

  // Caractères de corruption et diacritiques Zalgo
  const glitchChars = '░▒▓█▄▀■□▪▫▬▲►▼◄◊○●◘◙@#$%&*?¡¿§¶†‡¥£€';
  const zalgoMarks = [
    '\u0300', '\u0301', '\u0302', '\u0303', '\u0308', '\u030A', '\u0311',
    '\u0315', '\u031B', '\u0321', '\u0327', '\u0328', '\u0334', '\u0335',
    '\u0336', '\u0337', '\u0338', '\u034F', '\u035C', '\u035E', '\u0361'
  ];

  function corruptString(str, intensity) {
    return str.split('').map((char) => {
      if (char === ' ' || char === '\n' || Math.random() > intensity) return char;

      if (Math.random() < 0.45) {
        return glitchChars[Math.floor(Math.random() * glitchChars.length)];
      }

      let corrupted = char;
      const marksCount = 1 + Math.floor(Math.random() * 3);
      for (let i = 0; i < marksCount; i++) {
        corrupted += zalgoMarks[Math.floor(Math.random() * zalgoMarks.length)];
      }
      return corrupted;
    }).join('');
  }

  // Attente de 5 secondes pour laisser accessAccueil() afficher le nouveau contenu
  setTimeout(() => {
    // 1. Capture des nœuds de texte présents après le chargement
    const textNodes = [];
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: (node) => {
          const tag = node.parentElement?.tagName;
          if (!node.nodeValue.trim() || ['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT'].includes(tag)) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    let currentNode;
    while ((currentNode = walker.nextNode())) {
      textNodes.push({
        node: currentNode,
        original: currentNode.nodeValue
      });
    }

    if (textNodes.length === 0) return;

    function restoreText() {
      for (const item of textNodes) {
        item.node.nodeValue = item.original;
      }
    }

    // 2. Gestion des 5 cycles (1s actif / 1s pause)
    let count = 0;
    const maxRepeats = 5;

    function triggerBurst() {
      if (count >= maxRepeats) return;
      count++;

      const intensity = 0.25 + (count * 0.1);

      const glitchInterval = setInterval(() => {
        for (const item of textNodes) {
          if (Math.random() < 0.55) {
            item.node.nodeValue = corruptString(item.original, intensity);
          }
        }
      }, 90);

      setTimeout(() => {
        clearInterval(glitchInterval);
        restoreText();

        if (count < maxRepeats) {
          setTimeout(triggerBurst, 1000);
        }
      }, 1000);
    }

    // Lancement immédiat du premier cycle à T+5s
    triggerBurst();
  }, 5000);
})();
