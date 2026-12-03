const navigation = document.querySelector("header nav");
const sectionLinks = [...navigation.querySelectorAll('a[href^="#"]')].map(link => ({
  link,
  section: document.getElementById(link.hash.slice(1)),
}));

let currentSection;
let updatePending = false;

function updateSectionIndicator() {
  updatePending = false;
  const activationLine = navigation.closest("header").getBoundingClientRect().bottom + 48;
  const scrolling = document.scrollingElement;
  const atBottom = scrolling.scrollTop > 0 &&
    scrolling.scrollHeight - scrolling.clientHeight - scrolling.scrollTop <= 2;

  const next = sectionLinks.findLast(({ section }) =>
    section.getBoundingClientRect().top <= activationLine
  );
  const activeSection = atBottom ? sectionLinks.at(-1) : next;
  if (activeSection === currentSection) return;

  currentSection?.link.removeAttribute("aria-current");
  activeSection?.link.setAttribute("aria-current", "location");
  currentSection = activeSection;
}

function scheduleSectionUpdate() {
  if (updatePending) return;
  updatePending = true;
  requestAnimationFrame(updateSectionIndicator);
}

window.addEventListener("scroll", scheduleSectionUpdate, { passive: true });
window.addEventListener("resize", scheduleSectionUpdate);
window.addEventListener("pageshow", scheduleSectionUpdate);
updateSectionIndicator();
