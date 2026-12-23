// 1. Fonction réutilisable pour l'effet de corruption
function corrompreTexte(dureeMs = 1000, intensite = 0.5) {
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

  const glitchChars = '░▒▓█▄▀■□▪▫▬▲►▼◄◊○●◘◙@#$%&*?¡¿§¶†‡¥£€';
  const zalgoMarks = [
    '\u0300', '\u0301', '\u0302', '\u0303', '\u0308', '\u030A', '\u0311',
    '\u0315', '\u031B', '\u0321', '\u0327', '\u0328', '\u0334', '\u0335',
    '\u0336', '\u0337', '\u0338', '\u034F', '\u035C', '\u035E', '\u0361'
  ];

  function corruptString(str, rate) {
    return str.split('').map((char) => {
      if (char === ' ' || char === '\n' || Math.random() > rate) return char;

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

  // Animation de corruption
  const glitchInterval = setInterval(() => {
    for (const item of textNodes) {
      if (Math.random() < 0.55) {
        item.node.nodeValue = corruptString(item.original, intensite);
      }
    }
  }, 90);

  // Restauration exacte après la durée prévue (1 seconde)
  setTimeout(() => {
    clearInterval(glitchInterval);
    for (const item of textNodes) {
      item.node.nodeValue = item.original;
    }
  }, dureeMs);
}

// 2. IIFE d'orchestration (Délai 5s -> 3 appels de 1s -> Intervalle 2s + aléatoire)
(() => {
  // Exécution préalable de accessAccueil
  const simParam = new URLSearchParams(window.location.search).get('sim');
  if (typeof accessAccueil === 'function') {
    accessAccueil(simParam, '');
  }

  let repetitions = 0;
  const maxRepetitions = 3;
  const dureeEffet = 1000;      // 1 seconde
  const intervalleBase = 2000;  // 2 secondes

  function lancerSequence() {
    if (repetitions >= maxRepetitions) return;
    repetitions++;

    // Déclenche l'effet pendant 1 seconde (intensité croissante)
    corrompreTexte(dureeEffet, 0.35 + (repetitions * 0.15));

    // Planifie la prochaine exécution si on n'a pas atteint 3 fois
    if (repetitions < maxRepetitions) {
      // Attente de 1s (fin de l'effet) + 2s d'intervalle + jitter aléatoire (0 à 1.5s)
      const delaiAleatoire = Math.floor(Math.random() * 1500);
      setTimeout(lancerSequence, dureeEffet + intervalleBase + delaiAleatoire);
    }
  }

  // Délai initial de 5 secondes avant le 1er déclenchement
  setTimeout(lancerSequence, 5000);
})();
