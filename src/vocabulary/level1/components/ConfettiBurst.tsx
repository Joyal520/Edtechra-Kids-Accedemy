export function ConfettiBurst({ active }: { active: boolean }) {
  if (!active) return null;

  const colors = ['#FFD978', '#F28B55', '#76BDB5', '#B9DDF0', '#E98779', '#A9C9A5'];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {Array.from({ length: 28 }).map((_, idx) => {
        const left = `${6 + ((idx * 3.3) % 88)}%`;
        const delay = `${(idx % 7) * 0.05}s`;
        const color = colors[idx % colors.length];
        return (
          <span
            key={idx}
            className="absolute -top-4 h-4 w-2.5 rounded-sm animate-[confetti-drop_1.3s_ease-in_forwards]"
            style={{
              left,
              backgroundColor: color,
              animationDelay: delay,
            }}
          />
        );
      })}
    </div>
  );
}
