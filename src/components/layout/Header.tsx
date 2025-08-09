import { useState, useEffect, useRef } from "preact/hooks";

import siteConfig from "../../../site.config.js";
import lodash from "lodash";
const { throttle } = lodash;

// import Search from "../base/Search.jsx";

import { Sun, Moon, X, Menu } from "lucide-preact";

export default function Header() {
  const [isDark, setIsDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrolledRef = useRef(scrolled);

  // Scroll trigger to style header
  useEffect(() => {
    scrolledRef.current = scrolled;
  }, [scrolled]);

  useEffect(() => {
    const theme = document.documentElement.getAttribute("data-theme");
    setIsDark(theme === siteConfig.app.themes.dark);
  }, []);

  useEffect(() => {
    const handleScroll = throttle(() => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolledRef.current) {
        setScrolled(isScrolled);
      }
    }, 100);

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      handleScroll.cancel();
    };
  }, []);

  // When toggled: Update theme + localStorage
  const toggleTheme = () => {
    const newTheme = isDark
      ? siteConfig.app.themes.light
      : siteConfig.app.themes.dark;

    // Apply to <html> for immediate theme update
    document.documentElement.setAttribute("data-theme", newTheme);

    // Save preference
    localStorage.setItem("theme", newTheme);

    // Update state
    setIsDark(!isDark);
  };

  const renderNavigationMenu = (navigations, onMobile = false) => {
    if (!navigations?.length) return null;

    return (
      <ul
        class={
          onMobile
            ? "text-base-content space-y-4 px-4 pt-2 pb-4 text-sm font-medium"
            : "text-base-content/80 hidden items-center gap-6 text-sm font-medium md:flex"
        }
      >
        {navigations.map(({ id, label, href, available }) => (
          <li
            key={id}
            class="hover:text-primary relative flex items-center gap-2 transition"
          >
            <a
              href={href}
              class="focus-visible:ring-primary/50 rounded-sm text-xs tracking-wider transition focus:outline-none focus-visible:ring-2"
            >
              {label}
            </a>

            {!available && (
              <span
                class={`bg-accent text-accent-content rounded-full px-2 py-0.5 text-[0.6rem] font-semibold shadow-sm transition ${
                  onMobile
                    ? "ml-2"
                    : "absolute -top-3.5 -right-8 whitespace-nowrap"
                }`}
              >
                Coming Soon
              </span>
            )}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <header
      class={`fixed inset-x-0 top-0 z-[1000] w-full transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-base-100/80 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav class="max-w-8xl relative z-50 mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div class="flex gap-4 sm:gap-6 md:gap-8">
          <a
            href="/"
            class="hover:text-primary text-base-content flex items-center rounded-full px-2 py-1 transition"
            aria-label="OnliLearn homepage"
          >
            <img
              src="/assets/logo.png"
              alt="OnliLearn Logo"
              class="h-10 w-10 object-contain"
              loading="lazy"
            />
            <span class="hidden text-[1.4rem] leading-tight font-extrabold tracking-tight sm:inline">
              OnliLearn
            </span>
          </a>

          {/* Desktop Navigation */}
          <ul class="text-base-content/80 hidden items-center gap-6 text-sm font-medium md:flex">
            {renderNavigationMenu(siteConfig?.navigation)}
          </ul>
        </div>

        {/* Right Side Controls */}
        <div class="flex items-center gap-2 rounded-full px-2 py-1 pl-2 transition sm:pr-4 md:pr-6 lg:pr-8">
          {/* Search */}
          {/* <Search class="mx-6" /> */}
          {/* Theme Toggle */}
          <label class="swap swap-rotate">
            {/* <!-- this hidden checkbox controls the state --> */}
            <input
              type="checkbox"
              class="theme-controller"
              checked={isDark}
              onChange={toggleTheme}
            />
            {/* <!-- sun icon --> */}
            <Sun class="swap-off h-5 w-5 fill-current" />
            {/* <!-- moon icon --> */}
            <Moon class="swap-on h-5 w-5 fill-current" />
          </label>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            class="hover:bg-base-300 rounded-lg p-2 transition md:hidden"
          >
            {mobileOpen ? (
              <X class="swap-on h-5 w-5 fill-current" />
            ) : (
              <Menu class="swap-on h-5 w-5 fill-current" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <div
        class={`overflow-hidden shadow-lg backdrop-blur transition-[max-height,opacity] duration-300 md:hidden ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul class="text-base-content space-y-4 px-4 py-4 text-sm font-medium">
          {renderNavigationMenu(siteConfig?.navigation, true)}
        </ul>
      </div>
    </header>
  );
}
