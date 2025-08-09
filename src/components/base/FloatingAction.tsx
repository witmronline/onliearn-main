export default function FloatingButton() {
  return (
    //  <!-- Floating Buttons -->
    <div class="fixed right-6 bottom-6 z-50 flex flex-col items-end gap-3">
      {/* <!-- Scroll to Top --> */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        class="bg-primary text-base-100 rounded-full p-3 shadow-xl transition hover:scale-105 sm:p-3.5"
        aria-label="Scroll to top"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5 sm:h-6 sm:w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M5 15l7-7 7 7"
          />
        </svg>
      </button>

      {/* <!-- Optional: Contact / Chat Button --> */}
      {/* <a
    href="/contact"
    class="bg-accent text-white shadow-xl hover:scale-105 transition rounded-full p-3 sm:p-3.5"
    aria-label="Contact support"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="h-5 w-5 sm:h-6 sm:w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
    >
      <path stroke-linecap="round" stroke-linejoin="round" d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  </a> */}
    </div>
  );
}
