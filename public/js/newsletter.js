document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("newsletterSubmitForm");
  const emailInput = document.getElementById("newsletterEmail");
  const submitButton = document.getElementById("newsletterSubmitButton");
  const errorMessage = document.getElementById("newsletterError");
  const labelDefault = submitButton.querySelector(".label-default");
  const labelLoading = submitButton.querySelector(".label-loading");
  const storageKey = "emailPopupShown";

  // Helpers for cookies
  function setCookie(name, value, days = 365) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie =
      name +
      "=" +
      encodeURIComponent(value) +
      "; expires=" +
      expires +
      "; path=/";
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

  // Mark popup as shown in both localStorage and cookie
  function markPopupAsShown() {
    if (isLocalStorageAvailable()) {
      localStorage.setItem(storageKey, "true");
    }
    setCookie(storageKey, "true");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();

    // Reset UI
    errorMessage.textContent = "";
    errorMessage.classList.add("hidden");

    submitButton.disabled = true;
    labelDefault.classList.add("hidden");
    labelLoading.classList.remove("hidden");

    const formData = new FormData();
    formData.append("email", email);

    fetch("/api/newsletter", {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.success) {
          // Mark popup as shown so it doesn't annoy user again
          markPopupAsShown();

          // Redirect or show thank-you UI
          window.location.href = "/thank-you";
        } else {
          errorMessage.textContent =
            "There was an error submitting your email. Please try again.";
          errorMessage.classList.remove("hidden");
        }
      })
      .catch(() => {
        errorMessage.textContent =
          "There was an error submitting your email. Please try again.";
        errorMessage.classList.remove("hidden");
      })
      .finally(() => {
        submitButton.disabled = false;
        labelDefault.classList.remove("hidden");
        labelLoading.classList.add("hidden");
      });
  });
});
