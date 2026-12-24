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

  // 5. Contact Form -> Direct delivery to audit.psailaja@gmail.com via FormSubmit AJAX
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const submitBtn = document.getElementById("cf-submit");
      const status = document.getElementById("form-status");
      const name = document.getElementById("cf-name").value.trim();
      const email = document.getElementById("cf-email").value.trim();
      const phone = document.getElementById("cf-phone").value.trim();
      const service = document.getElementById("cf-service").value;
      const message = document.getElementById("cf-message").value.trim();
      const honey = contactForm.querySelector('input[name="_honey"]');

      if (honey && honey.value) {
        return; // Ignore automated spam bots
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending Inquiry…";
      }
      if (status) {
        status.className = "form-status";
        status.textContent = "";
      }

      const payload = {
        Name: name,
        email: email,
        Phone: phone || "Not provided",
        "Service Area": service,
        Message: message,
        _subject: `Website Inquiry: ${service} — ${name || "Visitor"}`,
        _template: "table",
      };

      try {
        const res = await fetch(
          "https://formsubmit.co/ajax/audit.psailaja@gmail.com",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(payload),
          }
        );

        const data = await res.json().catch(() => ({}));
        if (res.ok && String(data.success) !== "false") {
          contactForm.reset();
          if (status) {
            status.innerHTML =
              "<strong>Thank you!</strong> Your inquiry has been submitted and sent to <strong>audit.psailaja@gmail.com</strong>.";
            status.className = "form-status show success";
          }
        } else {
          throw new Error(data.message || "Submission failed");
        }
      } catch (_) {
        if (status) {
          status.innerHTML =
            'We could not submit the form automatically right now. Please email <a href="mailto:audit.psailaja@gmail.com"><strong>audit.psailaja@gmail.com</strong></a> directly or call <a href="tel:+919987577306"><strong>+91 9987577306</strong></a>.';
          status.className = "form-status show error";
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Inquiry";
        }
      }
    });
  }
})();
