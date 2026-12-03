/**
 * Lenis Smooth Scroll & GSAP ScrollTrigger Synchronization
 */
window.AureliaScroll = (() => {
  let lenisInstance = null;
  let tickerCallback = null;

  function updateHeaderState(scrollY) {
    const header = document.getElementById("site-header");
    if (!header) return;
    header.classList.toggle("is-scrolled", scrollY > 40);
  }

  function updateActiveNavLink() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".primary-nav .nav-link");
    const scrollPos = window.scrollY + 140;

    let currentId = "hero";
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute("href")?.slice(1);
      link.classList.toggle("active", target === currentId);
    });
  }

  function initSmoothScroll() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (typeof window.Lenis === "function") {
      lenisInstance = new window.Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: !prefersReducedMotion,
        respectReducedMotion: true,
      });

      lenisInstance.on("scroll", (e) => {
        if (typeof window.ScrollTrigger !== "undefined") {
          window.ScrollTrigger.update();
        }
        updateHeaderState(e.scroll ?? window.scrollY);
        updateActiveNavLink();
      });

      if (typeof window.gsap !== "undefined") {
        tickerCallback = (time) => {
          lenisInstance.raf(time * 1000);
        };
        window.gsap.ticker.add(tickerCallback);
        window.gsap.ticker.lagSmoothing(0);
      }
    } else {
      window.addEventListener(
        "scroll",
        () => {
          updateHeaderState(window.scrollY);
          updateActiveNavLink();
        },
        { passive: true }
      );
    }

    updateHeaderState(window.scrollY);
    updateActiveNavLink();
    bindAnchorLinks();
  }

  function scrollToTarget(target, offset = -72) {
    if (!target) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset });
      return;
    }

    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
      return;
    }

    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }

  function bindAnchorLinks() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (event) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const targetEl = document.querySelector(href);
        if (!targetEl) return;

        event.preventDefault();
        scrollToTarget(targetEl, href === "#hero" ? 0 : -72);
      });
    });

    const backToTopBtn = document.getElementById("back-to-top");
    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        scrollToTarget(0, 0);
      });
    }
  }

  function pauseScroll() {
    document.body.classList.add("is-locked");
    if (lenisInstance) lenisInstance.stop();
  }

  function resumeScroll() {
    document.body.classList.remove("is-locked");
    if (lenisInstance) lenisInstance.start();
  }

  function destroySmoothScroll() {
    if (tickerCallback && typeof window.gsap !== "undefined") {
      window.gsap.ticker.remove(tickerCallback);
      tickerCallback = null;
    }
    if (lenisInstance) {
      lenisInstance.destroy();
      lenisInstance = null;
    }
  }

  return {
    initSmoothScroll,
    scrollToTarget,
    pauseScroll,
    resumeScroll,
    destroySmoothScroll,
  };
})();
