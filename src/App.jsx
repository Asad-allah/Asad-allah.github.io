import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { AnimatePresence, motion as Motion, useScroll, useTransform } from "framer-motion";

// Enhanced UI Components
import EnhancedCursor from "@/components/ui/EnhancedCursor";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import MagneticDotBackground from "@/components/ui/MagneticDotBackground";
import ParticleField from "@/components/ui/ParticleField";
import ScrollProgress from "@/components/ui/ScrollProgress";
import GrainOverlay from "@/components/ui/GrainOverlay";
import StickyNav from "@/components/ui/StickyNav";
import LanguageToggle from "@/components/ui/LanguageToggle";
import Localized from "@/i18n/Localized";
import DraftBadge from "@/components/ui/DraftBadge";
import logoEntranceSvg from "@/assets/intro/logo-entrance.svg?raw";

// Home sections (simplified)
import Hero from "@/components/Hero";
import EndingPortal from "@/components/EndingPortal";
import Situations from "@/components/home/Situations";
import WorksCompact from "@/components/home/WorksCompact";
import Trust from "@/components/home/Trust";
import Slide from "@/components/ui/Slide";
import Contact from "@/components/Contact";
const FloatingOrb = lazy(() => import("@/components/orb/FloatingOrb"));
import useSmoothScroll from "@/useSmoothScroll";
import BuilderScene from "@/components/home/BuilderScene";
import { builderScenes } from "@/data/builderScenes";

// Inner views (click-through)
import CaseFilesView from "@/components/views/CaseFilesView";
import ServicesView from "@/components/views/ServicesView";
import AboutView from "@/components/views/AboutView";

const viewTransition = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
};

