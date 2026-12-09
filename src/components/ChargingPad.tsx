interface ChargingPadProps {
  size?: number;
  active?: boolean;
  isGhost?: boolean;
  label?: string;
  className?: string;
}

export function ChargingPad({
  size = 72,
  active = false,
  isGhost = false,
  label,
  className = '',
}: ChargingPadProps) {
  if (isGhost) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`relative flex items-center justify-center rounded-2xl border-2 border-dashed border-sky-400/50 bg-sky-500/10 ${className}`}
      >
        <span className="text-[11px] font-mono font-medium text-sky-400 uppercase tracking-wider">
          {label || 'Target'}
        </span>
      </div>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
      aria-label="Charging pad"
      role="img"
    >
      <defs>
        <radialGradient id="padGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={active ? '#34d399' : '#38bdf8'} stopOpacity={active ? 0.9 : 0.6} />
          <stop offset="100%" stopColor={active ? '#059669' : '#0369a1'} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer base pad */}
      <rect
        x="10"
        y="10"
        width="80"
        height="80"
        rx="20"
        fill="#0f172a"
        stroke={active ? '#10b981' : '#334155'}
        strokeWidth="3"
      />

      {/* Energy core glow */}
      <circle cx="50" cy="50" r="32" fill="url(#padGlow)" />

      {/* Inner ring */}
      <circle
        cx="50"
        cy="50"
        r="24"
        stroke={active ? '#34d399' : '#0284c7'}
        strokeWidth="2.5"
        strokeDasharray={active ? 'none' : '6 4'}
      />

      {/* Center power crystal */}
      <polygon
        points="50,34 62,44 62,56 50,66 38,56 38,44"
        fill={active ? '#6ee7b7' : '#38bdf8'}
        stroke="#ffffff"
        strokeWidth="1.5"
      />

      {/* Corner connector nodes */}
      <circle cx="20" cy="20" r="3.5" fill={active ? '#34d399' : '#64748b'} />
      <circle cx="80" cy="20" r="3.5" fill={active ? '#34d399' : '#64748b'} />
      <circle cx="20" cy="80" r="3.5" fill={active ? '#34d399' : '#64748b'} />
      <circle cx="80" cy="80" r="3.5" fill={active ? '#34d399' : '#64748b'} />
    </svg>
  );
}
