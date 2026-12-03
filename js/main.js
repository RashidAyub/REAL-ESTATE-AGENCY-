/**
 * Application Bootstrap & Lifecycle Management
 */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  window.AureliaScroll?.initSmoothScroll();
  window.AureliaAnimations?.initAnimations();
  window.AureliaInteractions?.initInteractions();
});

window.addEventListener("beforeunload", () => {
  window.AureliaAnimations?.destroyAnimations();
  window.AureliaScroll?.destroySmoothScroll();
});
