// Illustrated school building used in the hero instead of a stock photo.
// Can be replaced with a real photo of the school later.
export default function SchoolScene() {
  const windows = [0, 1, 2];
  return (
    <svg
      viewBox="0 0 480 420"
      className="h-auto w-full rounded-[2.25rem] shadow-2xl shadow-plum/15"
      role="img"
      aria-label="Illustration of a school building"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbe3b2" />
          <stop offset="1" stopColor="#fdf4e3" />
        </linearGradient>
        <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5aa58c" />
          <stop offset="1" stopColor="#2f6f5e" />
        </linearGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf2" />
          <stop offset="1" stopColor="#f1e4cf" />
        </linearGradient>
      </defs>

      <rect width="480" height="420" fill="url(#sky)" />
      <circle cx="385" cy="85" r="38" fill="#f9cc0d" opacity="0.9" />
      <circle cx="385" cy="85" r="56" fill="#f9cc0d" opacity="0.18" />

      <path d="M0 300 Q120 240 240 285 T480 270 V420 H0z" fill="url(#hill)" opacity="0.55" />
      <path d="M0 330 Q140 290 260 320 T480 310 V420 H0z" fill="url(#hill)" />

      {/* Flag */}
      <line x1="240" y1="58" x2="240" y2="122" stroke="#58032d" strokeWidth="3" />
      <rect x="241" y="60" width="34" height="8" fill="#f08a24" />
      <rect x="241" y="68" width="34" height="8" fill="#ffffff" />
      <rect x="241" y="76" width="34" height="8" fill="#138808" />
      <circle cx="258" cy="72" r="2.6" fill="none" stroke="#1d3c8f" strokeWidth="1" />

      {/* Side wings */}
      <rect x="70" y="190" width="120" height="125" fill="url(#wall)" />
      <rect x="290" y="190" width="120" height="125" fill="url(#wall)" />
      <path d="M60 192 L130 160 L200 192z" fill="#991757" />
      <path d="M280 192 L350 160 L420 192z" fill="#991757" />

      {windows.map((i) => (
        <g key={`l${i}`}>
          <rect x={86 + i * 34} y="215" width="22" height="28" rx="3" fill="#2b3f7a" opacity="0.85" />
          <rect x={86 + i * 34} y="262" width="22" height="28" rx="3" fill="#2b3f7a" opacity="0.85" />
          <rect x={306 + i * 34} y="215" width="22" height="28" rx="3" fill="#2b3f7a" opacity="0.85" />
          <rect x={306 + i * 34} y="262" width="22" height="28" rx="3" fill="#2b3f7a" opacity="0.85" />
        </g>
      ))}

      {/* Main block */}
      <rect x="180" y="150" width="120" height="165" fill="url(#wall)" />
      <path d="M165 154 L240 112 L315 154z" fill="#58032d" />
      <circle cx="240" cy="140" r="11" fill="#fdf9f2" stroke="#f9cc0d" strokeWidth="3" />
      <path d="M240 134v6l4 3" stroke="#58032d" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="196" y="168" width="88" height="18" rx="3" fill="#991757" />
      <text x="240" y="181" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff4cc" fontFamily="Georgia, serif">
        CB MOTHER CONVENT
      </text>
      <rect x="196" y="200" width="22" height="28" rx="3" fill="#2b3f7a" opacity="0.85" />
      <rect x="262" y="200" width="22" height="28" rx="3" fill="#2b3f7a" opacity="0.85" />
      <path d="M220 315 V262 a20 20 0 0 1 40 0 V315z" fill="#991757" />
      <line x1="240" y1="250" x2="240" y2="315" stroke="#58032d" strokeWidth="2" />

      {/* Path */}
      <path d="M220 315 L200 420 H280 L260 315z" fill="#e9d6b4" />

      {/* Trees */}
      <rect x="32" y="268" width="8" height="40" fill="#6b4b2a" />
      <circle cx="36" cy="258" r="26" fill="#2f6f5e" />
      <circle cx="22" cy="270" r="16" fill="#3f8a72" />
      <rect x="442" y="262" width="8" height="46" fill="#6b4b2a" />
      <circle cx="446" cy="252" r="28" fill="#2f6f5e" />
      <circle cx="462" cy="266" r="16" fill="#3f8a72" />

      {/* Bunting */}
      <path d="M70 190 Q130 205 180 190" stroke="#d9a800" strokeWidth="1.5" fill="none" />
      {[88, 108, 128, 148, 166].map((x, i) => (
        <path key={x} d={`M${x} ${193 + (i % 2)} l6 10 l6 -10z`} fill={i % 2 ? "#f9cc0d" : "#991757"} />
      ))}
    </svg>
  );
}
