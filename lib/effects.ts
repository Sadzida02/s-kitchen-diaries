// Small bursts of delight. Browser code only; nothing happens for people who asked for less motion.

// A few little hearts float up from an element (for example the heart button after a like).
export function burstHearts(from: HTMLElement, count = 9) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const rect = from.getBoundingClientRect();
  const startX = rect.left + rect.width / 2;
  const startY = rect.top + rect.height / 2;

  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.textContent = "♥";
    const size = 10 + Math.random() * 14;
    Object.assign(heart.style, {
      position: "fixed",
      left: `${startX}px`,
      top: `${startY}px`,
      zIndex: "95",
      pointerEvents: "none",
      color: Math.random() < 0.5 ? "#7d55b0" : "#d9a45a",
      fontSize: `${size}px`,
      lineHeight: "1",
      willChange: "transform, opacity",
    });
    document.body.appendChild(heart);

    const driftX = (Math.random() - 0.5) * 110;
    const rise = 60 + Math.random() * 90;
    heart
      .animate(
        [
          { transform: "translate(-50%, -50%) scale(0.4)", opacity: 0 },
          { transform: `translate(calc(-50% + ${driftX * 0.4}px), calc(-50% - ${rise * 0.35}px)) scale(1.15)`, opacity: 1, offset: 0.25 },
          { transform: `translate(calc(-50% + ${driftX}px), calc(-50% - ${rise}px)) scale(0.8) rotate(${(Math.random() - 0.5) * 50}deg)`, opacity: 0 },
        ],
        { duration: 900 + Math.random() * 500, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)", delay: Math.random() * 120 },
      )
      .finished.then(() => heart.remove())
      .catch(() => heart.remove());
  }
}
