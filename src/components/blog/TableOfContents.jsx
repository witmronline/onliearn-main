import { useEffect, useState, useRef } from "preact/hooks";
import {
  X,
  List,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  ChevronsUpDown,
} from "lucide-preact";

export default function TOC({ toc, forMobile = false, className = "" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const dragOffset = useRef({ x: 0, y: 0 });
  const dragRef = useRef(null);
  const tocListRef = useRef(null);

  const padding = 10;
  const defaultWidth = 380;
  const minimizedWidth = 80;
  const expandedHeight = 350;
  const collapsedHeight = 220;

  const width = isMinimized ? minimizedWidth : defaultWidth;
  const height = isExpanded ? expandedHeight : collapsedHeight;

  const [position, setPosition] = useState({
    x: padding,
    y: window.innerHeight - height - padding,
  });

  // Clamp logic
  const clampX = (x) =>
    Math.max(padding, Math.min(window.innerWidth - width - padding, x));
  const clampY = () => window.innerHeight - height - padding;

  // Load saved position
  useEffect(() => {
    const saved = localStorage.getItem("tocPosition");
    const hidden = localStorage.getItem("tocHidden");
    if (hidden === "true") setIsHidden(true);

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const clampedX = clampX(parsed.x);
        const clampedY = clampY();
        setPosition({ x: clampedX, y: clampedY });
      } catch {}
    } else {
      setPosition({ x: padding, y: clampY() });
    }

    setTimeout(() => setHasMounted(true), 10);
  }, [width, height]);

  const snappedSide = position.x < window.innerWidth / 2 ? "left" : "right";

  // TOC filtering
  const filteredTOC = toc
    .filter((item) => item.tagName === "h2")
    .map(({ children, ...item }) => ({ ...item, children: [] }));

  const isVisible = filteredTOC.length >= 2;

  // IntersectionObserver
  useEffect(() => {
    if (!isVisible) return;

    const headings = Array.from(document.querySelectorAll("h2[id]"));
    if (!headings.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) {
          const index = filteredTOC.findIndex(
            (item) => item.id === visible.target.id,
          );
          if (index !== -1) {
            setActiveIndex(index);
            const list = tocListRef.current;
            const li = list?.querySelectorAll("li")[index];
            if (li && list) {
              const liTop = li.offsetTop;
              list.scrollTo({ top: liTop, behavior: "smooth" });
            }
          }
        }
      },
      {
        rootMargin: "0px 0px -60% 0px",
        threshold: 0.1,
      },
    );

    headings.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filteredTOC]);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleNext = () => {
    if (activeIndex < filteredTOC.length - 1)
      scrollToId(filteredTOC[activeIndex + 1].id);
  };

  const handlePrev = () => {
    if (activeIndex > 0) scrollToId(filteredTOC[activeIndex - 1].id);
  };

  const startDrag = (e) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    document.body.classList.add("no-select"); // 🔒 Prevent selection
    const rect = dragRef.current.getBoundingClientRect();
    dragOffset.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const duringDrag = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const newX = clampX(e.clientX - dragOffset.current.x);
    setPosition({ x: newX, y: clampY() }); // always sit at bottom flow
  };

  const endDrag = () => {
    if (!isDragging) return;
    setIsDragging(false);
    document.body.classList.remove("no-select"); // ✅ Restore selection
    const final = { x: clampX(position.x), y: clampY() };
    setPosition(final);
    localStorage.setItem("tocPosition", JSON.stringify(final));
  };

  const toggleExpand = () => {
    setIsExpanded((prev) => {
      const newHeight = prev ? collapsedHeight : expandedHeight;
      const newY = window.innerHeight - newHeight - padding;
      setPosition((p) => ({ ...p, y: newY }));
      return !prev;
    });
  };

  const visibilityClass = forMobile ? "block md:hidden" : "hidden md:block";
  if (!isVisible) return null;

  return (
    <div
      class={`${visibilityClass} ${className}`}
      onMouseMove={duringDrag}
      onMouseUp={endDrag}
    >
      {isHidden && (
        <button
          style={{
            position: "fixed",
            ...(snappedSide === "left"
              ? { left: `${padding}px` }
              : { right: `${padding}px` }),
            bottom: `${padding}px`,
            zIndex: 9999,
            transition: "opacity 0.3s ease",
          }}
          class="btn btn-sm btn-primary shadow-md"
          onClick={() => {
            setIsHidden(false);
            localStorage.setItem("tocHidden", "false");
          }}
        >
          <List />
        </button>
      )}

      {!isHidden && (
        <nav
          ref={dragRef}
          // onMouseDown={startDrag}
          style={{
            position: "fixed",
            top: `${position.y}px`,
            left: `${position.x}px`,
            // cursor: isDragging ? "grabbing" : "grab",
            zIndex: 9999,
            width,
            height,
            opacity: hasMounted ? 1 : 0,
            transform: hasMounted ? "scale(1)" : "scale(0.95)",
            transition: hasMounted
              ? "top 0.3s ease, left 0.3s ease, height 0.3s ease, opacity 0.3s ease, transform 0.3s ease"
              : "none", // Skip transition on init
          }}
          role="navigation"
          aria-label="Table of Contents"
          class="bg-base-200 flex flex-col overflow-hidden rounded-xl px-2 py-4 shadow-md"
        >
          {/* Minimize / Hide Button */}
          <div class="mb-4 flex gap-1 px-2">
            <button
              class="btn btn-xs btn-ghost bg-base-300 text-base-content/60 hover:text-base-content w-[15%] text-xs"
              onClick={() => {
                setIsHidden(true);
                localStorage.setItem("tocHidden", "true");
              }}
              aria-label="Hide TOC"
            >
              <X class="h-3 w-3" />
            </button>

            {/* Expand Button */}
            <button
              onClick={toggleExpand}
              class="btn btn-xs btn-ghost bg-base-300 text-base-content/60 hover:text-base-content w-[15%] text-xs"
            >
              <ChevronsUpDown class="h-3 w-3" />
            </button>

            {/* Drag Bar */}
            <button
              style={{
                cursor: isDragging ? "grabbing" : "grab",
                transition: hasMounted
                  ? "top 0.3s ease, left 0.3s ease, height 0.3s ease, opacity 0.3s ease, transform 0.3s ease"
                  : "none", // Skip transition on init
              }}
              class="btn btn-xs btn-circle w-[70%]"
              onMouseDown={startDrag}
            >
              {isMinimized ? (
                <ChevronRight class="h-3 w-3" />
              ) : (
                <ChevronsUpDown class="h-3 w-3" />
              )}
            </button>
          </div>

          {/* Header */}
          <div class="mb-2 flex items-center justify-between px-2">
            <button onClick={handlePrev} class="btn btn-xs btn-outline">
              <ChevronLeft class="h-4 w-4" />
            </button>
            <span class="text-primary max-w-[200px] truncate text-sm font-semibold">
              {filteredTOC[activeIndex]?.text ?? ""}
            </span>
            <button onClick={handleNext} class="btn btn-xs btn-outline">
              <ChevronRight class="h-4 w-4" />
            </button>
          </div>

          {/* TOC list */}
          {!isMinimized && (
            <>
              <div
                class="custom-scrollbar flex-1 overflow-y-auto pr-1"
                ref={tocListRef}
              >
                <ul class="space-y-2">
                  {filteredTOC.map((item, index) => (
                    <li key={item.id}>
                      <button
                        onClick={() => scrollToId(item.id)}
                        class={`flex w-full items-start gap-2 rounded-lg px-3 py-2 text-left text-sm leading-snug font-medium transition-all ${
                          activeIndex === index
                            ? "bg-primary/10 text-primary"
                            : "text-base-content/70 hover:text-base-content hover:bg-base-200"
                        }`}
                      >
                        <ArrowRight
                          class={`mt-[2px] h-4 w-4 shrink-0 transition-opacity ${
                            activeIndex === index ? "opacity-90" : "opacity-40"
                          }`}
                        />
                        <span class="line-clamp-2">{item.text}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </nav>
      )}
    </div>
  );
}
