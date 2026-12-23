/* ==========================================================================
   P Sailaja & Associates — Shared Interactions, Carousel & ICAI Disclaimer
   ========================================================================== */

(function () {
  "use strict";

  // 1. Mobile Navigation Drawer & Dropdown Toggles
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector(".main-nav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll(".nav-item.has-dropdown > .nav-link").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        if (window.innerWidth <= 860 || trigger.tagName === "BUTTON") {
          e.preventDefault();
          const item = trigger.closest(".nav-item");
          if (item) item.classList.toggle("open");
        }
      });
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      if (link.parentElement.classList.contains("has-dropdown") && window.innerWidth <= 860) {
        return;
      }
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Hero Banner Carousel
  const carousel = document.getElementById("hero-carousel");
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
    const dots = Array.from(carousel.querySelectorAll(".carousel-dot"));
    const prevBtn = carousel.querySelector(".carousel-prev");
    const nextBtn = carousel.querySelector(".carousel-next");
    let current = 0;
    let timer = null;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === current));
      dots.forEach((d, i) => d.classList.toggle("active", i === current));
    }

    function startAuto() {
      stopAuto();
      timer = window.setInterval(() => goTo(current + 1), 5500);
    }

    function stopAuto() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", () => { goTo(current - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { goTo(current + 1); startAuto(); });
    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => { goTo(i); startAuto(); });
    });

    carousel.addEventListener("mouseenter", stopAuto);
    carousel.addEventListener("mouseleave", startAuto);
    if (slides.length > 1) startAuto();
  }

  // 3. Dynamic Copyright Year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 4. ICAI Website Disclaimer Modal (aligned with ICAI guidelines)
  const STORAGE_KEY = "psa_icai_disclaimer_accepted";
  const overlay = document.getElementById("icai-disclaimer");
  const acceptBtn = document.getElementById("disclaimer-accept");
  const reopenLinks = document.querySelectorAll("[data-open-disclaimer]");

  function openDisclaimer() {
    if (!overlay) return;
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    if (acceptBtn) acceptBtn.focus();
  }

  function closeDisclaimer() {
    if (!overlay) return;
    overlay.classList.remove("open");
    document.body.style.overflow = "";
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch (_) {
      // Ignore storage errors in restricted browsing contexts
    }
  }

  if (overlay && acceptBtn) {
    let accepted = false;
    try {
      accepted = localStorage.getItem(STORAGE_KEY) === "true";
    } catch (_) {
      accepted = false;
    }

    if (!accepted) {
      openDisclaimer();
    }

    acceptBtn.addEventListener("click", closeDisclaimer);
  }

  reopenLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      openDisclaimer();
    });
  });

  // 5. Static Contact Form -> Clean mailto handoff (no fake server submission)
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cf-name").value.trim();
      const email = document.getElementById("cf-email").value.trim();
      const phone = document.getElementById("cf-phone").value.trim();
      const service = document.getElementById("cf-service").value;
      const message = document.getElementById("cf-message").value.trim();

      const subject = encodeURIComponent(
        `Inquiry: ${service} — ${name || "Website Visitor"}`
      );
      const bodyLines = [
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        `Service Area: ${service}`,
        "",
        "Message:",
        message,
      ].filter(Boolean);
      const body = encodeURIComponent(bodyLines.join("\n"));

      const status = document.getElementById("form-status");
      if (status) {
        status.innerHTML =
          'Your email application is opening with this inquiry addressed to <strong>audit.psailaja@gmail.com</strong>. If it does not open automatically, please email us directly or call <strong>+91 9987577306</strong>.';
        status.classList.add("show");
      }

      window.location.href = `mailto:audit.psailaja@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
