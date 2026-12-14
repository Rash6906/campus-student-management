// A hand-drawn style illustration of a campus hall, used on the dashboard.
// Colours come from CSS classes (see components.css) so it also looks right in dark mode.
export default function CampusIllustration() {
  return (
    <svg className="illustration" viewBox="0 0 560 380" role="img" aria-label="Illustration of a campus hall with trees and two students walking">
      <defs>
        <linearGradient id="ill-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4F98F8" />
          <stop offset="1" stopColor="#2F73E0" />
        </linearGradient>
      </defs>

      <circle className="ill-sky" cx="290" cy="196" r="168" />
      <ellipse className="ill-ground" cx="280" cy="352" rx="262" ry="20" />

      {/* left wing */}
      <polygon className="ill-top" points="48,225 88,203 202,203 162,225" />
      <rect className="ill-wall" x="48" y="225" width="114" height="100" />
      <rect className="ill-window" x="62" y="248" width="20" height="32" rx="4" />
      <rect className="ill-window" x="94" y="248" width="20" height="32" rx="4" />
      <rect className="ill-window" x="126" y="248" width="20" height="32" rx="4" />

      {/* right wing */}
      <polygon className="ill-top" points="430,225 466,205 556,205 520,225" />
      <polygon className="ill-side" points="520,225 556,205 556,303 520,325" />
      <rect className="ill-wall" x="430" y="225" width="90" height="100" />
      <rect className="ill-window" x="444" y="248" width="20" height="32" rx="4" />
      <rect className="ill-window" x="476" y="248" width="20" height="32" rx="4" />

      {/* main hall */}
      <polygon className="ill-side" points="390,162 430,140 430,303 390,325" />
      <polygon points="280,92 400,150 440,128 320,70" fill="#2A63C7" />
      <polygon points="160,150 280,92 400,150" fill="url(#ill-roof)" />
      <rect className="ill-trim" x="160" y="150" width="240" height="12" rx="2" />
      <rect className="ill-wall" x="170" y="162" width="220" height="163" />
      <circle className="ill-trim" cx="280" cy="124" r="14" />
      <path d="M280 115v9l6 4" stroke="#172544" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {[195, 233, 327, 365].map((x) => (
        <g key={x}>
          <rect className="ill-column" x={x - 7} y="170" width="14" height="146" rx="3" />
          <rect className="ill-column-shade" x={x + 3} y="170" width="4" height="146" rx="2" />
        </g>
      ))}
      <path d="M262 325V270a18 18 0 0 1 36 0v55Z" fill="#172544" />
      <circle cx="291" cy="298" r="2" fill="#8175E8" />

      {/* steps */}
      <rect className="ill-step" x="150" y="325" width="260" height="8" rx="2" />
      <rect className="ill-step-low" x="134" y="333" width="292" height="8" rx="2" />

      {/* trees */}
      <rect x="28" y="296" width="7" height="42" rx="3" fill="#7A6A5A" />
      <circle cx="31" cy="284" r="25" fill="#42A889" />
      <circle cx="17" cy="298" r="15" fill="#58BA9B" />
      <circle cx="47" cy="300" r="14" fill="#35957A" />
      <rect x="526" y="300" width="7" height="38" rx="3" fill="#7A6A5A" />
      <circle cx="529" cy="288" r="22" fill="#42A889" />
      <circle cx="516" cy="302" r="13" fill="#58BA9B" />

      {/* students */}
      <g>
        <rect x="224" y="334" width="5" height="14" rx="2" fill="#172544" />
        <rect x="232" y="334" width="5" height="14" rx="2" fill="#172544" />
        <rect x="230" y="318" width="9" height="20" rx="4" fill="#3987F5" />
        <rect x="222" y="313" width="18" height="26" rx="7" fill="#8175E8" />
        <circle cx="231" cy="304" r="8" fill="#F1C4A0" />
        <path d="M223 303a8 8 0 0 1 16 0c-3-3-12-3-16 0Z" fill="#172544" />
      </g>
      <g>
        <rect x="334" y="334" width="5" height="14" rx="2" fill="#172544" />
        <rect x="342" y="334" width="5" height="14" rx="2" fill="#172544" />
        <rect x="332" y="313" width="18" height="26" rx="7" fill="#42A889" />
        <circle cx="341" cy="304" r="8" fill="#D9A47C" />
        <path d="M333 303a8 8 0 0 1 16 0c-3-3-12-3-16 0Z" fill="#172544" />
        <rect x="346" y="318" width="9" height="16" rx="3" fill="#E9E9FF" />
      </g>

      {/* floating graduation cap and calendar card */}
      <g className="ill-float">
        <polygon points="92,92 126,108 92,124 58,108" fill="#8175E8" />
        <path d="M74 117v12c0 5 8 9 18 9s18-4 18-9v-12l-18 8Z" fill="#6A5FD6" />
        <path d="M122 111v18" stroke="#8175E8" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="122" cy="132" r="3.2" fill="#42A889" />
      </g>
      <g className="ill-float ill-float-late">
        <rect className="ill-card" x="446" y="52" width="70" height="76" rx="12" />
        <path d="M446 64a12 12 0 0 1 12-12h46a12 12 0 0 1 12 12v10h-70Z" fill="#3987F5" />
        <path d="m468 100 9 9 17-19" stroke="#42A889" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </svg>
  )
}
