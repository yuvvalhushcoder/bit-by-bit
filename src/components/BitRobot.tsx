interface BitRobotProps {
  mood?: 'normal' | 'happy' | 'thinking' | 'confused';
  size?: number;
  className?: string;
  powered?: boolean;
}

export function BitRobot({
  mood = 'normal',
  size = 56,
  className = '',
  powered = false,
}: BitRobotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
      aria-label="Bit the robot"
      role="img"
    >
      <defs>
        <radialGradient id="antennaGlow" cx="50%" cy="50%" r="50%">
          <stop
            offset="0%"
            stopColor={powered ? 'var(--robot-powered)' : 'var(--robot-accent)'}
            stopOpacity="1"
          />
          <stop
            offset="100%"
            stopColor={powered ? 'var(--robot-powered)' : 'var(--robot-accent)'}
            stopOpacity="0"
          />
        </radialGradient>
        <linearGradient id="bodyGrad" x1="20" y1="20" x2="80" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--robot-body-top)" />
          <stop offset="1" stopColor="var(--robot-body-bottom)" />
        </linearGradient>
        <linearGradient id="chestGrad" x1="30" y1="56" x2="70" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--robot-visor)" />
          <stop offset="1" stopColor="var(--robot-body-bottom)" />
        </linearGradient>
      </defs>

      {/* Antenna stalk */}
      <line
        x1="50"
        y1="18"
        x2="50"
        y2="8"
        stroke="var(--text-muted)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Antenna orb glow */}
      <circle cx="50" cy="7" r="7" fill="url(#antennaGlow)" opacity="0.6" />
      <circle cx="50" cy="7" r="4.5" fill={powered ? 'var(--robot-powered)' : 'var(--robot-accent)'} />

      {/* Head / Body shell */}
      <rect
        x="22"
        y="18"
        width="56"
        height="64"
        rx="14"
        fill="url(#bodyGrad)"
        stroke={powered ? 'var(--robot-powered)' : 'var(--robot-visor-border)'}
        strokeWidth="2.5"
      />

      {/* Face visor */}
      <rect
        x="29"
        y="25"
        width="42"
        height="26"
        rx="8"
        fill="var(--robot-visor)"
        stroke="var(--robot-visor-border)"
        strokeWidth="1.5"
      />

      {/* Eyes based on mood */}
      {mood === 'happy' && (
        <g
          stroke={powered ? 'var(--robot-powered)' : 'var(--robot-accent)'}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        >
          <path d="M 36 41 Q 40 33 44 41" />
          <path d="M 56 41 Q 60 33 64 41" />
        </g>
      )}

      {mood === 'thinking' && (
        <g>
          <circle cx="40" cy="37" r="3.5" fill="var(--robot-accent)" />
          <circle cx="60" cy="34" r="4.5" fill="var(--robot-accent)" />
          <line
            x1="36"
            y1="31"
            x2="44"
            y2="33"
            stroke="var(--robot-accent)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="56"
            y1="28"
            x2="65"
            y2="30"
            stroke="var(--robot-accent)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      )}

      {mood === 'confused' && (
        <g>
          <circle cx="39" cy="38" r="4" fill="var(--warning-text)" />
          <circle cx="61" cy="37" r="2.5" fill="var(--warning-text)" />
          <path
            d="M 46 45 Q 50 42 54 45"
            stroke="var(--warning-text)"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      )}

      {mood === 'normal' && (
        <g fill={powered ? 'var(--robot-powered)' : 'var(--robot-accent)'}>
          <circle cx="40" cy="37" r="3.8" />
          <circle cx="60" cy="37" r="3.8" />
          <circle cx="41.2" cy="35.8" r="1.2" fill="#ffffff" />
          <circle cx="61.2" cy="35.8" r="1.2" fill="#ffffff" />
        </g>
      )}

      {/* Chest panel */}
      <rect
        x="32"
        y="57"
        width="36"
        height="18"
        rx="5"
        fill="url(#chestGrad)"
        stroke="var(--robot-visor-border)"
        strokeWidth="1.2"
      />

      {/* Battery power indicators */}
      <g>
        <rect
          x="37"
          y="62"
          width="6"
          height="8"
          rx="1.5"
          fill={powered ? 'var(--robot-powered)' : 'var(--robot-accent)'}
          opacity={powered ? 1 : 0.7}
        />
        <rect
          x="47"
          y="62"
          width="6"
          height="8"
          rx="1.5"
          fill={powered ? 'var(--robot-powered)' : 'var(--robot-accent)'}
          opacity={powered ? 1 : 0.85}
        />
        <rect
          x="57"
          y="62"
          width="6"
          height="8"
          rx="1.5"
          fill={powered ? 'var(--robot-powered)' : 'var(--robot-accent)'}
        />
      </g>

      {/* Ear / Bolt side details */}
      <rect x="18" y="32" width="4" height="12" rx="2" fill="var(--robot-visor-border)" />
      <rect x="78" y="32" width="4" height="12" rx="2" fill="var(--robot-visor-border)" />

      {/* Base tracks / hover thruster */}
      <rect
        x="26"
        y="82"
        width="16"
        height="6"
        rx="2"
        fill="var(--robot-body-bottom)"
        stroke="var(--robot-visor-border)"
        strokeWidth="1"
      />
      <rect
        x="58"
        y="82"
        width="16"
        height="6"
        rx="2"
        fill="var(--robot-body-bottom)"
        stroke="var(--robot-visor-border)"
        strokeWidth="1"
      />
      {powered && (
        <path
          d="M 28 89 Q 34 94 40 89 M 60 89 Q 66 94 72 89"
          stroke="var(--robot-powered)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
