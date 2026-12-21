/* Curionyx shared interactions and restrained GSAP ScrollTrigger entrances */
(function () {
  "use strict";

  // 1. Header scroll separation
  const header = document.querySelector(".site-header");
  if (header) {
    const syncHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  // 2. Mobile navigation toggle
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("is-open", !expanded);
    });
  }

  // 3. Archive segmented theme filter (accessible tablist)
  const filterTabs = document.querySelectorAll(".filter-tab");
  const filterItems = document.querySelectorAll("[data-theme]");
  if (filterTabs.length && filterItems.length) {
    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const chosen = tab.getAttribute("data-filter") || "all";
        filterTabs.forEach((t) =>
          t.setAttribute("aria-selected", String(t === tab))
        );
        filterItems.forEach((item) => {
          const itemTheme = item.getAttribute("data-theme");
          item.hidden = chosen !== "all" && itemTheme !== chosen;
        });
        if (window.ScrollTrigger) {
          window.ScrollTrigger.refresh();
        }
      });
    });
  }

  // 4. Restrained GSAP ScrollTrigger entrances (only when motion is allowed)
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);

    const mm = window.gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const revealTargets = document.querySelectorAll("[data-reveal]");
      if (revealTargets.length) {
        window.ScrollTrigger.batch(revealTargets, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => {
            window.gsap.from(batch, {
              y: 14,
              opacity: 0.001,
              duration: 0.65,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "transform,opacity"
            });
          }
        });
      }
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        window.ScrollTrigger.refresh();
      });
    }
  }
})();
