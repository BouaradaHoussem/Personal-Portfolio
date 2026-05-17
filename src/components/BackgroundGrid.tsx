export function BackgroundGrid() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 bg-glow" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-base to-transparent" />
    </div>
  );
}
