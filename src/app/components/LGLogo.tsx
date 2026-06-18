export function LGMark({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-label="L&G Consultancy">
      <defs>
        <linearGradient id="lg-mark-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#60a5fa" />
          <stop offset="0.55" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#1e40af" />
        </linearGradient>
        <linearGradient id="lg-mark-cyan" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <path
        fillRule="evenodd"
        fill="url(#lg-mark-blue)"
        d="M50 4 L90 27 L90 73 L50 96 L10 73 L10 27 Z M50 23 L26.5 36.5 L26.5 63.5 L50 77 L73.5 63.5 L73.5 36.5 Z"
      />
      <polygon fill="#0f2e5c" points="40,46 52,53 40,56" />
      <polygon fill="url(#lg-mark-cyan)" points="40,46 74,26.5 85.5,33 52,53" />
    </svg>
  );
}
