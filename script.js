/* ============================================================
   Doctor in Yoga Pants — script.js
   Mobile nav, marquee tickers, patient-story carousel,
   intake form validation, and scroll-reveal animations.
   ============================================================ */
(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile navigation ---------- */
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    // Close the menu after choosing a link (mobile).
    navMenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  /* ---------- Tickers: duplicate content for a seamless loop ---------- */
  if (!prefersReducedMotion) {
    document.querySelectorAll(".ticker-track").forEach((track) => {
      const items = [...track.children];
      // The track animates by -50%, so it needs two identical halves.
      items.forEach((item) => {
        const clone = item.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
      });
    });
  }

  /* ---------- Patient stories carousel ---------- */
  document.querySelectorAll(".carousel").forEach((carousel) => {
    const track = carousel.querySelector(".carousel-track");
    const slides = [...carousel.querySelectorAll(".carousel-slide")];
    const buttons = carousel.querySelectorAll(".carousel-btn");
    if (!track || slides.length === 0) return;

    let index = 0;

    const update = () => {
      track.style.transform = `translateX(-${index * 100}%)`;
      slides.forEach((slide, i) => {
        slide.toggleAttribute("inert", i !== index);
      });
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const dir = Number(button.dataset.dir) || 1;
        index = (index + dir + slides.length) % slides.length;
        update();
      });
    });

    carousel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        index = (index + (event.key === "ArrowRight" ? 1 : -1) + slides.length) % slides.length;
        update();
      }
    });

    update();
  });

  /* ---------- Intake form ---------- */
  const form = document.querySelector(".intake-form");

  if (form) {
    const status = form.querySelector(".form-status");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let firstInvalid = null;
      form.querySelectorAll("input").forEach((input) => {
        const valid = input.checkValidity();
        input.setAttribute("aria-invalid", String(!valid));
        if (!valid && !firstInvalid) firstInvalid = input;
      });

      if (firstInvalid) {
        status.textContent = "Please complete the highlighted fields.";
        status.className = "form-status is-error";
        firstInvalid.focus();
        return;
      }

      // TODO: send the FormData to your backend or form service here.
      status.textContent = "Thank you! We received your information and will be in touch shortly.";
      status.className = "form-status is-success";
      form.reset();
      form.querySelectorAll("input").forEach((input) => input.removeAttribute("aria-invalid"));
    });
  }

  /* ---------- Scroll-reveal ---------- */
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
      ".stat-card, .quote-card, .feature-card, .panel, .step, .med-card, .split-image, .feature-image"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );

    revealTargets.forEach((target) => {
      target.classList.add("reveal");
      observer.observe(target);
    });
  }

  /* ---------- Hero video: respect reduced motion ---------- */
  const heroVideo = document.querySelector(".hero-video");
  if (heroVideo && prefersReducedMotion) {
    heroVideo.removeAttribute("autoplay");
    heroVideo.pause();
  }
})();
