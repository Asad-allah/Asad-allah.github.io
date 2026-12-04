// Four ink line icons with one yellow accent each, one per situation. Same stroke, same size.
const Y = "#FDE047";
const common = { width: "100%", height: "100%", viewBox: "0 0 56 56", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

const icons = [
  // POS goes down: register screen cut by a bolt
  <svg key="pos" {...common}>
    <rect x="9" y="8" width="38" height="24" fill="#fff" />
    <path d="M17 42h22M20 32v10M36 32v10M14 48h28" />
    <path d="M31 11l-8 11h7l-5 10 11-14h-7z" fill={Y} />
  </svg>,
  // Old system, no docs: page with a missing/dashed body and a question mark
  <svg key="old" {...common}>
    <path d="M14 7h20l9 9v33H14z" fill="#fff" />
    <path d="M34 7v9h9" />
    <path d="M20 24h10M20 31h6" strokeDasharray="2 4" />
    <circle cx="35" cy="39" r="8" fill={Y} />
    <path d="M32.5 37a2.6 2.6 0 115 .8c0 1.6-2.5 1.8-2.5 3.4M35 44.2v.1" />
  </svg>,
  // Nothing fits: blocks with a gap that no ready piece fills
  <svg key="fit" {...common}>
    <rect x="8" y="8" width="18" height="18" fill="#fff" />
    <rect x="30" y="8" width="18" height="18" fill="#fff" />
    <rect x="8" y="30" width="18" height="18" fill="#fff" />
    <rect x="30" y="30" width="18" height="18" fill={Y} strokeDasharray="3 4" />
    <path d="M39 35v8M35 39h8" />
  </svg>,
  // Grow online: bars rising with an arrow, globe-like arc
  <svg key="grow" {...common}>
    <path d="M8 48h40" />
    <rect x="11" y="34" width="9" height="14" fill="#fff" />
    <rect x="24" y="26" width="9" height="22" fill="#fff" />
    <rect x="37" y="16" width="9" height="32" fill={Y} />
    <path d="M12 24l10-8 8 4 14-12M37 8h7v7" />
  </svg>,
];

const SituationIcon = ({ i, className = "" }) => (
  <span className={`inline-flex items-center justify-center shrink-0 text-gray-900 w-14 h-14 md:w-24 md:h-24 ${className}`}>{icons[i] || null}</span>
);

export default SituationIcon;
