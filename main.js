// Mobile nav toggle
const nav = document.querySelector(".nav");
const navToggle = document.querySelector(".nav-toggle");

if (nav && navToggle) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("nav--open");
  });
}

// Smooth scroll for in-page anchors (extra safety beyond CSS scroll-behavior)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href").slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      nav?.classList.remove("nav--open");
    }
  });
});

// Lightbox for product cards (home + shop pages)
// Elements with data-product-name and data-product-desc on .product-card__image
const lightbox = document.querySelector(".lightbox");
if (lightbox) {
  const lightboxTitle = lightbox.querySelector(".lightbox__title");
  const lightboxBody = lightbox.querySelector(".lightbox__body");
  const lightboxClose = lightbox.querySelector(".lightbox__close");

  const openLightbox = (title, body) => {
    lightboxTitle.textContent = title;
    lightboxBody.textContent = body;
    lightbox.style.display = "flex";
  };

  const closeLightbox = () => {
    lightbox.style.display = "none";
  };

  document.querySelectorAll(".product-card__image").forEach((image) => {
    image.addEventListener("click", () => {
      const card = image.closest(".product-card");
      const title = card?.dataset.productName || "GlowNest candle";
      const desc =
        card?.dataset.productDesc ||
        "Hand-poured soy candle from the GlowNest collection.";
      openLightbox(title, desc);
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
}

// Simple scroll reveal using IntersectionObserver
const reveals = document.querySelectorAll(".reveal");
if (reveals.length > 0 && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
}
