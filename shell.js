// Scrolling moves the chambers outward through the shell: first the large one in
// the header, then the small one in the "Top" button for the rest of the page.
// The shell is a logarithmic spiral that triples in size each turn, so turning by
// any angle and scaling to match maps it onto itself: only the chambers move.
const GROWTH_PER_TURN = 3;
const TURNS = 0.75;

const header = document.querySelector("header");
const headerChambers = document.getElementById("chambers");
const toTop = document.querySelector(".to-top");
const buttonChambers = document.getElementById("button-chambers");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let queued = false;

// Move chambers according to how far the page is between two scroll positions
function moveChambers(chambers, start, end) {
  const progress = Math.min(Math.max((scrollY - start) / Math.max(end - start, 1), 0), 1);
  const turns = reducedMotion.matches ? 0 : progress * TURNS;
  chambers.setAttribute(
    "transform",
    `rotate(${turns * 360}) scale(${GROWTH_PER_TURN ** turns})`
  );
}

function update() {
  queued = false;
  const headerEnd = header.offsetHeight;
  const pageEnd = document.documentElement.scrollHeight - innerHeight;
  moveChambers(headerChambers, 0, headerEnd);
  moveChambers(buttonChambers, headerEnd, pageEnd);
  toTop.classList.toggle("shown", scrollY >= headerEnd);
}

function queueUpdate() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(update);
}

toTop.addEventListener("click", () => {
  // The button is about to hide, so move keyboard focus to the top as well
  header.focus({ preventScroll: true });
  scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
});
addEventListener("scroll", queueUpdate, { passive: true });
addEventListener("resize", queueUpdate);
reducedMotion.addEventListener("change", queueUpdate);
update();
