// Scrolling past the header moves the chambers outward through the shell.
// The shell is a logarithmic spiral that triples in size each turn, so turning by
// any angle and scaling to match maps it onto itself: only the chambers move.
const GROWTH_PER_TURN = 3;
const TURNS = 0.75;

const header = document.querySelector("header");
const chambers = document.getElementById("chambers");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let queued = false;

function update() {
  queued = false;
  const progress = Math.min(Math.max(scrollY / header.offsetHeight, 0), 1);
  const turns = reducedMotion.matches ? 0 : progress * TURNS;
  chambers.setAttribute(
    "transform",
    `rotate(${turns * 360}) scale(${GROWTH_PER_TURN ** turns})`
  );
}

function queueUpdate() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(update);
}

addEventListener("scroll", queueUpdate, { passive: true });
addEventListener("resize", queueUpdate);
reducedMotion.addEventListener("change", queueUpdate);
update();
