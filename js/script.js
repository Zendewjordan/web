// Mobile navigation and small interactive details
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

document.querySelectorAll(".year, #year").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

// Demo interaction only. Connect this form to a school email service or backend
// before publishing if you want enquiries to be delivered.
const visitForm = document.querySelector("#visit-form");
const formNote = document.querySelector("#form-note");

if (visitForm && formNote) {
  visitForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formNote.textContent = "Thank you! This demo form is working locally, but it is not connected to the school's inbox yet.";
    visitForm.reset();
  });
}

const bookingForm = document.querySelector("#booking-form");
const bookingSuccess = document.querySelector("#booking-success");
const visitDate = document.querySelector("#visit-date");

if (visitDate) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];
  visitDate.min = localToday;
}

if (bookingForm && bookingSuccess) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(bookingForm);
    const date = new Date(`${data.get("date")}T12:00:00`);
    const dateLabel = date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric"
    });
    bookingSuccess.textContent = `Thank you. Your visit request for ${dateLabel} has been received.`;
  });
}


// Expand/collapse programme image cards with a soft fade animation.
document.querySelectorAll(".image-programme-card[role='button']").forEach((card) => {
  const toggleCard = () => {
    const expanded = card.classList.toggle("is-expanded");
    card.setAttribute("aria-expanded", String(expanded));
  };

  card.addEventListener("click", (event) => {
    // Let the programme-detail link navigate normally.
    if (event.target.closest("a")) return;
    toggleCard();
  });

  card.addEventListener("keydown", (event) => {
    if (event.target !== card) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleCard();
    }
  });
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scrollRevealElements = document.querySelectorAll("[data-scroll-reveal]");

if (scrollRevealElements.length && !prefersReducedMotion && "IntersectionObserver" in window) {
  document.body.classList.add("has-scroll-reveal");
  const scrollRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18 });

  scrollRevealElements.forEach((element) => scrollRevealObserver.observe(element));
}

const pageLoader = document.createElement("div");
pageLoader.className = "page-loader";
pageLoader.setAttribute("role", "status");
pageLoader.setAttribute("aria-label", "Loading page");

const loaderLogo = document.createElement("img");
loaderLogo.className = "page-loader-logo";
loaderLogo.src = new URL("../images/roong-aroon-logo.png", document.currentScript.src).href;
loaderLogo.alt = "";
loaderLogo.setAttribute("aria-hidden", "true");
pageLoader.appendChild(loaderLogo);

if (prefersReducedMotion) {
  pageLoader.hidden = true;
} else {
  const loaderStartedAt = Date.now();
  const dismissLoader = () => {
    const remainingTime = Math.max(0, 800 - (Date.now() - loaderStartedAt));
    window.setTimeout(() => pageLoader.classList.add("is-hidden"), remainingTime);
  };

  if (document.readyState === "complete") {
    dismissLoader();
  } else {
    window.addEventListener("load", dismissLoader, { once: true });
  }
}

document.body.appendChild(pageLoader);
if (!pageLoader.hidden) {
  window.requestAnimationFrame(() => pageLoader.classList.add("is-active"));
}

document.addEventListener("click", (event) => {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !(event.target instanceof Element)
  ) return;

  const link = event.target.closest("a");
  if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

  const destination = new URL(link.href, window.location.href);
  if (destination.origin !== window.location.origin) return;
  if (
    destination.pathname === window.location.pathname &&
    destination.search === window.location.search &&
    destination.hash
  ) return;

  event.preventDefault();
  document.body.classList.add("page-exit");
  window.setTimeout(() => window.location.assign(destination.href), 250);
});

