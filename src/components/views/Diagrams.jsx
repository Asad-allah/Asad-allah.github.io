// Custom vector visuals in the site's editorial style (ink / warm paper / yellow).
// Every diagram is drawn from the case's real, published content — no generic art.

const ink = "#111827";
const grey = "#9ca3af";
const yellow = "#FDE047";

const Arrow = ({ x1, y1, x2, y2, flip }) => (
  <g>
    <path d={`M${x1} ${y1} H ${x2}`} stroke={ink} strokeWidth="1.6" />
    <path d={flip ? `M${x1 + 8} ${y1 - 5} L ${x1} ${y1} L ${x1 + 8} ${y1 + 5}` : `M${x2 - 8} ${y2 - 5} L ${x2} ${y2} L ${x2 - 8} ${y2 + 5}`} fill="none" stroke={ink} strokeWidth="1.6" />
  </g>
);

// Decree 66: old system -> reverse engineering -> new system
export const MigrationDiagram = ({ labels }) => (
  <svg viewBox="0 0 640 170" className="w-full h-auto" role="img" aria-label={labels.join(" - ")}>
    <text x="70" y="34" textAnchor="middle" fontSize="11" fill={grey} fontFamily="monospace">01</text>
    <rect x="10" y="52" width="150" height="70" fill="none" stroke={grey} strokeWidth="1.2" strokeDasharray="5 4" />
    <text x="85" y="80" textAnchor="middle" fontSize="12" fill="#6b7280" fontFamily="monospace">{labels[0]}</text>
    <text x="85" y="100" textAnchor="middle" fontSize="10" fill={grey} fontFamily="monospace">{labels[1]}</text>
    <Arrow x1={168} y1={87} x2={228} y2={87} />
    <text x="290" y="34" textAnchor="middle" fontSize="11" fill={grey} fontFamily="monospace">02</text>
    <circle cx="290" cy="87" r="36" fill={yellow} opacity="0.3" />
    <circle cx="290" cy="87" r="36" fill="none" stroke={ink} strokeWidth="1.6" />
    <text x="290" y="83" textAnchor="middle" fontSize="11" fill={ink} fontFamily="monospace">{labels[2]}</text>
    <text x="290" y="99" textAnchor="middle" fontSize="11" fill={ink} fontFamily="monospace">{labels[3]}</text>
    <Arrow x1={334} y1={87} x2={394} y2={87} />
    <text x="500" y="34" textAnchor="middle" fontSize="11" fill={grey} fontFamily="monospace">03</text>
    <rect x="402" y="52" width="190" height="70" fill="none" stroke={ink} strokeWidth="2" />
    <rect x="402" y="52" width="190" height="12" fill={yellow} />
    <text x="497" y="88" textAnchor="middle" fontSize="12" fill={ink} fontFamily="monospace">{labels[4]}</text>
    <text x="497" y="106" textAnchor="middle" fontSize="10" fill={ink} fontFamily="monospace">{labels[5]}</text>
  </svg>
);

// WAFA kiosk: 12-step journey compressed to 4 stages x 3 steps
export const KioskDiagram = ({ labels }) => (
  <svg viewBox="0 0 640 130" className="w-full h-auto" role="img" aria-label={labels[4]}>
    {[0, 1, 2, 3].map((s) => (
      <g key={s}>
        <rect x={10 + s * 160} y="30" width="130" height="64" fill={s === 3 ? yellow : "none"} fillOpacity={s === 3 ? 0.85 : 1} stroke={ink} strokeWidth={s === 3 ? 2 : 1.2} />
        <text x={75 + s * 160} y="56" textAnchor="middle" fontSize="12" fill={ink} fontFamily="monospace" fontWeight={s === 3 ? "bold" : "normal"}>{labels[s]}</text>
        <text x={75 + s * 160} y="76" textAnchor="middle" fontSize="10" fill={s === 3 ? ink : grey} fontFamily="monospace">{`${s * 3 + 1}-${s * 3 + 3}`}</text>
        {s < 3 && <Arrow x1={142 + s * 160} y1={62} x2={166 + s * 160} y2={62} />}
      </g>
    ))}
    <text x="10" y="118" fontSize="10" fill={grey} fontFamily="monospace" letterSpacing="3">{labels[4]}</text>
  </svg>
);

