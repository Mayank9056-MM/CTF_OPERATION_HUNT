import Link from "next/link";

/**
 * Minimal CTF Hunt brand mark & lockup matching assets/logo/Logo Sheet.png.
 * Preserves the exact three-phase color identity: #22c55e, #f97316, #f87171.
 */
export function BrandMark({ size = 36, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Corner viewfinder brackets */}
      <g
        stroke="currentColor"
        className="text-slate-100"
        strokeWidth="4.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        <path d="M10 22V10H22" />
        <path d="M42 10H54V22" />
        <path d="M10 42V54H22" />
        <path d="M42 54H54V42" />
      </g>

      {/* Three-phase signal trail */}
      <line
        x1="19"
        y1="45"
        x2="31"
        y2="33"
        stroke="#22c55e"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <line
        x1="31"
        y1="33"
        x2="42.5"
        y2="21.5"
        stroke="#f97316"
        strokeWidth="3.8"
        strokeLinecap="round"
      />

      {/* Phase I node (Green) */}
      <circle cx="19" cy="45" r="4.8" fill="#22c55e" />

      {/* Phase II node (Orange) */}
      <circle cx="31" cy="33" r="4.4" fill="#f97316" />

      {/* Phase III target node (Red) */}
      <circle
        cx="42.5"
        cy="21.5"
        r="8"
        fill="#020617"
        stroke="#f87171"
        strokeWidth="3.4"
      />
      <circle cx="42.5" cy="21.5" r="3.2" fill="#f87171" />
    </svg>
  );
}

export function BrandLogo({
  href = "/",
  size = "md",
  showTagline = true,
  className = "",
}) {
  const sizes = {
    sm: {
      mark: 28,
      title: "text-base tracking-[0.18em]",
      tagline: "text-[10px] tracking-[0.2em]",
      bar: "h-[2px]",
      gap: "gap-2.5",
    },
    md: {
      mark: 36,
      title: "text-lg sm:text-xl tracking-[0.22em]",
      tagline: "text-[10px] sm:text-[11px] tracking-[0.22em]",
      bar: "h-[2.5px]",
      gap: "gap-3",
    },
    lg: {
      mark: 48,
      title: "text-2xl sm:text-3xl tracking-[0.24em]",
      tagline: "text-xs tracking-[0.25em]",
      bar: "h-[3px]",
      gap: "gap-4",
    },
  };

  const s = sizes[size] || sizes.md;

  const inner = (
    <span className={`inline-flex items-center ${s.gap} group ${className}`}>
      <BrandMark
        size={s.mark}
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-mono font-extrabold text-slate-50 uppercase whitespace-nowrap ${s.title}`}
        >
          CTF HUNT
        </span>
        <span
          className={`w-full rounded-full mt-1.5 bg-gradient-to-r from-[#22c55e] to-[#f97316] ${s.bar}`}
          aria-hidden="true"
        />
        {showTagline && (
          <span
            className={`font-mono font-semibold text-[#22c55e] mt-1.5 whitespace-nowrap ${s.tagline}`}
          >
            OSINT // OPERATION HUNT
          </span>
        )}
      </span>
    </span>
  );

  if (!href) return inner;

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/70"
      aria-label="CTF Hunt Home"
    >
      {inner}
    </Link>
  );
}
