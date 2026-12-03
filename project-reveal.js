const featuredCards = document.querySelectorAll(".projects > .project-card");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      entry.target.classList.add("project-card-arrived");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08 });

  for (const card of featuredCards) {
    observer.observe(card);
    card.addEventListener("focusin", () => {
      card.classList.add("project-card-reveal-skipped");
      observer.unobserve(card);
    }, { once: true });
  }
}
