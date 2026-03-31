const heroLine1 = document.getElementById("heroLine1");
const heroLine2 = document.getElementById("heroLine2");
const heroTitle = document.querySelector(".hero-title");

const heroVariants = [
  { line1: "Ink that", line2: "speaks." },
  { line1: "Art on", line2: "skin." },
  { line1: "Your story,", line2: "forever." },
];

const heroReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (heroLine1 && heroLine2 && heroTitle && !heroReducedMotion.matches) {
  let index = 0;

  const rotateHeroText = () => {
    heroTitle.classList.add("is-fading");
    setTimeout(() => {
      index = (index + 1) % heroVariants.length;
      heroLine1.textContent = heroVariants[index].line1;
      heroLine2.textContent = heroVariants[index].line2;
      heroTitle.classList.remove("is-fading");
    }, 250);
  };

  setInterval(rotateHeroText, 3500);
}
