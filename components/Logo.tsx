interface LogoProps {
  size?: number;
  className?: string;
}

export default function Logo({ size = 60, className = '' }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer orbit ring */}
      <circle
        cx="50"
        cy="50"
        r="45"
        fill="none"
        stroke="url(#gradient1)"
        strokeWidth="2"
        className="opacity-60"
      />

      {/* Inner orbit ring */}
      <ellipse
        cx="50"
        cy="50"
        rx="35"
        ry="20"
        fill="none"
        stroke="url(#gradient2)"
        strokeWidth="2"
        className="opacity-80"
        transform="rotate(-30 50 50)"
      />

      {/* Center satellite body */}
      <rect
        x="42"
        y="42"
        width="16"
        height="16"
        fill="url(#gradient3)"
        rx="2"
      />

      {/* Solar panels left */}
      <rect
        x="32"
        y="45"
        width="8"
        height="10"
        fill="#00E5FF"
        className="opacity-70"
      />

      {/* Solar panels right */}
      <rect
        x="60"
        y="45"
        width="8"
        height="10"
        fill="#00E5FF"
        className="opacity-70"
      />

      {/* Communication waves */}
      <path
        d="M 65 35 Q 75 30 80 25"
        stroke="#FF6B35"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 68 32 Q 78 27 83 22"
        stroke="#FF6B35"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        className="opacity-60"
      />
      <path
        d="M 71 29 Q 81 24 86 19"
        stroke="#FF6B35"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
        className="opacity-40"
      />

      {/* Stars */}
      <circle cx="20" cy="20" r="1.5" fill="#00E5FF" className="animate-pulse-slow" />
      <circle cx="80" cy="75" r="1" fill="#00E5FF" className="animate-pulse-slow" />
      <circle cx="15" cy="70" r="1.2" fill="#FF6B35" className="animate-pulse-slow" />

      {/* Gradients */}
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00E5FF" stopOpacity="1" />
          <stop offset="100%" stopColor="#0A1628" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00E5FF" />
          <stop offset="100%" stopColor="#0A4D7A" />
        </linearGradient>
      </defs>
    </svg>
  );
}
