import { useRef } from "react";
import { motion as Motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import DeviceStage, { hasStage } from "./DeviceStage";
import { useLang } from "@/i18n/LanguageContext";
import { shell, workHome } from "@/data/innerContent";
import { caseFilesEn } from "@/data/caseFilesEn";
import { caseFilesAr } from "@/data/caseFilesAr";

/**
 * Pinned scroll sequence for the four products — the same fixed-section,
 * scroll-driven card mechanism the previous site had (sticky viewport,
 * spring-smoothed progress, 3D card layers, floating background shapes).
 * Desktop only; phones keep the compact grid.
 * Palette rule: ink / warm paper / yellow only.
 */

const SCROLL_PER_PROJECT = 1.4;

const SHAPES = [
  ["torus-knot", "sphere-grid", "helix"],
  ["pyramid-cluster", "cube-outline", "ring"],
  ["dodecahedron", "cylinder-slice", "wave"],
  ["sphere-grid", "torus-knot", "ring"],
];
const SHAPE_COLORS = ["#FDE047", "#111827", "#FDE047", "#111827"];

const RevealWord = ({ word, i, step, range, progress }) => {
  const start = range[0] + i * step;
  const end = start + step * 2;
  const opacity = useTransform(progress, [start, end], [0.4, 1]);
  return (
    <Motion.span style={{ opacity }} className="relative inline">
      {word.replace(/_/g, " ")}
    </Motion.span>
  );
};

const ScrollRevealText = ({ text, progress, range = [0, 1] }) => {
  const words = text.split(" ");
  const step = (range[1] - range[0]) / words.length;
  return (
    <p className="text-gray-900 leading-[1.4] md:leading-[1.6] mb-4 md:mb-0 text-sm md:text-lg flex flex-wrap gap-x-1.5 md:gap-x-1.5 font-medium">
      {words.map((word, i) => (
        <RevealWord key={i} word={word} i={i} step={step} range={range} progress={progress} />
      ))}
    </p>
  );
};

const AbstractShape = ({ type, color, className }) => {
  const stroke = color;
  if (type === "torus-knot" || type === "dodecahedron") return (
    <svg viewBox="0 0 200 200" className={className}>
      <path d="M100,20 Q130,20 150,50 T180,100 T150,150 T100,180 T50,150 T20,100 T50,50 T100,20" fill="none" stroke={stroke} strokeWidth="0.8" strokeOpacity="0.8" />
      <path d="M100,30 Q120,30 140,55 T160,100 T140,145 T100,170 T60,145 T40,100 T60,55 T100,30" fill="none" stroke={stroke} strokeWidth="1.5" />
    </svg>
  );
  if (type === "sphere-grid" || type === "cylinder-slice") return (
    <svg viewBox="0 0 200 200" className={className}>
      <circle cx="100" cy="100" r="60" fill="none" stroke={stroke} strokeWidth="0.8" strokeDasharray="4 4" />
      <ellipse cx="100" cy="100" rx="60" ry="25" fill="none" stroke={stroke} strokeWidth="1" transform="rotate(45 100 100)" />
      <ellipse cx="100" cy="100" rx="60" ry="25" fill="none" stroke={stroke} strokeWidth="1" transform="rotate(-45 100 100)" />
    </svg>
  );
  return (
    <svg viewBox="0 0 100 100" className={className}>
      <rect x="25" y="25" width="50" height="50" rx="12" stroke={stroke} strokeWidth="1.5" fill="none" transform="rotate(15 50 50)" />
      <rect x="25" y="25" width="50" height="50" rx="12" stroke={stroke} strokeWidth="1" fill="none" transform="rotate(-15 50 50)" opacity="0.6" />
    </svg>
  );
};

const FloatingObject = ({ type, color, baseX, baseY, animateX, animateY, duration, distance }) => {
  const yShift = useTransform(distance, [-1, 1], [150, -150]);
  return (
    <Motion.div className="absolute w-40 h-40 md:w-64 md:h-64 opacity-80" style={{ left: baseX, top: baseY, y: yShift }}>
      <Motion.div
        animate={{ x: animateX, y: animateY }}
        transition={{ repeat: Infinity, repeatType: "mirror", duration, ease: "easeInOut" }}
        className="w-full h-full"
      >
        <AbstractShape type={type} color={color} className="w-full h-full drop-shadow-xl" />
      </Motion.div>
    </Motion.div>
  );
};

const ProjectBackgroundSet = ({ work, index, totalProgress }) => {
  const distance = useTransform(totalProgress, (v) => v - index);
  const opacity = useTransform(distance, [-2, -1, 0, 1, 2], [0, 0.15, 0.9, 0.15, 0]);
  const scale = useTransform(distance, [-1, 0, 1], [0.75, 1, 0.75]);
  const blur = useTransform(distance, [-1, 0, 1], ["6px", "0px", "6px"]);
  const grayscale = useTransform(distance, [-0.8, 0, 0.8], ["100%", "0%", "100%"]);
  return (
    <Motion.div
      className="hidden md:block absolute inset-0 will-change-transform"
      style={{ opacity, scale, filter: useTransform([blur, grayscale], ([b, g]) => `blur(${b}) grayscale(${g})`) }}
    >
      <FloatingObject type={work.shapes[0]} color={work.color} baseX="80%" baseY="15%" animateX={[-30, 30]} animateY={[-15, 15]} duration={8} distance={distance} />
      <FloatingObject type={work.shapes[1]} color={work.color} baseX="10%" baseY="65%" animateX={[20, -20]} animateY={[30, -30]} duration={10} distance={distance} />
      <FloatingObject type={work.shapes[2]} color={work.color} baseX="15%" baseY="20%" animateX={[-20, 20]} animateY={[-20, 20]} duration={9} distance={distance} />
    </Motion.div>
  );
};

const FloatingScene = ({ works, totalProgress }) => (
  <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
    {works.map((work, i) => (
      <ProjectBackgroundSet key={work.id} work={work} index={i} totalProgress={totalProgress} />
    ))}
    <div className="absolute inset-0 opacity-[0.06] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHZpZXdCb3g9IjAgMCA3MDAgNzAwIiB3aWR0aD0iNzAwIiBoZWlnaHQ9IjcAwIiBvcGFjaXR5PSIxIj48ZGVmcz48ZmlsdGVyIGlkPSJmIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC42NSIgbnVtT2N0YXZlcz0iMyIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjwvZGVmcz48cmVjdCB3aWR0aD0iNzAwIiBoZWlnaHQ9IjcAwIiBmaWxsPSIjMDAwMDAwIi8+PHJlY3Qgd2lkdGg9IjcAwCIgaGVpZ2h0PSI3MDAiIGZpbGw9IiNmZmZmZmYiIGZpbHRlcj0idXJsKCNmKSIgb3BhY2l0eT0iMC4yNSIvPjwvc3ZnPg==')] mix-blend-multiply" />
  </div>
);

const ProjectCardLayer = ({ work, index, totalProgress, isLast, onOpenCase, readCta }) => {
  const layerProgress = useTransform(totalProgress, (v) => v - index);
  const display = useTransform(layerProgress, (v) => (v > -2 && v < 2 ? "flex" : "none"));
  const opacity = useTransform(layerProgress, isLast ? [-0.4, -0.1, 1] : [-0.4, -0.1, 0.5, 0.7], isLast ? [0, 1, 1] : [0, 1, 1, 0]);
  const scale = useTransform(layerProgress, isLast ? [-0.4, 0, 1] : [-0.4, 0, 0.7], isLast ? [0.92, 1, 1] : [0.92, 1, 0.92]);
  const y = useTransform(layerProgress, isLast ? [-0.4, 0, 1] : [-0.4, 0, 0.7], isLast ? [100, 0, 0] : [100, 0, -100]);
  const contentY = useTransform(layerProgress, [-0.25, -0.05], [30, 0]);
  const contentOpacity = useTransform(layerProgress, [-0.25, -0.05], [0, 1]);
  // Only the card that is actually showing may take clicks. Neighbouring layers are faded out
  // but still stacked on the same spot, and used to swallow the button click.
  const pointerEvents = useTransform(layerProgress, (v) => (v > -0.25 && (isLast || v < 0.55) ? "auto" : "none"));

  return (
    <Motion.div
      style={{ opacity, scale, y, display, pointerEvents, zIndex: 10 }}
      className="absolute inset-0 flex items-center justify-center will-change-transform"
    >
      <div className="w-full max-w-[92vw] h-[65vh] md:max-w-[52rem] lg:max-w-[58rem] 2xl:max-w-[70rem] md:h-[calc(100svh-150px)] md:max-h-[540px] md:min-h-[400px] bg-white/95 backdrop-blur-2xl shadow-2xl overflow-hidden relative flex flex-col md:flex-row border border-white/50 ring-1 ring-black/5 backface-hidden transform-gpu">
        <div className="w-full md:w-auto md:aspect-square shrink-0 h-[38%] md:h-full relative overflow-hidden bg-gray-900 p-0">
          <div className="w-full h-full overflow-hidden relative">
            {hasStage(work.id) ? (
              <DeviceStage id={work.id} name={work.name} />
            ) : (
              <img
                src={work.image}
                alt={work.name}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out will-change-transform"
              />
            )}
            <div className="absolute inset-0 border border-black/5 pointer-events-none" />
          </div>
        </div>
        <div className="w-full md:w-auto md:min-w-0 md:flex-1 h-[62%] md:h-full p-6 md:p-8 lg:p-10 flex flex-col justify-center relative text-left rtl:text-right">
          <div className="absolute top-4 right-6 text-[6rem] md:text-[7rem] font-bold text-gray-100/50 -z-10 select-none leading-none">
            {work.no}
          </div>
          <Motion.div style={{ y: contentY, opacity: contentOpacity }}>
            <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-3">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-yellow-300" />
              <span className="font-mono text-[10px] md:text-sm font-bold uppercase tracking-wider text-gray-600">
                {work.cat}
              </span>
            </div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4 tracking-tight leading-[1.05]">
              <span className="block">{work.name}</span>
            </h3>
            <div className="mb-6 md:mb-5 max-w-lg lg:max-w-2xl">
              <ScrollRevealText text={work.desc} progress={layerProgress} range={[-0.1, 0.3]} />
            </div>
            <div className="flex flex-wrap gap-2 mb-6 md:mb-5">
              {work.tags.slice(0, 4).map((tag) => (
                <span key={tag} className="px-2 py-1 md:px-3 md:py-1 bg-gray-100 text-gray-600 text-[10px] md:text-sm font-semibold uppercase tracking-wide">
                  {tag}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onOpenCase(work.id)}
              className="inline-flex items-center gap-3 md:gap-4 group cursor-pointer"
            >
              <div className="w-10 h-10 md:w-11 md:h-11 bg-gray-900 text-white flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FBBF24] group-hover:text-black shadow-xl">
                <ArrowUpRight className="w-4 h-4 md:w-6 md:h-6 rtl:-scale-x-100" />
              </div>
              <span className="font-bold text-xs md:text-base uppercase tracking-widest text-gray-900 border-b border-transparent group-hover:border-black transition-colors">
                {readCta}
              </span>
            </button>
          </Motion.div>
        </div>
      </div>
    </Motion.div>
  );
};

const ProgressDot = ({ index, totalProgress }) => {
  const isActive = useTransform(totalProgress, (v) => Math.abs(v - index) < 0.5);
  const width = useTransform(isActive, (active) => (active ? 24 : 6));
  const color = useTransform(isActive, (active) => (active ? "#111827" : "#E5E7EB"));
  return <Motion.div className="h-1.5 rounded-full transition-all duration-300" style={{ width, backgroundColor: color }} />;
};

const WorksPinned = ({ productIds, onOpenCase }) => {
  const { lang } = useLang();
  const C = workHome[lang] || workHome.en;
  const S = shell[lang] || shell.en;
  const cases = lang === "ar" ? caseFilesAr : caseFilesEn;

  const works = productIds.map((id, i) => {
    const c = cases.find((x) => x.id === id);
    return {
      id: c.id,
      no: c.no,
      name: ({ clinics: "Clinic management SaaS" }[c.id]) || c.title.split("—")[0].trim(),
      cat: `${S.caseFile} ${c.no} · ${c.status}`,
      desc: c.summary,
      tags: c.tags || [],
      image: `${import.meta.env.BASE_URL}${c.image}`,
      shapes: SHAPES[i % SHAPES.length],
      color: SHAPE_COLORS[i % SHAPE_COLORS.length],
    };
  });

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 150, damping: 30, mass: 0.5, restDelta: 0.001 });
  const totalProgress = useTransform(smoothProgress, [0, 1], [0, works.length]);

  return (
    <section
      ref={containerRef}
      className="relative hidden md:block"
      style={{ height: `${works.length * SCROLL_PER_PROJECT * 100}vh` }}
      aria-label={C.productsTitle}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center will-change-transform">
        <FloatingScene works={works} totalProgress={totalProgress} />
        <div className="absolute top-0 left-0 right-0 z-50 px-6 md:px-12 pt-8 pb-4">
          <div className="container max-w-7xl mx-auto">
            <div className="flex justify-between items-start">
              <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em]">
                {C.productsTitle}
              </span>
              <div className="flex gap-2">
                {works.map((_, i) => (
                  <ProgressDot key={i} index={i} totalProgress={totalProgress} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="relative w-full h-[85vh] flex items-center justify-center p-4 md:p-0 z-10">
          {works.map((work, index) => (
            <ProjectCardLayer
              key={work.id}
              work={work}
              index={index}
              totalProgress={totalProgress}
              isLast={index === works.length - 1}
              onOpenCase={onOpenCase}
              readCta={S.readCta}
            />
          ))}
        </div>
        <Motion.div
          style={{ opacity: useTransform(totalProgress, [0, 0.5], [1, 0]) }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center pointer-events-none z-40 opacity-40 mix-blend-darken"
        >
          <div className="w-px h-10 bg-gray-400 mx-auto mb-2 animate-bounce" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500">Scroll</span>
        </Motion.div>
      </div>
    </section>
  );
};

export default WorksPinned;
