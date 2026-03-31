const menuToggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");
const uiData = (window.FITFLAIR_DATA && window.FITFLAIR_DATA.ui) || {};

if (menuToggle && nav) {
  const mobileQuery = window.matchMedia("(max-width: 780px)");
  const navBackdrop = document.createElement("button");
  navBackdrop.type = "button";
  navBackdrop.className = "nav-backdrop";
  navBackdrop.setAttribute("aria-label", "Close menu");
  document.body.appendChild(navBackdrop);

  const closeMenu = () => {
    nav.classList.remove("is-open");
    navBackdrop.classList.remove("is-visible");
    document.body.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  const openMenu = () => {
    nav.classList.add("is-open");
    navBackdrop.classList.add("is-visible");
    document.body.classList.add("nav-open");
    menuToggle.setAttribute("aria-expanded", "true");
  };

  menuToggle.addEventListener("click", () => {
    if (nav.classList.contains("is-open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navBackdrop.addEventListener("click", closeMenu);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileQuery.matches) {
        closeMenu();
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (!mobileQuery.matches || !nav.classList.contains("is-open")) {
      return;
    }

    const clickedInsideNav = nav.contains(event.target);
    const clickedMenuToggle = menuToggle.contains(event.target);
    if (!clickedInsideNav && !clickedMenuToggle) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (!mobileQuery.matches) {
      closeMenu();
    }
  });
}

const currentPath = window.location.pathname;
document.querySelectorAll("[data-link]").forEach((link) => {
  const href = link.getAttribute("href") || "";
  const isHome = href.includes("index.html") && (currentPath.endsWith("/") || currentPath.endsWith("index.html") || currentPath.endsWith("clothing%20website"));
  
  if (
    isHome ||
    (href.includes("shop.html") && currentPath.includes("shop.html")) ||
    (href.includes("collections.html") && currentPath.includes("collections.html")) ||
    (href.includes("product.html") && currentPath.includes("product.html")) ||
    (href.includes("journal.html") && currentPath.includes("journal.html")) ||
    (href.includes("about.html") && currentPath.includes("about.html")) ||
    (href.includes("contact.html") && currentPath.includes("contact.html"))
  ) {
    link.classList.add("is-active");
  }
});

document.querySelectorAll("[data-quantity]").forEach((quantityBox) => {
  const valueEl = quantityBox.querySelector("[data-qty-value]");
  const minus = quantityBox.querySelector("[data-qty-minus]");
  const plus = quantityBox.querySelector("[data-qty-plus]");

  const updateQty = (nextValue) => {
    const safeValue = Math.max(1, nextValue);
    valueEl.textContent = String(safeValue);
  };

  minus?.addEventListener("click", () => {
    updateQty(Number(valueEl.textContent) - 1);
  });

  plus?.addEventListener("click", () => {
    updateQty(Number(valueEl.textContent) + 1);
  });
});

document.querySelectorAll("[data-filter-chip]").forEach((chip) => {
  chip.addEventListener("click", () => {
    const group = chip.closest("[data-chip-group]");
    group?.querySelectorAll("[data-filter-chip]").forEach((item) => item.classList.remove("is-active"));
    chip.classList.add("is-active");
  });
});

document.querySelectorAll(".size-row").forEach((sizeGroup) => {
  sizeGroup.querySelectorAll(".size-btn").forEach((button) => {
    button.addEventListener("click", () => {
      sizeGroup.querySelectorAll(".size-btn").forEach((item) => item.classList.remove("is-selected"));
      button.classList.add("is-selected");
    });
  });
});

document.querySelectorAll("[data-toast-button]").forEach((button) => {
  button.addEventListener("click", () => {
    const originalLabel = button.textContent;
    button.textContent = uiData.addToBagLabel || "Added";
    button.disabled = true;
    setTimeout(() => {
      button.textContent = originalLabel;
      button.disabled = false;
    }, 1800);
  });
});

document.querySelectorAll("[data-newsletter-form], [data-contact-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = form.parentElement.querySelector("[data-form-note]");
    if (note) {
      note.textContent = uiData.formSuccessMessage || "Thanks. Your request has been captured for the FitFlair concierge team.";
    }
    form.reset();
  });
});

const yearNode = document.querySelector("[data-year]");
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

// ── Scroll-triggered fade-up observer ──────────────────────────────────
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        fadeObserver.unobserve(entry.target); // fire once only
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".fade-up").forEach((el) => {
  fadeObserver.observe(el);
});

