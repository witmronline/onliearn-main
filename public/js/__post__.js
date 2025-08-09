document.addEventListener("DOMContentLoaded", () => {
  const elementO = document.querySelector("[data-o]");
  const elementS = document.querySelector("[data-s]");
  const storageKey = "emailPopupShown";

  // Helpers for cookies
  function getCookie(name) {
    return document.cookie.split("; ").reduce((r, v) => {
      const parts = v.split("=");
      return parts[0] === name ? decodeURIComponent(parts[1]) : r;
    }, "");
  }

  // Check if localStorage is available
  function isLocalStorageAvailable() {
    try {
      const testKey = "__test__";
      localStorage.setItem(testKey, testKey);
      localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  }

  // Check if popup has been shown (localStorage or cookies)
  function hasPopupBeenShown() {
    if (isLocalStorageAvailable()) {
      if (localStorage.getItem(storageKey) === "true") return true;
    }
    if (getCookie(storageKey) === "true") return true;
    return false;
  }

  // Exit early if popup already shown
  if (hasPopupBeenShown()) {
    if (elementS) elementS.classList.add("hidden");
    return;
  }

  // Safety check for elements
  if (!elementO || !elementS) {
    console.warn("Missing elements with [data-o] or [data-s] attribute.");
    return;
  }

  // Initial hidden + animation setup
  elementS.classList.add(
    "hidden",
    "opacity-0",
    "translate-y-6",
    "transition-all",
    "duration-[1500ms]",
    "ease-in-out",
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);

          // Show popup
          elementS.classList.remove("hidden");
          elementS.classList.add("block");

          requestAnimationFrame(() => {
            elementS.classList.remove("opacity-0", "translate-y-6");
            elementS.classList.add("opacity-100", "translate-y-0");
          });
        }
      });
    },
    { threshold: 0.1 },
  );

  observer.observe(elementO);
});

document.addEventListener("DOMContentLoaded", () => {
  const progressBar = document.getElementById("scrollProgressBar");
  const article = document.getElementById("reading-progress-target");

  if (!progressBar || !article) return;

  let articleTop = article.offsetTop;
  let articleHeight = article.offsetHeight;

  function updateDimensions() {
    articleTop = article.offsetTop;
    articleHeight = article.offsetHeight;
  }

  function setProgressBarWidth() {
    const scrollTop = window.scrollY;
    const distanceScrolled = scrollTop - articleTop;
    const progress = (distanceScrolled / articleHeight) * 100;

    const clamped = Math.min(Math.max(progress, 0), 100);
    progressBar.style.width = `${clamped}%`;
  }

  // Efficient scroll + resize handling
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        setProgressBarWidth();
        ticking = false;
      });
      ticking = true;
    }
  });

  window.addEventListener("resize", () => {
    updateDimensions();
    setProgressBarWidth();
  });

  // Initial trigger
  updateDimensions();
  setProgressBarWidth();
});
