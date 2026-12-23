// Localized pages are static so both languages work without JavaScript.
// Progressive enhancement for image galleries.
const filters = document.querySelectorAll(".filter");
const shots = document.querySelectorAll(".shot");
const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxTitle = lightbox?.querySelector("p");
const closeButton = lightbox?.querySelector(".lightbox-close");
let previousFocus = null;

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.dataset.filter;
    filters.forEach((item) => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    shots.forEach((shot) => {
      shot.hidden = group !== "all" && shot.dataset.group !== group;
    });
  });
});

function openLightbox(shot) {
  if (!lightbox || !lightboxImage || !lightboxTitle || !shot.dataset.img) return;
  previousFocus = document.activeElement;
  lightboxImage.src = shot.dataset.img;
  lightboxImage.alt = shot.querySelector("img")?.alt || "";
  lightboxTitle.textContent = shot.dataset.title || shot.querySelector("figcaption")?.textContent || "";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  closeButton?.focus();
}

function closeLightbox() {
  if (!lightbox || !lightboxImage || !lightboxTitle || !lightbox.classList.contains("open")) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.removeAttribute("src");
  lightboxTitle.textContent = "";
  if (previousFocus instanceof HTMLElement) previousFocus.focus();
  previousFocus = null;
}

lightbox?.setAttribute("role", "dialog");
lightbox?.setAttribute("aria-modal", "true");
lightbox?.setAttribute("aria-label", document.documentElement.lang === "en" ? "Project screenshot" : "Captura do projeto");
shots.forEach((shot) => {
  if (!shot.dataset.img) return;
  shot.tabIndex = 0;
  shot.setAttribute("role", "button");
  shot.setAttribute("aria-label", shot.dataset.title || shot.querySelector("img")?.alt || "");
  shot.addEventListener("click", () => openLightbox(shot));
  shot.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(shot);
    }
  });
});

closeButton?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (!lightbox?.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "Tab") {
    event.preventDefault();
    closeButton?.focus();
  }
});
