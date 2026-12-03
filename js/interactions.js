/**
 * Interactive Components:
 * - Property Data, Category Filters & Hero Search
 * - Favorites Shortlist (persisted in localStorage)
 * - Property Detail, Agency Dossier & Favorites Modals
 * - Testimonial Slider
 * - FAQ Accordion
 * - Consultation Plan Pre-fill
 * - Contact Form & Newsletter Validation
 * - Mobile Navigation Drawer
 */
window.AureliaInteractions = (() => {
  const FAVORITES_STORAGE_KEY = "aurelia_estates_favorites_v1";

  const PROPERTIES_DATA = {
    "villa-azurea": {
      id: "villa-azurea",
      title: "Villa Azurea Pavilion",
      category: "Villas",
      location: "Côte d'Azur, France",
      price: "$12,500,000",
      image: "assets/images/prop-villa-1.jpg",
      specs: ["6 Bedrooms", "7 Bathrooms", "8,400 sq ft", "Heated Infinity Pool"],
      highlights: ["Seafront Horizon", "Guest Pavilion", "Private Wine Cellar", "Smart Climate"],
      description:
        "Positioned above a sheltered Mediterranean bay, Villa Azurea blends expansive teak sun terraces, shaded dining pavilions, and a resort-caliber infinity pool framed by mature palms.",
    },
    "belgravia-penthouse": {
      id: "belgravia-penthouse",
      title: "Belgravia Sky Penthouse",
      category: "Apartments",
      location: "Knightsbridge, London",
      price: "$9,800,000",
      image: "assets/images/prop-apt-2.jpg",
      specs: ["4 Bedrooms", "4.5 Bathrooms", "4,650 sq ft", "Private Lift Lobby"],
      highlights: ["360° Skyline Views", "Travertine Hearth", "24/7 Concierge", "Wrap Terrace"],
      description:
        "Occupying an entire upper floor with sweeping twilight views across London landmarks, this lateral penthouse pairs bronze architectural joinery with bespoke travertine stone detailing.",
    },
    "casa-solis": {
      id: "casa-solis",
      title: "Casa Solis Limestone House",
      category: "Houses",
      location: "Paradise Valley, Arizona",
      price: "$7,450,000",
      image: "assets/images/prop-house-1.jpg",
      specs: ["5 Bedrooms", "6 Bathrooms", "6,900 sq ft", "Reflecting Courtyard"],
      highlights: ["Limestone & Cedar", "Mountain Sightlines", "Chef's Scullery", "4-Car Gallery"],
      description:
        "Designed around a tranquil reflecting water court, Casa Solis frames desert mountain silhouettes through soaring steel-and-glass walls and warm cantilevered cedar soffits.",
    },
    "villa-pietra-serena": {
      id: "villa-pietra-serena",
      title: "Villa Pietra Serena",
      category: "Villas",
      location: "Val d'Orcia, Tuscany",
      price: "$6,200,000",
      image: "assets/images/prop-villa-2.jpg",
      specs: ["6 Bedrooms", "5 Bathrooms", "7,200 sq ft", "4.2-Acre Olive Grove"],
      highlights: ["Hand-Cut Stonework", "Loggia Dining", "Restored Farmhouse", "Poolside Terrace"],
      description:
        "A meticulously restored Tuscan stone estate combining traditional vaulted stonework, shaded loggia colonnades, and an expansive sunlit lap pool overlooking rolling cypress hills.",
    },
    "astor-residence": {
      id: "astor-residence",
      title: "The Astor Gallery Residence",
      category: "Apartments",
      location: "Upper East Side, New York",
      price: "$4,650,000",
      image: "assets/images/prop-apt-1.jpg",
      specs: ["3 Bedrooms", "3.5 Bathrooms", "3,150 sq ft", "Double Corner Exposure"],
      highlights: ["Gallery Proportions", "Marble Fireplace", "Custom Library", "Doorman Service"],
      description:
        "Bathed in natural eastern light, this high-floor Manhattan residence offers gracious salon proportions, herringbone oak flooring, and custom millwork tailored for art collectors.",
    },
    "chelsea-townhouse": {
      id: "chelsea-townhouse",
      title: "Chelsea Heritage Townhouse",
      category: "Houses",
      location: "Chelsea, London",
      price: "$4,200,000",
      image: "assets/images/prop-house-2.jpg",
      specs: ["4 Bedrooms", "4 Bathrooms", "4,100 sq ft", "Walled Garden"],
      highlights: ["Coffered Library", "French Courtyard Doors", "Period Fireplace", "Bespoke Joinery"],
      description:
        "A serene Chelsea townhouse featuring double-aspect drawing rooms, bespoke floor-to-ceiling bookcases, and direct garden access in a quiet conservation enclave.",
    },
    "helios-atrium": {
      id: "helios-atrium",
      title: "Helios Diagrid Flagship",
      category: "Commercial",
      location: "Bahnhofstrasse, Zürich",
      price: "$18,500,000",
      image: "assets/images/prop-comm-1.jpg",
      specs: ["5 Floors", "10 Restrooms", "22,000 sq ft", "Triple-Height Atrium"],
      highlights: ["Prime Retail & HQ", "LEED Platinum Ready", "Daylight Oculus", "Institutional Yield"],
      description:
        "An iconic architectural headquarters featuring a structural steel-and-glass diagrid canopy, executive boardroom suites, and premier street-level gallery frontage.",
    },
    "monolith-plaza": {
      id: "monolith-plaza",
      title: "Monolith Mixed-Use Gallery",
      category: "Commercial",
      location: "Old Port, Montreal",
      price: "$11,200,000",
      image: "assets/images/prop-comm-2.jpg",
      specs: ["8 Modular Suites", "8 Bathrooms", "16,400 sq ft", "Private Rooftop Terraces"],
      highlights: ["Iconic Brutalist Form", "Waterfront Views", "Turnkey Tenancy", "Creative Campus"],
      description:
        "A sculptural architectural landmark offering interconnected executive studios, sky-lit galleries, and private stepped terraces overlooking the waterfront.",
    },
    "villa-thalassa": {
      id: "villa-thalassa",
      title: "Villa Thalassa Cliffside",
      category: "Villas",
      location: "Amalfi Coast, Italy",
      price: "$14,800,000",
      image: "assets/images/showcase-estate.jpg",
      specs: ["7 Suites", "8 Bathrooms", "10,200 sq ft", "1.8-Acre Cliffside Plot"],
      highlights: ["Infinity Edge Pool", "Private Sea Access", "Helipad Permission", "Summer Kitchen"],
      description:
        "Our flagship signature mandate: perched directly above turquoise Mediterranean waters, Villa Thalassa delivers total privacy, terraced gardens, and panoramic sunset horizons.",
    },
  };

  let favorites = [];
  let activeCategory = "all";
  let activeSearch = { location: "all", type: "all", price: "all" };
  let currentSlide = 0;
  let toastTimer = null;

  function loadFavorites() {
    try {
      const saved = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY) || "[]");
      favorites = Array.isArray(saved) ? saved.filter((id) => PROPERTIES_DATA[id]) : [];
    } catch {
      favorites = [];
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    toast.setAttribute("aria-hidden", "false");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
      toast.setAttribute("aria-hidden", "true");
    }, 3200);
  }

  function syncFavoriteButtons() {
    const countEl = document.getElementById("favorites-count");
    const pillEl = document.getElementById("favorites-trigger");
    if (countEl) countEl.textContent = String(favorites.length);
    if (pillEl) pillEl.classList.toggle("has-items", favorites.length > 0);

    document.querySelectorAll("[data-favorite]").forEach((btn) => {
      const id = btn.dataset.favorite;
      const isFav = favorites.includes(id);
      btn.classList.toggle("is-active", isFav);
      btn.setAttribute("aria-pressed", String(isFav));
      const icon = btn.querySelector("i");
      if (icon) {
        icon.className = isFav ? "fa-solid fa-heart" : "fa-regular fa-heart";
      }
    });

    const modalFavBtn = document.getElementById("modal-favorite-btn");
    if (modalFavBtn && modalFavBtn.dataset.currentProperty) {
      const isFav = favorites.includes(modalFavBtn.dataset.currentProperty);
      modalFavBtn.innerHTML = isFav
        ? '<i class="fa-solid fa-heart" aria-hidden="true"></i><span>Saved in Shortlist</span>'
        : '<i class="fa-regular fa-heart" aria-hidden="true"></i><span>Save Property</span>';
    }
  }

  function toggleFavorite(propertyId) {
    const property = PROPERTIES_DATA[propertyId];
    if (!property) return;

    if (favorites.includes(propertyId)) {
      favorites = favorites.filter((id) => id !== propertyId);
      showToast(`Removed "${property.title}" from favorites.`);
    } else {
      favorites.push(propertyId);
      showToast(`Saved "${property.title}" to favorites.`);
    }

    saveFavorites();
    syncFavoriteButtons();
  }

  function matchesPriceFilter(price, range) {
    if (range === "all") return true;
    if (range === "under-5m") return price <= 5000000;
    if (range === "5m-10m") return price > 5000000 && price <= 10000000;
    if (range === "over-10m") return price > 10000000;
    return true;
  }

  function applyPropertyFilters() {
    const cards = document.querySelectorAll(".property-card");
    const countText = document.getElementById("properties-count-text");
    const resetBtn = document.getElementById("properties-reset-btn");
    const emptyState = document.getElementById("properties-empty");

    let visibleCount = 0;

    cards.forEach((card) => {
      const cat = card.dataset.category || "";
      const loc = card.dataset.location || "";
      const price = Number(card.dataset.price || 0);

      const categoryMatch = activeCategory === "all" || cat === activeCategory;
      const searchTypeMatch = activeSearch.type === "all" || cat === activeSearch.type;
      const locationMatch = activeSearch.location === "all" || loc === activeSearch.location;
      const priceMatch = matchesPriceFilter(price, activeSearch.price);

      const isMatch = categoryMatch && searchTypeMatch && locationMatch && priceMatch;
      card.classList.toggle("hidden", !isMatch);

      if (isMatch) {
        visibleCount += 1;
        card.classList.remove("is-filtering-in");
        void card.offsetWidth;
        card.classList.add("is-filtering-in");
      }
    });

    const hasCustomSearch =
      activeCategory !== "all" ||
      activeSearch.location !== "all" ||
      activeSearch.type !== "all" ||
      activeSearch.price !== "all";

    if (countText) {
      countText.textContent =
        visibleCount === cards.length && !hasCustomSearch
          ? `Showing all ${cards.length} curated properties`
          : `Showing ${visibleCount} matching ${visibleCount === 1 ? "residence" : "residences"}`;
    }

    if (resetBtn) {
      resetBtn.classList.toggle("hidden", !hasCustomSearch);
    }

    if (emptyState) {
      emptyState.classList.toggle("hidden", visibleCount > 0);
    }

    window.AureliaAnimations?.refreshScrollTriggers();
  }

  function setCategoryFilter(category) {
    activeCategory = category;
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      const isSelected = btn.dataset.filter === category;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });
    applyPropertyFilters();
  }

  function resetAllFilters() {
    activeCategory = "all";
    activeSearch = { location: "all", type: "all", price: "all" };
    const searchForm = document.getElementById("hero-search-form");
    if (searchForm) searchForm.reset();
    setCategoryFilter("all");
  }

  function initPropertyFiltering() {
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        // Align search type when switching tabs directly
        activeSearch.type = "all";
        const typeSelect = document.getElementById("search-type");
        if (typeSelect) typeSelect.value = "all";
        setCategoryFilter(btn.dataset.filter || "all");
      });
    });

    const searchForm = document.getElementById("hero-search-form");
    if (searchForm) {
      searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const location = document.getElementById("search-location")?.value || "all";
        const type = document.getElementById("search-type")?.value || "all";
        const price = document.getElementById("search-price")?.value || "all";

        activeSearch = { location, type, price };
        setCategoryFilter(type);
        window.AureliaScroll?.scrollToTarget("#properties", -72);
      });
    }

    document.querySelectorAll("[data-category-jump]").forEach((link) => {
      link.addEventListener("click", () => {
        const category = link.dataset.categoryJump || "all";
        activeSearch = { location: "all", type: "all", price: "all" };
        setCategoryFilter(category);
      });
    });

    document.getElementById("properties-reset-btn")?.addEventListener("click", resetAllFilters);
    document.getElementById("empty-reset-btn")?.addEventListener("click", resetAllFilters);

    document.querySelectorAll("[data-favorite]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleFavorite(btn.dataset.favorite);
      });
    });
  }

  /* Modals */
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    window.AureliaScroll?.pauseScroll();
  }

  function closeAllModals() {
    document.querySelectorAll(".modal.is-open").forEach((modal) => {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    });
    window.AureliaScroll?.resumeScroll();
  }

  function openPropertyModal(propertyId) {
    const data = PROPERTIES_DATA[propertyId];
    if (!data) return;

    const img = document.getElementById("modal-property-img");
    const cat = document.getElementById("modal-property-category");
    const loc = document.getElementById("modal-property-location");
    const title = document.getElementById("modal-property-title");
    const price = document.getElementById("modal-property-price");
    const desc = document.getElementById("modal-property-desc");
    const specsList = document.getElementById("modal-property-specs");
    const highlightsWrap = document.getElementById("modal-property-highlights");
    const favBtn = document.getElementById("modal-favorite-btn");
    const inquireBtn = document.getElementById("modal-inquire-btn");

    if (img) {
      img.src = data.image;
      img.alt = data.title;
    }
    if (cat) cat.textContent = data.category;
    if (loc) loc.innerHTML = `<i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${data.location}`;
    if (title) title.textContent = data.title;
    if (price) price.textContent = data.price;
    if (desc) desc.textContent = data.description;

    if (specsList) {
      specsList.innerHTML = data.specs.map((item) => `<li>${item}</li>`).join("");
    }
    if (highlightsWrap) {
      highlightsWrap.innerHTML = data.highlights
        .map((tag) => `<span class="modal__tag">${tag}</span>`)
        .join("");
    }

    if (favBtn) {
      favBtn.dataset.currentProperty = propertyId;
      favBtn.onclick = () => toggleFavorite(propertyId);
    }

    if (inquireBtn) {
      inquireBtn.onclick = () => {
        closeAllModals();
        prefillContactSubject(`Private Viewing: ${data.title} (${data.location})`);
      };
    }

    syncFavoriteButtons();
    openModal("property-modal");
  }

  function renderFavoritesModal() {
    const container = document.getElementById("favorites-list");
    if (!container) return;

    if (!favorites.length) {
      container.innerHTML =
        '<p class="modal__desc">You have not saved any residences yet. Select the heart icon on any property card to curate your shortlist.</p>';
      return;
    }

    container.innerHTML = favorites
      .map((id) => {
        const item = PROPERTIES_DATA[id];
        if (!item) return "";
        return `
          <div class="favorite-row">
            <div class="favorite-row__info">
              <img src="${item.image}" alt="${item.title}" class="favorite-row__img">
              <div>
                <h3 class="favorite-row__title">${item.title}</h3>
                <p class="favorite-row__meta">${item.location} &bull; ${item.price}</p>
              </div>
            </div>
            <div class="favorite-row__actions">
              <button type="button" class="btn btn--outline-gold" data-open-fav="${item.id}">View</button>
              <button type="button" class="btn btn--outline-light" data-remove-fav="${item.id}" aria-label="Remove ${item.title}">
                <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        `;
      })
      .join("");

    container.querySelectorAll("[data-open-fav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeAllModals();
        openPropertyModal(btn.dataset.openFav);
      });
    });

    container.querySelectorAll("[data-remove-fav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleFavorite(btn.dataset.removeFav);
        renderFavoritesModal();
      });
    });
  }

  function initModals() {
    document.querySelectorAll(".view-details-btn").forEach((btn) => {
      btn.addEventListener("click", () => openPropertyModal(btn.dataset.property));
    });

    document.getElementById("about-learn-more")?.addEventListener("click", () => {
      openModal("about-modal");
    });

    document.getElementById("favorites-trigger")?.addEventListener("click", () => {
      renderFavoritesModal();
      openModal("favorites-modal");
    });

    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeAllModals);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeAllModals();
        closeMobileDrawer();
      }
    });
  }

  /* Testimonial Slider */
  function showSlide(index) {
    const slides = document.querySelectorAll(".testimonial-slide");
    const dots = document.querySelectorAll(".slider-dot");
    if (!slides.length) return;

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, idx) => {
      const isCurrent = idx === currentSlide;
      slide.classList.toggle("active", isCurrent);
      slide.setAttribute("aria-hidden", String(!isCurrent));
      if (isCurrent) {
        window.AureliaAnimations?.animateTestimonialSlide(slide);
      }
    });

    dots.forEach((dot, idx) => {
      const isCurrent = idx === currentSlide;
      dot.classList.toggle("active", isCurrent);
      dot.setAttribute("aria-selected", String(isCurrent));
    });
  }

  function initTestimonialSlider() {
    document.getElementById("testimonial-prev")?.addEventListener("click", () => {
      showSlide(currentSlide - 1);
    });
    document.getElementById("testimonial-next")?.addEventListener("click", () => {
      showSlide(currentSlide + 1);
    });
    document.querySelectorAll(".slider-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        showSlide(Number(dot.dataset.slide || 0));
      });
    });
  }

  /* FAQ Accordion */
  function initFaqAccordion() {
    const items = document.querySelectorAll(".faq-item");
    items.forEach((item) => {
      const trigger = item.querySelector(".faq-trigger");
      const panel = item.querySelector(".faq-panel");
      if (!trigger || !panel) return;

      trigger.addEventListener("click", () => {
        const isOpen = item.classList.contains("active");

        items.forEach((other) => {
          other.classList.remove("active");
          other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
          const otherPanel = other.querySelector(".faq-panel");
          if (otherPanel) otherPanel.hidden = true;
        });

        if (!isOpen) {
          item.classList.add("active");
          trigger.setAttribute("aria-expanded", "true");
          panel.hidden = false;
        }
      });
    });
  }

  /* Consultation Plans -> Contact Form */
  function prefillContactSubject(subjectText) {
    const subjectInput = document.getElementById("contact-subject");
    if (subjectInput) {
      subjectInput.value = subjectText;
    }
    window.AureliaScroll?.scrollToTarget("#contact", -72);
    setTimeout(() => {
      document.getElementById("contact-name")?.focus({ preventScroll: true });
    }, 650);
  }

  function initPlanSelection() {
    document.querySelectorAll(".select-plan-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const planName = btn.dataset.plan || "Consultation";
        prefillContactSubject(`${planName} Inquiry`);
        showToast(`Selected "${planName}". Complete your brief below.`);
      });
    });
  }

  /* Form Validation */
  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (input) {
      input.classList.toggle("is-invalid", Boolean(message));
      input.setAttribute("aria-invalid", String(Boolean(message)));
    }
    if (errorEl) {
      errorEl.textContent = message || "";
    }
  }

  function initForms() {
    const contactForm = document.getElementById("contact-form");
    const feedback = document.getElementById("contact-feedback");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+\d\s().-]{7,20}$/;

    if (contactForm) {
      contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = document.getElementById("contact-name")?.value.trim() || "";
        const email = document.getElementById("contact-email")?.value.trim() || "";
        const phone = document.getElementById("contact-phone")?.value.trim() || "";
        const subject = document.getElementById("contact-subject")?.value.trim() || "";
        const message = document.getElementById("contact-message")?.value.trim() || "";

        let isValid = true;

        if (name.length < 2) {
          setFieldError("contact-name", "error-name", "Please enter your full name.");
          isValid = false;
        } else {
          setFieldError("contact-name", "error-name", "");
        }

        if (!emailRegex.test(email)) {
          setFieldError("contact-email", "error-email", "Please provide a valid email address.");
          isValid = false;
        } else {
          setFieldError("contact-email", "error-email", "");
        }

        if (!phoneRegex.test(phone)) {
          setFieldError("contact-phone", "error-phone", "Please enter a valid phone number.");
          isValid = false;
        } else {
          setFieldError("contact-phone", "error-phone", "");
        }

        if (subject.length < 3) {
          setFieldError("contact-subject", "error-subject", "Please include a brief subject.");
          isValid = false;
        } else {
          setFieldError("contact-subject", "error-subject", "");
        }

        if (message.length < 12) {
          setFieldError(
            "contact-message",
            "error-message",
            "Please share at least 12 characters about your inquiry."
          );
          isValid = false;
        } else {
          setFieldError("contact-message", "error-message", "");
        }

        if (!feedback) return;

        if (!isValid) {
          feedback.className = "form-feedback is-error";
          feedback.textContent = "Please review the highlighted fields before submitting.";
          return;
        }

        feedback.className = "form-feedback is-success";
        feedback.textContent = `Thank you, ${name}. Your "${subject}" brief passed validation in this static frontend preview (configure a backend endpoint to enable live email dispatch).`;
        contactForm.reset();
        showToast("Inquiry validated in preview mode.");
      });
    }

    const newsletterForm = document.getElementById("newsletter-form");
    const newsletterFeedback = document.getElementById("newsletter-feedback");
    if (newsletterForm && newsletterFeedback) {
      newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const emailInput = document.getElementById("newsletter-email");
        const email = emailInput?.value.trim() || "";

        if (!emailRegex.test(email)) {
          newsletterFeedback.className = "newsletter-feedback is-error";
          newsletterFeedback.textContent = "Please enter a valid email address.";
          return;
        }

        newsletterFeedback.className = "newsletter-feedback is-success";
        newsletterFeedback.textContent =
          "Email validated in preview mode (connect an email service endpoint for live delivery).";
        newsletterForm.reset();
      });
    }
  }

  /* Mobile Drawer */
  function openMobileDrawer() {
    const drawer = document.getElementById("mobile-drawer");
    const toggle = document.getElementById("mobile-menu-toggle");
    if (!drawer || !toggle) return;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    window.AureliaScroll?.pauseScroll();
  }

  function closeMobileDrawer() {
    const drawer = document.getElementById("mobile-drawer");
    const toggle = document.getElementById("mobile-menu-toggle");
    if (!drawer || !toggle || !drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    window.AureliaScroll?.resumeScroll();
  }

  function initMobileMenu() {
    document.getElementById("mobile-menu-toggle")?.addEventListener("click", () => {
      const drawer = document.getElementById("mobile-drawer");
      if (drawer?.classList.contains("is-open")) {
        closeMobileDrawer();
      } else {
        openMobileDrawer();
      }
    });

    document.getElementById("mobile-drawer-close")?.addEventListener("click", closeMobileDrawer);
    document.getElementById("mobile-drawer-backdrop")?.addEventListener("click", closeMobileDrawer);
    document.querySelectorAll(".mobile-nav-link, .mobile-cta").forEach((link) => {
      link.addEventListener("click", closeMobileDrawer);
    });
  }

  function initInteractions() {
    loadFavorites();
    syncFavoriteButtons();
    initMobileMenu();
    initPropertyFiltering();
    initModals();
    initTestimonialSlider();
    initFaqAccordion();
    initPlanSelection();
    initForms();
  }

  return {
    initInteractions,
  };
})();
