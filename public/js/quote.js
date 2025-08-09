async function fetchQuote() {
  const quoteSkeleton = document.getElementById("quote-skeleton");
  const adviceQuote = document.getElementById("advice-quote");

  try {
    const res = await fetch(`/api/quotes?timestamp=${Date.now()}`);
    if (!res.ok) throw new Error("Network response not ok");
    const data = await res.json();

    quoteSkeleton.style.display = "none";
    adviceQuote.textContent =
      data.q && data.a ? `“${data.q}” — ${data.a}` : "No quote found.";
    adviceQuote.classList.add("opacity-100");
  } catch (error) {
    quoteSkeleton.style.display = "none";
    adviceQuote.textContent = "Failed to fetch quote 😢";
    adviceQuote.classList.add("opacity-100");
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", fetchQuote);
} else {
  fetchQuote();
}