// Backup POS: outage -> phone records -> sync back
export const SyncDiagram = ({ labels }) => (
  <svg viewBox="0 0 640 170" className="w-full h-auto" role="img" aria-label={labels.join(" - ")}>
    <rect x="10" y="24" width="150" height="60" fill="none" stroke={grey} strokeWidth="1.2" strokeDasharray="5 4" />
    <text x="85" y="50" textAnchor="middle" fontSize="12" fill="#6b7280" fontFamily="monospace">{labels[0]}</text>
    <text x="85" y="70" textAnchor="middle" fontSize="10" fill={grey} fontFamily="monospace">{labels[1]}</text>
    <Arrow x1={168} y1={54} x2={228} y2={54} />
    <rect x="236" y="14" width="110" height="80" fill="none" stroke={ink} strokeWidth="2" />
    <rect x="248" y="26" width="86" height="8" fill={yellow} />
    <rect x="248" y="42" width="86" height="6" fill={ink} opacity="0.25" />
    <rect x="248" y="56" width="86" height="6" fill={ink} opacity="0.25" />
    <rect x="248" y="70" width="86" height="6" fill={ink} opacity="0.25" />
    <text x="291" y="112" textAnchor="middle" fontSize="11" fill={ink} fontFamily="monospace">{labels[2]}</text>
    <path d="M346 54 H 420 Q 440 54 440 74 V 100" fill="none" stroke={ink} strokeWidth="1.6" />
    <path d="M434 94 L 440 104 L 446 94" fill="none" stroke={ink} strokeWidth="1.6" />
    <rect x="362" y="104" width="268" height="52" fill="none" stroke={ink} strokeWidth="2" />
    <rect x="362" y="104" width="268" height="10" fill={yellow} />
    <text x="496" y="136" textAnchor="middle" fontSize="12" fill={ink} fontFamily="monospace">{labels[3]}</text>
    <path d="M236 60 H 200 Q 180 60 180 80 V 130 H 354" fill="none" stroke={grey} strokeWidth="1.2" strokeDasharray="4 4" />
    <text x="250" y="150" fontSize="10" fill={grey} fontFamily="monospace">{labels[4]}</text>
  </svg>
);

// Bayvero: 26 clicks -> 14 clicks
export const ClicksDiagram = ({ labels }) => (
  <svg viewBox="0 0 640 130" className="w-full h-auto" role="img" aria-label="26 to 14">
    {Array.from({ length: 26 }).map((_, i) => (
      <circle key={i} cx={14 + (i % 13) * 22} cy={30 + Math.floor(i / 13) * 22} r="6" fill="none" stroke={grey} strokeWidth="1.4" />
    ))}
    <text x="14" y="96" fontSize="12" fill="#6b7280" fontFamily="monospace">{labels[0]}</text>
    <Arrow x1={320} y1={40} x2={390} y2={40} />
    {Array.from({ length: 14 }).map((_, i) => (
      <circle key={i} cx={410 + (i % 7) * 30} cy={26 + Math.floor(i / 7) * 30} r="9" fill={yellow} fillOpacity="0.5" stroke={ink} strokeWidth="1.6" />
    ))}
    <text x="410" y="96" fontSize="12" fill={ink} fontFamily="monospace" fontWeight="bold">{labels[1]}</text>
  </svg>
);

// Growth steps: analysis -> build -> launch -> growth (services / conceptual)
export const GrowthDiagram = ({ labels }) => (
  <svg viewBox="0 0 740 190" className="w-full h-auto" role="img" aria-label={labels.join(" - ")}>
    <path d="M30 170 H 715" stroke="#e5e7eb" strokeWidth="1" />
    {labels.map((l, i) => {
      const h = 34 + i * 30;
      const x = 50 + i * 140;
      const last = i === labels.length - 1;
      return (
        <g key={l}>
          <rect x={x} y={170 - h} width="100" height={h} fill={last ? yellow : "none"} fillOpacity={last ? 0.85 : 1} stroke={ink} strokeWidth={last ? 2 : 1.4} />
          <text x={x + 50} y={170 - h + (last ? h / 2 + 4 : 22)} textAnchor="middle" fontSize="12" fill={ink} fontFamily="monospace" fontWeight={last ? "bold" : "normal"}>{l}</text>
        </g>
      );
    })}
    <path d={`M50 ${150 - 0} L ${50 + (labels.length - 1) * 140 + 100} ${170 - (34 + (labels.length - 1) * 30) - 18}`} stroke={ink} strokeWidth="1" strokeDasharray="2 5" />
    <circle cx={50 + (labels.length - 1) * 140 + 100} cy={170 - (34 + (labels.length - 1) * 30) - 18} r="5" fill={ink} />
  </svg>
);

const Diagram = ({ kind, labels }) => {
  if (kind === "migration") return <MigrationDiagram labels={labels} />;
  if (kind === "kiosk") return <KioskDiagram labels={labels} />;
  if (kind === "sync") return <SyncDiagram labels={labels} />;
  if (kind === "clicks") return <ClicksDiagram labels={labels} />;
  if (kind === "growth") return <GrowthDiagram labels={labels} />;
  return null;
};

export default Diagram;
