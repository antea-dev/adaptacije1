const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");

const syncHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  header.classList.toggle("nav-open", isOpen);
  document.body.classList.toggle("nav-locked", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.querySelector("span").textContent = isOpen ? "Zatvori" : "Menu";
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    header.classList.remove("nav-open");
    document.body.classList.remove("nav-locked");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.querySelector("span").textContent = "Menu";
  });
});

document.querySelector(".lead-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  button.textContent = "Upit je spreman";
  setTimeout(() => {
    button.textContent = "Pošalji upit";
  }, 2200);
});
