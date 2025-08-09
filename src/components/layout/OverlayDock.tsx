export default function OverlayDock({ children }) {
  return (
    <div class="pointer-events-none fixed inset-x-0 bottom-4 z-[9999] px-4">
      <div class="pointer-events-auto mx-auto flex max-w-lg items-center justify-between gap-8 transition-all">
        {children}
      </div>
    </div>
  );
}