function App() {
  // The orb and chat assistant are desktop only: hidden on phones, tablets and touch screens.
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)");
    const on = () => setIsDesktop(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useSmoothScroll();
  // ?snap skips the intro loader (used for visual verification screenshots); ?intro=0 skips only the loader without the snap CSS overrides
  const [isLoading, setIsLoading] = useState(
    () => !(typeof window !== "undefined" && (new URLSearchParams(window.location.search).has("snap") || new URLSearchParams(window.location.search).get("intro") === "0"))
  );
  // null = home. Otherwise { name: "cases" | "services" | "about", caseId? }
  // ?view=cases|services|about (&case=<id>) opens an inner view directly (deep links + verification screenshots)
  const [view, setView] = useState(() => {
    if (typeof window === "undefined") return null;
    const params = new URLSearchParams(window.location.search);
    const name = params.get("view");
    if (name === "cases" || name === "services" || name === "about") {
      return { name, caseId: params.get("case") };
    }
    return null;
  });
  const savedScroll = useRef(0);

  useEffect(() => {
    // Simulate loading time for dramatic effect
    // The logo entrance runs about 5.6s (about 1s with reduced motion). A tap, click or key skips it.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, reduce ? 900 : 6100);
    const skip = () => setIsLoading(false);
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("snap")) {
      document.documentElement.dataset.snap = "1";
    }
  }, []);

  const openView = (name, caseId = null) => {
    savedScroll.current = window.scrollY;
    setView({ name, caseId });
  };

  const closeView = () => setView(null);

  // Deep link to a section inside an inner view: /?view=about#skills lands on that section once it renders.
  useEffect(() => {
    const hash = (window.location.hash || "").replace("#", "");
    if (!view || !hash) return;
    let tries = 0;
    const t = setInterval(() => {
      const el = document.getElementById(hash);
      if (el) {
        clearInterval(t);
        el.scrollIntoView({ behavior: "auto", block: "start" });
      } else if (++tries > 40) {
        clearInterval(t);
      }
    }, 100);
    return () => clearInterval(t);
  }, [view]);

  // The documents live in the About view (the Blueprint section). Open it and bring that section into view.
  const openDocs = () => {
    openView("about");
    let tries = 0;
    const t = setInterval(() => {
      const el = document.getElementById("analysis");
      if (el) {
        clearInterval(t);
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 700);
      } else if (++tries > 40) clearInterval(t);
    }, 100);
  };

  // The assistant's buttons ask the page to scroll or open a view
  useEffect(() => {
    const h = (e) => {
      const { kind, id } = e.detail || {};
      if (kind === "section") goHomeTo(id);
      else if (kind === "view") openView(id);
      else if (kind === "case") openView("cases", id);
    };
    window.addEventListener("assistant-nav", h);
    return () => window.removeEventListener("assistant-nav", h);
  });

  // Footer links open inner views through a window event
  useEffect(() => {
    const h = (e) => openView(e.detail);
    window.addEventListener("open-view", h);
    return () => window.removeEventListener("open-view", h);
  });

  // Nav anchor clicked: if an inner view is open, close it first, then scroll to the section
  const goHomeTo = (anchorId) => {
    const scroll = () => {
      if (anchorId === "hero") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(anchorId);
        const slide = el?.closest("[data-slide]");
        if (el && slide && slide.parentElement) {
          let top = slide.parentElement.getBoundingClientRect().top + window.scrollY;
          for (let s = slide.previousElementSibling; s; s = s.previousElementSibling) top += s.offsetHeight;
          top += el.getBoundingClientRect().top - slide.getBoundingClientRect().top;
          window.scrollTo({ top, behavior: "smooth" });
        } else {
          el?.scrollIntoView({ behavior: "smooth" });
        }
      }
    };
    if (view) {
      savedScroll.current = 0;
      setView(null);
      requestAnimationFrame(() => requestAnimationFrame(scroll));
    } else {
      scroll();
    }
  };

  useEffect(() => {
    if (view) {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      window.scrollTo({ top: savedScroll.current, behavior: "instant" });
    }
  }, [view]);

  // Esc closes an inner view
  useEffect(() => {
    if (!view) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeView();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view]);

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      <AnimatePresence mode="wait">
        {isLoading && (
          <Motion.div
            key="loader"
            className="fixed inset-0 z-[9999] bg-black flex items-center justify-center cursor-pointer"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              y: "-100%",
              transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
            }}
          >
            <div
              className="intro-logo"
              role="img"
              aria-label="Asadallah"
              dangerouslySetInnerHTML={{ __html: logoEntranceSvg }}
            />
          </Motion.div>
        )}
      </AnimatePresence>

      <div>
        {/* Enhanced Cursor */}
        <EnhancedCursor />

        {/* Scroll Progress Bar */}
        <ScrollProgress />

        {/* Background Effects */}
        <AnimatedBackground />
        {/* One continuous dot grid behind every section and view */}
        <MagneticDotBackground />
        <ParticleField
          particleCount={30}
          color="rgba(0, 0, 0, 0.08)"
          speed={0.3}
        />
        <GrainOverlay />

        {/* Navigation */}
        <Localized section="nav">
          <StickyNav onOpenView={openView} onGoHome={goHomeTo} inView={view !== null} />
        </Localized>
        <LanguageToggle />
        {isDesktop && <Suspense fallback={null}><FloatingOrb /></Suspense>}
        <DraftBadge />

        {/* Main Content */}
        <main className={`min-h-screen bg-transparent ${view === null ? "md:pt-14" : ""} text-gray-900 antialiased selection:bg-yellow-300 selection:text-black relative`}>
          <div className="relative z-10">
            <AnimatePresence mode="wait">
              {view === null && (
                <Motion.div key="home" {...viewTransition}>
                  <div className="relative">
                  <Slide as="div" id="intro" z={1} first>
                  <Localized section="hero">
                    <Hero />
                  </Localized>
                  <section className="px-6 md:px-12 pt-14 md:pt-12 pb-4 md:pb-8">
                    <div className="max-w-5xl md:max-w-6xl lg:max-w-7xl 2xl:max-w-[1500px] mx-auto">
                      <BuilderScene src={builderScenes.problem.src} under={builderScenes.problem.under} line={builderScenes.problem.line} />
                    </div>
                  </section>
                  </Slide>
                  <Localized section="situations">
                    <Situations onOpenDocs={openDocs} />
                  </Localized>
                  <Localized section="work">
                    <WorksCompact
                      onOpenCase={(id) => openView("cases", id)}
                      onOpenAllCases={() => openView("cases")}
                    />
                  </Localized>
                  <Localized section="trust">
                    <Trust />
                  </Localized>
                  </div>
                  {/* The closing transition: the original site's ending, with the call scene as its fading slide */}
                  <EndingPortal onContact={() => goHomeTo("contact")} />
                  <Localized section="contact">
                    <Contact />
                  </Localized>
                </Motion.div>
              )}

              {view?.name === "cases" && (
                <Motion.div key="cases" {...viewTransition}>
                  <Localized section="caseFiles">
                    <CaseFilesView initialId={view.caseId} onClose={closeView} />
                  </Localized>
                </Motion.div>
              )}

              {view?.name === "services" && (
                <Motion.div key="services" {...viewTransition}>
                  <Localized section="servicesView">
                    <ServicesView onClose={closeView} />
                  </Localized>
                </Motion.div>
              )}

              {view?.name === "about" && (
                <Motion.div key="about" {...viewTransition}>
                  <AboutView onClose={closeView} />
                </Motion.div>
              )}


            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
