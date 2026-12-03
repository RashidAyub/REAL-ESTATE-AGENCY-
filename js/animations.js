/**
 * GSAP & ScrollTrigger Animation System
 * Uses gsap.matchMedia() for responsive behavior and honors prefers-reduced-motion.
 */
window.AureliaAnimations = (() => {
  let mm = null;

  function setImmediateCounters() {
    document.querySelectorAll(".stat-counter").forEach((counter) => {
      counter.textContent = counter.dataset.target || "0";
    });
  }

  function initStatsCounter(gsap) {
    const statsSection = document.getElementById("stats");
    const counters = document.querySelectorAll(".stat-counter");
    if (!statsSection || !counters.length) return;

    window.ScrollTrigger.create({
      trigger: statsSection,
      start: "top 82%",
      once: true,
      onEnter: () => {
        counters.forEach((counter) => {
          const target = Number(counter.dataset.target || 0);
          const state = { val: 0 };
          gsap.to(state, {
            val: target,
            duration: 1.8,
            ease: "power2.out",
            onUpdate: () => {
              counter.textContent = Math.round(state.val).toString();
            },
          });
        });
      },
    });
  }

  function initAnimations() {
    if (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") {
      setImmediateCounters();
      return;
    }

    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setImmediateCounters();
      return;
    }

    mm = gsap.matchMedia();

    // Shared Stats Counter across all viewports
    initStatsCounter(gsap);

    // Desktop & Laptop (769px+): Full cinematic choreography
    mm.add("(min-width: 769px)", () => {
      // 1. Hero Entrance & Image Zoom
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from(".hero__bg-img", { scale: 1.14, duration: 1.8, ease: "power2.out" }, 0)
        .from(".gs-hero-line", { yPercent: 115, opacity: 0, duration: 1, stagger: 0.14 }, 0.15)
        .from(".gs-hero-reveal", { y: 26, opacity: 0, duration: 0.85, stagger: 0.12 }, 0.35);

      // 2. Hero Parallax
      gsap.to(".hero__bg-img", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // 3. Clip-Path Architectural Image Reveals
      gsap.utils.toArray(".gs-clip-reveal").forEach((box) => {
        const img = box.querySelector("img");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: box,
            start: "top 82%",
            once: true,
          },
        });
        tl.from(box, {
          clipPath: "inset(12% 0% 12% 0%)",
          duration: 1.05,
          ease: "power3.out",
        });
        if (img) {
          tl.from(img, { scale: 1.12, duration: 1.25, ease: "power2.out" }, 0);
        }
      });

      // 4. Showcase Parallax
      gsap.to(".showcase__img", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: "#showcase",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // 5. Staggered Property Cards
      gsap.from(".gs-property-card", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#properties-grid",
          start: "top 82%",
          once: true,
        },
      });

      // 6. Staggered Service Cards
      gsap.from(".gs-service-card", {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 84%",
          once: true,
        },
      });

      // 7. Section Fade-Ups
      gsap.utils.toArray(".gs-fade-up").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });

      // 8. Footer Reveal
      gsap.from(".gs-footer-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.85,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#footer",
          start: "top 90%",
          once: true,
        },
      });
    });

    // Tablet & Mobile (<= 768px): Lightweight reveals with no scrub/parallax
    mm.add("(max-width: 768px)", () => {
      gsap.from(".gs-hero-line, .gs-hero-reveal", {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power2.out",
      });

      gsap.utils.toArray(".gs-fade-up, .gs-property-card, .gs-service-card").forEach((el) => {
        gsap.from(el, {
          y: 18,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });
    });
  }

  function animateTestimonialSlide(slideEl) {
    if (!slideEl || typeof window.gsap === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    window.gsap.fromTo(
      slideEl,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", clearProps: "transform" }
    );
  }

  function refreshScrollTriggers() {
    if (typeof window.ScrollTrigger !== "undefined") {
      window.ScrollTrigger.refresh();
    }
  }

  function destroyAnimations() {
    if (mm) {
      mm.revert();
      mm = null;
    }
    if (typeof window.ScrollTrigger !== "undefined") {
      window.ScrollTrigger.getAll().forEach((st) => st.kill());
    }
  }

  return {
    initAnimations,
    animateTestimonialSlide,
    refreshScrollTriggers,
    destroyAnimations,
  };
})();
