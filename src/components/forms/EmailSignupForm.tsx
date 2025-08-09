import { cn } from "tailwind-variants";

export interface Props {
  className: string;
  popup: boolean;
}

export default function EmailSingupWrapper({
  className = "",
  popup = false,
  ...props
}: Props) {
  return (
    <div
      id="popup-wrapper"
      class={cn([
        popup
          ? "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          : "relative min-h-screen",
        "antialiased",
        className,
      ])}
      {...props}
      role={popup ? "dialog" : undefined}
      aria-modal={popup ? "true" : undefined}
    >
      <section
      class={cn([
        "relative w-full max-w-4xl text-center",
        "rounded-3xl px-4 py-10 sm:px-14 sm:py-16",
        "bg-base-100 text-base-content ring-base-300 shadow-xl ring-1",
        popup &&
          "animate-fadeIn max-h-screen scale-95 overflow-y-auto transition-all duration-500 ease-out sm:scale-100",
      ])}
      >
        {popup && (
          <button
            id="close-popup-btn"
            class="bg-base-200 text-base-content hover:bg-base-300 absolute top-4 right-4 rounded-full p-2"
            aria-label="Close popup"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="size-6"
            >
              <path
                fill-rule="evenodd"
                d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        )}

        <header class="mb-10">
          <h1 class="mb-3 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl md:text-4xl">
            Join 10,000+ Smart Creators
          </h1>
          <p class="text-base-content/70 mx-auto max-w-2xl text-base sm:text-lg">
            Weekly AI insights, top tools, and exclusive deals — no spam, just
            real value.
          </p>
        </header>

        <div class="mx-auto mb-10 max-w-xl">
          <form
            class="bg-base-200 flex items-center overflow-hidden rounded-full shadow-inner backdrop-blur-sm"
            role="search"
            aria-label="Subscribe to newsletter"
            onSubmit={(event) => event.preventDefault()}
          >
            <div class="flex w-full items-center gap-2 px-5 py-3">
              <input
                type="email"
                required
                placeholder="Enter your email to subscribe"
                aria-label="Email address"
                class="text-base-content placeholder:text-base-content/60 w-full bg-transparent text-sm focus:outline-none sm:text-base"
              />
              <button
                type="submit"
                class="text-base-content hover:text-accent transition hover:scale-105"
                aria-label="Subscribe"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  class="h-6 w-6"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M17.834 6.166a8.25 8.25 0 1 0 0 11.668.75.75 0 0 1 1.06 1.06c-3.807 3.808-9.98 3.808-13.788 0-3.808-3.807-3.808-9.98 0-13.788 3.807-3.808 9.98-3.808 13.788 0A9.722 9.722 0 0 1 21.75 12c0 .975-.296 1.887-.809 2.571-.514.685-1.28 1.179-2.191 1.179-.904 0-1.666-.487-2.18-1.164a5.25 5.25 0 1 1-.82-6.26V8.25a.75.75 0 0 1 1.5 0V12c0 .682.208 1.27.509 1.671.3.401.659.579.991.579.332 0 .69-.178.991-.579.3-.4.509-.99.509-1.671a8.222 8.222 0 0 0-2.416-5.834ZM15.75 12a3.75 3.75 0 1 0-7.5 0 3.75 3.75 0 0 0 7.5 0Z"
                  ></path>
                </svg>
              </button>
            </div>
          </form>
        </div>

        <ul class="text-base-content/70 mx-auto mb-12 flex max-w-4xl flex-col items-center justify-center gap-4 text-left text-sm sm:text-base lg:flex-row lg:flex-wrap lg:items-start">
          {[
            "Actionable AI insights every week",
            "Top tool picks & tutorials",
            "Early access to exclusive deals",
          ].map((benefit) => (
            <li class="flex w-full items-start gap-3 sm:w-auto">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="text-success mt-1 size-5 flex-shrink-0"
              >
                <path
                  fill-rule="evenodd"
                  d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z"
                  clip-rule="evenodd"
                />
              </svg>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>

        <div class="hidden flex-wrap items-center justify-center gap-6 opacity-80 sm:flex">
          <img
            src="/Google.svg"
            alt="Trusted by Google"
            class="h-8 max-w-[100px]"
            loading="lazy"
          />
          <img
            src="/openai-white.svg"
            alt="Powered by OpenAI"
            class="h-8 max-w-[100px]"
            loading="lazy"
          />
          <img
            src="/udemy.svg"
            alt="Recognized by Udemy"
            class="h-8 max-w-[100px]"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
{
  /* <script is:raw>
  if ({ popup }) {
    document.addEventListener("DOMContentLoaded", function () {
      const closeBtn = document.getElementById("close-popup-btn");
      const popupWrapper = document.getElementById("popup-wrapper");

      if (closeBtn && popupWrapper) {
        closeBtn.addEventListener("click", function () {
          popupWrapper.classList.add("opacity-0", "pointer-events-none");
          setTimeout(() => {
            popupWrapper.style.display = "none";
          }, 300);
        });
      }
    });
  }
</script> */
}
