/**
 * Pure atmospheric space backdrop with subtle starfield, nebula luminescence,
 * diagonal English NEXORA signature (upper-left -> lower-right) featuring a
 * bespoke geometric X, and balanced Arabic نـِكسورا background typography.
 * Non-interactive, clipped cleanly to prevent overflow and never obscuring cards.
 */
export function CosmicBackdrop() {
  return (
    <div
      aria-hidden="true"
      dir="ltr"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Subtle Nebula Glows */}
      <div
        className="absolute -top-32 -left-24 h-[480px] w-[480px] rounded-full blur-[110px] opacity-[0.34] [html[data-theme='light']_&]:opacity-[0.14]"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.55) 0%, rgba(109, 40, 217, 0.25) 55%, transparent 75%)",
        }}
      />
      <div
        className="absolute top-[15%] right-[-10%] h-[520px] w-[520px] rounded-full blur-[120px] opacity-[0.26] [html[data-theme='light']_&]:opacity-[0.12]"
        style={{
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.55) 0%, rgba(236, 72, 153, 0.25) 55%, transparent 75%)",
        }}
      />
      <div
        className="absolute -bottom-36 left-[28%] h-[420px] w-[540px] rounded-full blur-[110px] opacity-[0.22] [html[data-theme='light']_&]:opacity-[0.10]"
        style={{
          background:
            "radial-gradient(circle, rgba(236, 72, 153, 0.45) 0%, rgba(59, 130, 246, 0.25) 55%, transparent 78%)",
        }}
      />

      {/* Subtle Starfield & Faint Orbital Grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.38] [html[data-theme='light']_&]:opacity-[0.16]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="star-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.9" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="text-[#c7d7ff] [html[data-theme='light']_&]:text-[#6d28d9]">
          <circle cx="8%" cy="14%" r="1.4" />
          <circle cx="19%" cy="28%" r="1" />
          <circle cx="31%" cy="9%" r="1.6" />
          <circle cx="46%" cy="22%" r="1.1" />
          <circle cx="62%" cy="11%" r="1.5" />
          <circle cx="77%" cy="19%" r="1.2" />
          <circle cx="91%" cy="12%" r="1.7" />
          <circle cx="14%" cy="66%" r="1.2" />
          <circle cx="27%" cy="81%" r="1.6" />
          <circle cx="48%" cy="88%" r="1.1" />
          <circle cx="69%" cy="76%" r="1.5" />
          <circle cx="86%" cy="84%" r="1.3" />
          <circle cx="94%" cy="54%" r="1.1" />
          <circle cx="5%" cy="46%" r="1.2" />
          <circle cx="54%" cy="52%" r="0.9" />
        </g>
        <line
          x1="0%"
          y1="18%"
          x2="100%"
          y2="82%"
          stroke="currentColor"
          strokeOpacity="0.06"
          strokeWidth="1"
          className="text-[#8b5cf6]"
        />
      </svg>

      {/* Diagonal Artistic NEXORA Signature (Upper-Left -> Lower-Right) */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="w-[140vw] max-w-[1850px] -translate-y-4 rotate-[21deg] sm:w-[122vw] md:rotate-[19deg]"
          style={{ transformOrigin: "center center" }}
        >
          <svg
            viewBox="0 0 1600 320"
            className="w-full h-auto opacity-[0.14] [html[data-theme='light']_&]:opacity-[0.11]"
            fill="none"
          >
            <defs>
              <linearGradient
                id="diag-nexora-stroke"
                x1="0"
                y1="0"
                x2="1600"
                y2="260"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="45%" stopColor="#8b5cf6" />
                <stop offset="80%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#60a5fa" />
              </linearGradient>
              <linearGradient
                id="diag-x-fill"
                x1="560"
                y1="40"
                x2="770"
                y2="275"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                <stop offset="55%" stopColor="#8b5cf6" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#ec4899" stopOpacity="0.45" />
              </linearGradient>
            </defs>

            {/* N E */}
            <text
              x="70"
              y="238"
              fontFamily="var(--font-display), sans-serif"
              fontSize="220"
              fontWeight="700"
              letterSpacing="26"
              fill="none"
              stroke="url(#diag-nexora-stroke)"
              strokeWidth="2.5"
            >
              NE
            </text>

            {/* Bespoke Geometric X centerpiece */}
            <g transform="translate(540, 42)">
              <path
                d="M16 14 H76 L130 96 L96 144 L16 14 Z"
                fill="url(#diag-x-fill)"
                stroke="url(#diag-nexora-stroke)"
                strokeWidth="2.5"
              />
              <path
                d="M142 152 L176 104 L244 206 H184 L142 152 Z"
                fill="url(#diag-x-fill)"
                stroke="url(#diag-nexora-stroke)"
                strokeWidth="2.5"
              />
              <path
                d="M238 14 H178 L20 206 H80 L238 14 Z"
                fill="url(#diag-x-fill)"
                stroke="url(#diag-nexora-stroke)"
                strokeWidth="2.5"
              />
              <circle
                cx="130"
                cy="110"
                r="8"
                fill="#52d7e8"
                fillOpacity="0.8"
              />
            </g>

            {/* O R A */}
            <text
              x="830"
              y="238"
              fontFamily="var(--font-display), sans-serif"
              fontSize="220"
              fontWeight="700"
              letterSpacing="26"
              fill="none"
              stroke="url(#diag-nexora-stroke)"
              strokeWidth="2.5"
            >
              ORA
            </text>
          </svg>
        </div>
      </div>

      {/* Balanced Large-Scale Arabic Typography (نـِكسورا) on Counter-Axis */}
      <div
        dir="rtl"
        lang="ar"
        className="absolute top-[9%] right-[3%] hidden font-[family-name:var(--font-ibm-arabic)] text-[clamp(4.5rem,11vw,11.5rem)] font-bold leading-none tracking-tight text-[#8b5cf6] opacity-[0.075] [html[data-theme='light']_&]:text-[#4c1d95] [html[data-theme='light']_&]:opacity-[0.06] sm:block"
      >
        نـِكسورا
      </div>
      <div
        dir="rtl"
        lang="ar"
        className="absolute bottom-[4%] left-[4%] font-[family-name:var(--font-ibm-arabic)] text-[clamp(3.75rem,9vw,9.5rem)] font-bold leading-none tracking-tight text-[#38bdf8] opacity-[0.065] [html[data-theme='light']_&]:text-[#2563eb] [html[data-theme='light']_&]:opacity-[0.05]"
      >
        نـِكسورا
      </div>
    </div>
  );
}
