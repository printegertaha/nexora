/**
 * Custom futuristic geometric "X" emblem representing NEXORA's core identity:
 * interlocked prism-cut strokes blending electric blue, violet, and subtle crimson-pink.
 */
export function NexoraXMark({ className = "h-8 w-8" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id="nx-blade-a" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
        <linearGradient id="nx-blade-b" x1="42" y1="6" x2="6" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="55%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      {/* Primary diagonal prism stroke */}
      <path
        d="M8 9.5L16.2 9.5L25.4 22.2L21.3 27.9L8 9.5Z"
        fill="url(#nx-blade-a)"
      />
      <path
        d="M26.7 24L30.8 18.3L40 38.5H31.8L26.7 24Z"
        fill="url(#nx-blade-a)"
      />
      {/* Intersecting counter-diagonal stroke */}
      <path
        d="M39.5 9.5H31.2L8.5 38.5H16.8L39.5 9.5Z"
        fill="url(#nx-blade-b)"
      />
      {/* Crisp core energy node */}
      <circle cx="24" cy="24" r="2.2" fill="#f8fafc" />
    </svg>
  );
}
