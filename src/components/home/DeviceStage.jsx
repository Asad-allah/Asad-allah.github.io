const B = import.meta.env.BASE_URL;

const STAGES = {
  "sheikh": {
    bg: "radial-gradient(120% 90% at 20% 10%, #1d6b43 0%, #0f4a2c 45%, #0a3320 100%)",
    accent: "#FFD83D",
    laptop: ["l-banner.jpg", "l-products.jpg"],
    phone: ["p-splash.jpg", "p-home.jpg", "p-product.jpg", "p-cart.jpg", "p-track.jpg", "p-streak.jpg"],
    dir: "images/sheikh/",
    tag: "SAMPLE DATA",
    caption: "E-COMMERCE + POS",
  },
};

export const hasStage = (id) => Boolean(STAGES[id]);

const CSS = `
.ds{container-type:size;position:relative;width:100%;height:100%;overflow:hidden}
.ds-dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.14) 1px,transparent 1.2px);background-size:3.6cqw 3.6cqw}
.ds-slide{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0}
.ds-slide:first-child{opacity:1}
@keyframes ds4{0%{opacity:0;transform:translateY(2%)}3%{opacity:1;transform:none}15%{opacity:1}18%{opacity:0}100%{opacity:0}}
@keyframes ds2{0%{opacity:0}6%{opacity:1}46%{opacity:1}52%{opacity:0}100%{opacity:0}}
.ds-p .ds-slide{animation:ds4 18s infinite both}
.ds-l .ds-slide{animation:ds2 18s infinite both}
@media (prefers-reduced-motion:reduce){.ds-slide{animation:none!important;opacity:0}.ds-slide:first-child{opacity:1}.ds-p .ds-slide:nth-child(2){opacity:0}}
`;

export default function DeviceStage({ id, name }) {
  const s = STAGES[id];
  const src = (f) => `${B}${s.dir}${f}`;
  return (
    <div className="ds" style={{ background: s.bg }} role="img" aria-label={`${name} app screens on a laptop and a phone`}>
      <style>{CSS}</style>
      <div className="ds-dots" />
      <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "1.4cqw", background: s.accent }} />
      <div style={{ position: "absolute", left: "6cqw", top: "6cqw", font: "700 2.1cqw/1 ui-monospace,Menlo,monospace", letterSpacing: ".18em", color: s.accent }}>
        {s.caption}
      </div>
      {/* laptop */}
      <div style={{ position: "absolute", left: "6cqw", top: "17cqw", width: "64cqw", filter: "drop-shadow(0 2.4cqw 3cqw rgba(0,0,0,.35))" }}>
        <div style={{ background: "#0b1210", borderRadius: "1.6cqw 1.6cqw 0 0", padding: "1.4cqw 1.4cqw 1.2cqw", border: "0.25cqw solid #2b3631" }}>
          <div className="ds-l" style={{ position: "relative", aspectRatio: "16/10", background: "#0f4a2c", overflow: "hidden" }}>
            {s.laptop.map((f, i) => (
              <img key={f} src={src(f)} alt="" loading="lazy" decoding="async" className="ds-slide" style={{ animationDelay: `${i * 9}s` }} />
            ))}
          </div>
        </div>
        <div style={{ height: "2.2cqw", background: "linear-gradient(#cfd6d2,#9aa39e)", borderRadius: "0 0 2.4cqw 2.4cqw", margin: "0 -3cqw", position: "relative" }}>
          <div style={{ position: "absolute", left: "50%", top: 0, width: "12cqw", height: "0.9cqw", transform: "translateX(-50%)", background: "#7d8782", borderRadius: "0 0 1cqw 1cqw" }} />
        </div>
      </div>
      {/* phone */}
      <div style={{ position: "absolute", right: "6cqw", bottom: "6cqw", width: "29cqw", filter: "drop-shadow(0 2cqw 3cqw rgba(0,0,0,.45))" }}>
        <div style={{ background: "#0b1210", borderRadius: "4.6cqw", padding: "1cqw", border: "0.3cqw solid #3a4741" }}>
          <div className="ds-p" style={{ position: "relative", aspectRatio: "1/2", borderRadius: "3.7cqw", overflow: "hidden", background: "#0f4a2c" }}>
            {s.phone.map((f, i) => (
              <img key={f} src={src(f)} alt="" loading="lazy" decoding="async" className="ds-slide" style={{ animationDelay: `${i * 3}s` }} />
            ))}
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: "6cqw", bottom: "16cqw", color: "#fff", font: "800 6.2cqw/1.05 'Outfit',system-ui,sans-serif", letterSpacing: "-.02em" }}>
        One system.
        <div style={{ height: "1cqw", width: "60%", background: s.accent, marginTop: "1.6cqw" }} />
      </div>
      <div style={{ position: "absolute", left: "6cqw", bottom: "6cqw", background: s.accent, color: "#0a1a12", padding: ".9cqw 1.8cqw", font: "800 1.7cqw/1 ui-monospace,Menlo,monospace", letterSpacing: ".12em" }}>
        {s.tag}
      </div>
    </div>
  );
}
