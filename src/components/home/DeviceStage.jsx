const B = import.meta.env.BASE_URL;

const STAGES = {
  "sheikh": {
    bg: "radial-gradient(120% 90% at 20% 10%, #1d6b43 0%, #0f4a2c 45%, #0a3320 100%)",
    accent: "#FFD83D",
    laptop: ["l-home.jpg", "l-cart.jpg"],
    phone: ["p-splash.jpg", "p-home.jpg", "p-product.jpg", "p-cart.jpg", "p-track.jpg", "p-streak.jpg"],
    dir: "images/sheikh/",
    tag: "SAMPLE DATA",
    caption: "E-COMMERCE + POS",
    head: "One system.",
  },
  "backup-pos": {
    bg: "radial-gradient(120% 90% at 20% 10%, #2a2a2e 0%, #17171a 50%, #0c0c0e 100%)",
    accent: "#F5B800",
    screen: "#121212",
    laptop: [],
    phone: ["p-prices.jpg", "p-orders.jpg"],
    dir: "images/pos/",
    tag: "REAL APP SCREENS",
    caption: "OFFLINE POS",
    head: "Selling never stops.",
    dark: true,
  },
  "vocabmaster": {
    bg: "radial-gradient(120% 90% at 20% 10%, #5b2bb8 0%, #2d1470 48%, #0b0620 100%)",
    accent: "#FFD83D",
    screen: "#0a0a0c",
    laptop: [],
    phone: ["p-exams.jpg", "p-learn.jpg", "p-card.jpg", "p-arcade.jpg"],
    dir: "images/vocab/",
    tag: "APP SCREENS",
    caption: "AI LANGUAGE APP",
    head: "Learn by doing.",
    dark: true,
  },
  "clinics": {
    bg: "radial-gradient(120% 90% at 20% 10%, #2f8f8a 0%, #1c6d6a 45%, #11504f 100%)",
    accent: "#F6E7C8",
    screen: "#f4efe6",
    ink: "#0b2a2a",
    laptop: ["l-dashboard.jpg", "l-booking.jpg"],
    phone: ["p-home.jpg", "p-timeline.jpg", "p-book.jpg", "p-bookings.jpg"],
    dir: "images/clinic/",
    tag: "SAMPLE DATA",
    caption: "CLINIC SAAS",
    head: "Clinic + patient.",
  },
};

export const hasStage = (id) => Boolean(STAGES[id]);

const kf = (n, fade) => `@keyframes dk${n}{0%{opacity:0;transform:translateY(2%)}${fade}%{opacity:1;transform:none}${100 / n - fade}%{opacity:1}${100 / n}%{opacity:0}100%{opacity:0}}`;
const CSS = `
.ds{container-type:size;position:relative;width:100%;height:100%;overflow:hidden}
.ds-dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.14) 1px,transparent 1.2px);background-size:3.6cqw 3.6cqw}
.ds-slide{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0}
.ds-slide:first-child{opacity:1}
@media (prefers-reduced-motion:reduce){.ds-slide{animation:none!important;opacity:0}.ds-slide:first-child{opacity:1}.ds-p .ds-slide:nth-child(2){opacity:0}}
`;

export default function DeviceStage({ id, name }) {
  const s = STAGES[id];
  const hasLaptop = s.laptop.length > 0;
  const np = s.phone.length, nl = s.laptop.length;
  const css = CSS + kf(np, 100 / np / 8) + (hasLaptop ? kf(nl, 100 / nl / 8) : "");
  const src = (f) => `${B}${s.dir}${f}`;
  return (
    <div className="ds" dir="ltr" style={{ background: s.bg }} role="img" aria-label={`${name} app screens`}>
      <style>{css}</style>
      <div className="ds-dots" />
      <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "1.4cqw", background: s.accent }} />
      <div style={{ position: "absolute", left: "6cqw", top: "6cqw", font: "700 2.1cqw/1 ui-monospace,Menlo,monospace", letterSpacing: ".18em", color: s.accent }}>
        {s.caption}
      </div>
      {hasLaptop && <div style={{ position: "absolute", left: "6cqw", top: "16cqw", width: "68cqw", filter: "drop-shadow(0 2.4cqw 3cqw rgba(0,0,0,.35))" }}>
        <div style={{ background: "#0b1210", borderRadius: "1.6cqw 1.6cqw 0 0", padding: "1.4cqw 1.4cqw 1.2cqw", border: "0.25cqw solid #2b3631" }}>
          <div className="ds-l" style={{ position: "relative", aspectRatio: "16/9", background: s.screen || "#0f4a2c", overflow: "hidden" }}>
            {s.laptop.map((f, i) => (
              <img key={f} src={src(f)} alt="" loading="lazy" decoding="async" className="ds-slide" style={{ animationName: `dk${nl}`, animationDuration: `${nl * 9}s`, animationDelay: `${i * 9}s`, animationIterationCount: "infinite", animationFillMode: "both" }} />
            ))}
          </div>
        </div>
        <div style={{ height: "2.2cqw", background: "linear-gradient(#cfd6d2,#9aa39e)", borderRadius: "0 0 2.4cqw 2.4cqw", margin: "0 -3cqw", position: "relative" }}>
          <div style={{ position: "absolute", left: "50%", top: 0, width: "12cqw", height: "0.9cqw", transform: "translateX(-50%)", background: "#7d8782", borderRadius: "0 0 1cqw 1cqw" }} />
        </div>
      </div>}
      {/* phone */}
      <div style={{ position: "absolute", right: hasLaptop ? "6cqw" : "9cqw", bottom: hasLaptop ? "6cqw" : "5cqw", width: hasLaptop ? "29cqw" : "37cqw", filter: "drop-shadow(0 2cqw 3cqw rgba(0,0,0,.45))" }}>
        <div style={{ background: "#0b1210", borderRadius: "4.6cqw", padding: "1cqw", border: "0.3cqw solid #3a4741" }}>
          <div className="ds-p" style={{ position: "relative", aspectRatio: "1/2", borderRadius: "3.7cqw", overflow: "hidden", background: s.screen || "#0f4a2c" }}>
            {s.phone.map((f, i) => (
              <img key={f} src={src(f)} alt="" loading="lazy" decoding="async" className="ds-slide" style={{ animationName: `dk${np}`, animationDuration: `${np * (hasLaptop ? 3 : 4)}s`, animationDelay: `${i * (hasLaptop ? 3 : 4)}s`, animationIterationCount: "infinite", animationFillMode: "both" }} />
            ))}
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: "6cqw", bottom: hasLaptop ? "16cqw" : "20cqw", color: "#fff", font: `800 ${hasLaptop ? 6.2 : 7}cqw/1.05 'Outfit',system-ui,sans-serif`, letterSpacing: "-.02em", maxWidth: hasLaptop ? "none" : "46cqw" }}>
        {s.head}
        <div style={{ height: "1cqw", width: "60%", background: s.accent, marginTop: "1.6cqw" }} />
      </div>
      <div style={{ position: "absolute", left: "6cqw", bottom: "6cqw", background: s.accent, color: s.ink || "#0a1a12", padding: ".9cqw 1.8cqw", font: "800 1.7cqw/1 ui-monospace,Menlo,monospace", letterSpacing: ".12em" }}>
        {s.tag}
      </div>
    </div>
  );
}
