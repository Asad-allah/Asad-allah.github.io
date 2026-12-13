import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useT } from "@/i18n/Localized";

// Corrected Order: Newest to Oldest in source, reversed for display
export const experiences = [
    {
        period: "2026 — Present",
        role: "Software Sales Specialist",
        company: "Souccar (souccar.com)",
        details: "Discovery meetings with B2B prospects to map business needs to software capabilities, and structured feedback to technical teams to inform product improvements."
    },
    {
        period: "Aug 2026 — Nov 2026",
        role: "Software and AI Intern",
        company: "Robotat (robotat.com)",
        details: "Member of the first release team of NeonRadar, an open-source investigation tool built on Neo4j."
    },
    {
        period: "2025 — Present",
        role: "Freelance Business Analyst, QA & Developer",
        company: "Independent | Remote",
        details: "Analysis, functional design, testing and development across several client projects, small and large. Bayvero, a US auto repair platform: business analysis, functional specifications, QA and development. A Syrian education platform in development: analysis, functional design and testing. Backup POS: Flutter point of sale, from analysis through build. Branding and marketing work for client products."
    },
    {
        period: "2025 — Oct 2025",
        role: "Business Analyst",
        company: "Cogent Softech",
        details: "Business Analyst and QA on DIVPOS, a restaurant management system, now KarazPOS (karazpos.com). Worked inside one centralised documentation model for all of the company's software projects, then analysed what was left, easy access to that documentation, and defined how the internal system should run on AI: a RAG system over the documentation, agentic coding with shared context, and an automated workflow for social media."
    },
    {
        period: "2024 — 2025",
        role: "Business Intelligence Analyst",
        company: "WAFA Telecom",
        details: "Signal in the noise. Real-time reporting dashboards for massive telecom datasets. 20% efficiency gain in SSIS."
    },
    {
        period: "2023 — 2024",
        role: "Chief Technology Officer",
        company: "OTI-DAWOD",
        details: "Strategy meets execution. Led digital transformation and full-stack engineering teams across Damascus operations."
    },
    {
        period: "2020 — 2024",
        role: "Database Administrator",
        company: "OTI-DAWOD",
        details: "The architect of reliability. Managing enterprise Oracle/SQL Server clusters with 99.9% uptime."
    },
    {
        period: "2019 — May 2024",
        role: "Business Analyst",
        company: "OTI-DAWOD",
        details: "Enhanced project management efficiency by 35% via BI reporting. Reduced operational costs by 20%."
    }
];

// Sort: Oldest to Newest
const sortedExperiences = experiences.map((e, i) => ({ ...e, i })).reverse();

const ExperienceTimeline = () => {
    const { t, isAr } = useT("experience");
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end end"]
    });

    const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    return (
        <section id="experience" ref={containerRef} className="py-10 md:py-40 bg-[#FAFAFA] relative overflow-hidden">
            <div className="container max-w-7xl mx-auto px-6 relative">

                {/* HEADER */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-center mb-12 md:mb-32"
                >
                    <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em]">
                        {isAr ? t("experience.label") : "01 / The Path"}
                    </span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.8 }}
                        className="text-xl md:text-6xl font-bold text-gray-900 mt-4 tracking-tight uppercase"
                    >
                        {isAr ? t("experience.title") : "Professional Journey"}
                    </motion.h2>
                </motion.div>

                {/* MAIN SPINE */}
                <div className="absolute left-[5px] rtl:left-auto rtl:right-[5px] md:left-1/2 md:rtl:left-1/2 md:rtl:right-auto top-24 md:top-40 bottom-24 md:bottom-40 w-[1px] bg-gray-200 -translate-x-1/2 rtl:translate-x-1/2 md:rtl:-translate-x-1/2">
                    <motion.div
                        style={{ scaleY, originY: 0 }}
                        className="w-full h-full bg-gray-900"
                    />
                </div>

                {/* ITEMS */}
                <div className="space-y-10 md:space-y-32">
                    {sortedExperiences.map((item, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <TimelineCard
                                key={index}
                                item={item}
                                isEven={isEven}
                                t={t}
                                isAr={isAr}
                            />
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

const TimelineCard = ({ item, isEven, t, isAr }) => {
    const dir = isAr ? -1 : 1;
    const period = isAr ? t(`experience.items.${item.i}.period`) : item.period;
    const details = isAr ? t(`experience.items.${item.i}.details`) : item.details;
    return (
        <div className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 relative ${isEven ? "md:flex-row-reverse" : ""}`}>

            {/* CONTENT */}
            <motion.div
                initial={{ opacity: 0.2, x: (isEven ? 50 : -50) * dir, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ margin: "-25% 0px -25% 0px", once: false }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`flex-1 ${isEven ? "md:text-left md:rtl:text-right" : "md:text-right md:rtl:text-right"} pl-5 rtl:pl-0 rtl:pr-5 md:pl-0 md:rtl:pr-0`}
            >
                <div className="mb-2 md:mb-4">
                    <span className="text-xs md:text-sm font-mono font-bold text-gray-500 uppercase tracking-widest bg-gray-50 px-2 md:px-3 py-1">
                        {isAr ? period.split(" — ").map((x, k) => (<React.Fragment key={k}>{k > 0 && " — "}<bdi>{x}</bdi></React.Fragment>)) : period}
                    </span>
                </div>
                <h3 className="text-xl md:text-5xl font-serif font-medium text-gray-900 mb-2 md:mb-3 italic leading-tight">
                    {item.role}
                </h3>
                <h4 className="text-sm md:text-base text-gray-400 font-mono font-bold uppercase tracking-widest mb-3 md:mb-6">
                    {item.company}
                </h4>
                <p className="text-gray-600 font-medium leading-relaxed text-[15px] md:text-lg max-w-lg ml-auto mr-auto md:mr-0 md:ml-0">
                    {details}
                </p>
            </motion.div>

            {/* NODE */}
            <div className="absolute left-[5px] rtl:left-auto rtl:right-[5px] md:left-1/2 md:rtl:left-1/2 md:rtl:right-auto -translate-x-1/2 rtl:translate-x-1/2 md:rtl:-translate-x-1/2 w-2.5 h-2.5 md:w-4 md:h-4 md:rounded-full bg-white border-2 md:border-4 border-gray-900 z-10" />

            {/* SPACER */}
            <div className="flex-1 hidden md:block" />
        </div>
    );
};

export default ExperienceTimeline;
