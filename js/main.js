const header = document.querySelector(".site-header");
const menuButton = document.getElementById("menuButton");
const menuClose = document.getElementById("menuClose");
const mobileMenu = document.getElementById("mobileMenu");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const setScrolledState = () => {
  if (!header) return;
  if (window.scrollY > 80) {
    header.classList.add("is-scrolled");
  } else {
    header.classList.remove("is-scrolled");
  }
};

const openMenu = () => {
  if (!mobileMenu) return;
  mobileMenu.classList.add("is-open");
  mobileMenu.setAttribute("aria-hidden", "false");
  if (menuButton) {
    menuButton.setAttribute("aria-expanded", "true");
  }
  document.body.classList.add("menu-open");
};

const closeMenu = () => {
  if (!mobileMenu) return;
  mobileMenu.classList.remove("is-open");
  mobileMenu.setAttribute("aria-hidden", "true");
  if (menuButton) {
    menuButton.setAttribute("aria-expanded", "false");
  }
  document.body.classList.remove("menu-open");
};

setScrolledState();
window.addEventListener("scroll", setScrolledState);

if (menuButton) {
  menuButton.addEventListener("click", openMenu);
}

if (menuClose) {
  menuClose.addEventListener("click", closeMenu);
}

if (mobileMenu) {
  mobileMenu.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      closeMenu();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href.length <= 1) return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
      block: "start",
    });
  });
});
