const hero = document.querySelector(".hero");
const grid = hero.querySelector(".hero-grid");

hero.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch") return;

  const bounds = grid.getBoundingClientRect();
  grid.style.setProperty("--grid-x", `${event.clientX - bounds.left}px`);
  grid.style.setProperty("--grid-y", `${event.clientY - bounds.top}px`);
  grid.classList.add("is-lit");
});

function clearHighlight() {
  grid.classList.remove("is-lit");
}

hero.addEventListener("pointerleave", clearHighlight);
hero.addEventListener("pointercancel", clearHighlight);
