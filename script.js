const symbolSpans = document.querySelectorAll(".binary-link span");
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

const baseSymbols = Array.from("🜏☿🜔🜏☿🜔🜏☿🜔");

function shuffleSymbols() {
  const symbols = [...baseSymbols];

  // Shuffle while preserving the number of each symbol.
  for (let i = symbols.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [symbols[i], symbols[j]] = [symbols[j], symbols[i]];
  }

  return symbols.join("");
}

symbolSpans.forEach((span) => {
  span.textContent = shuffleSymbols();

  // Start each link at a different point in the jitter animation.
  span.style.animationDelay = `-${Math.random() * 350}ms`;
});

setInterval(() => {
  if (reducedMotion.matches || document.hidden) return;

  symbolSpans.forEach((span) => {
    span.textContent = shuffleSymbols();
  });
}, 800);