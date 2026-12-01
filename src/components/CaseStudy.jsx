import SwipeRow, { PinScope } from "./SwipeRow";
import { useT } from "@/i18n/Localized";
import { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Target, UserRound, Search, Route, TrendingUp, FileText } from "lucide-react";

const sectionIcons = {
    "Problem & Goal": Target,
    "My Role": UserRound,
    "Discovery & Analysis": Search,
    "Solution & Execution": Route,
    "Impact & Metrics": TrendingUp,
};

/* Key "wow" moments are bolded and darkened inside the narratives. */

/* Arabic bodies arrive as plain strings from the dictionary; **...** marks the same bold moments. */
const RichText = ({ text }) => (
    <>
        {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
            part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part
        )}
    </>
);

const ArBody = ({ blocks }) => {
    if (blocks.every((b) => b.li !== undefined))
        return (
            <ul className="space-y-4 list-none">
                {blocks.map((b, i) => (
                    <li key={i} className="border-r-2 border-gray-100 pr-4">
                        <RichText text={b.li} />
                    </li>
                ))}
            </ul>
        );
    return (
        <>
            {blocks.map((b, i) => (
                <p key={i}>
                    <RichText text={b.p} />
                </p>
            ))}
        </>
    );
};

const cases = [
    {
        id: "governorate",
        label: "Case 1",
        title: "Damascus Governorate — Decree 66 Land Management System",
        status: "Delivered",
        statusTone: "dark",
        summary:
            "I inherited a mission-critical land system with no source code, rediscovered its logic from the database, and migrated it without stopping the city.",
        highlight: "Zero downtime",
        tags: ["Business Analyst", "Reverse Engineering", "Migration", "Government"],
        sections: [
            {
                label: "Problem & Goal",
                heading: "A mission-critical system with no source code",
                body: (
                    <>
                        <p>
                            At the Damascus Governorate, I inherited a mission-critical land management system for Decree 66
                            — but <strong className="font-semibold text-gray-900">we had no source code</strong>. The system
                            was full of bugs and undocumented, and we could not just turn it off, because it was essential for
                            the city&apos;s operations.
                        </p>
                        <p>
                            My goal was to rediscover how the system really worked, rebuild it properly, and move everything to
                            the new system without interrupting the Governorate&apos;s work.
                        </p>
                    </>
                ),
            },
            {
                label: "My Role",
                heading: "Business Analyst leading the rediscovery and the migration",
                body: (
                    <>
                        <p>
                            I treated the system like an archaeological dig. I spent weeks analyzing the{" "}
                            <strong className="font-semibold text-gray-900">
                                database schemas, triggers, and stored procedures
                            </strong>{" "}
                            to rediscover the business logic, and I interviewed long-term employees to capture the human side of
                            the process.
                        </p>
                    </>
                ),
            },
            {
                label: "Discovery & Analysis",
                heading: "Reading the logic out of the database",
                body: (
                    <ul className="space-y-4 list-none">
                        <li className="border-l-2 border-gray-100 pl-4">
                            I analyzed the database schemas, triggers, and stored procedures to rediscover the business logic
                            hidden in the old system.
                        </li>
                        <li className="border-l-2 border-gray-100 pl-4">
                            I interviewed long-term employees to capture the human side of the process — the rules no document
                            ever recorded.
                        </li>
                    </ul>
                ),
            },
            {
                label: "Solution & Execution",
                heading: "A hard migration, built from scratch",
                body: (
                    <>
                        <p>
                            Once we had the logic, we executed a{" "}
                            <strong className="font-semibold text-gray-900">Hard Migration</strong>. I managed the build of a
                            completely new system from scratch, while we hot-fixed the old database to keep things running. We
                            migrated the data and the processes step by step.
                        </p>
                    </>
                ),
            },
            {
                label: "Impact & Metrics",
                heading: "Zero downtime — and a system the Governorate finally owns",
                body: (
                    <>
                        <p>
                            We migrated everything with <strong className="font-semibold text-gray-900">zero downtime</strong>.
                        </p>
                        <p>
                            In the end, we delivered a{" "}
                            <strong className="font-semibold text-gray-900">fully documented, stable system</strong> that the
                            Governorate finally owned and controlled.
                        </p>
                    </>
                ),
            },
        ],
    },
    {
        id: "wafa",
        label: "Case 2",
        title: "WAFA Telecom — e-Care Portal & Self-Service Kiosk",
        status: "Delivered",
        statusTone: "dark",
        summary:
            "I bridged the business vision and the technical build for a digital transformation — a 100+ page FRS and a 12-step kiosk journey.",
        highlight: "60% less customer service intervention",
        tags: ["Business Analyst", "Digital Transformation", "Telecom", "FRS"],
        sections: [
            {
                label: "Problem & Goal",
                heading: "From business vision to a system that can actually be built",
                body: (
                    <>
                        <p>
                            At WAFA Telecom, I was the bridge between the business vision and the technical build for their
                            digital transformation, on two major fronts: the{" "}
                            <strong className="font-semibold text-gray-900">e-Care Portal</strong> and the{" "}
                            <strong className="font-semibold text-gray-900">Self-Service Kiosk</strong>.
                        </p>
                    </>
                ),
            },
            {
                label: "My Role",
                heading: "Business Analyst",
                body: (
                    <>
                        <p>
                            For the e-Care Portal, I authored a{" "}
                            <strong className="font-semibold text-gray-900">
                                100+ page Functional Requirement Specification (FRS)
                            </strong>
                            , covering everything from 2FA security to corporate group management — and I kept it modular and
                            scalable.
                        </p>
                        <p>
                            For the Kiosk, I mapped a{" "}
                            <strong className="font-semibold text-gray-900">12-step automated journey</strong> and made sure the
                            hardware — the ID scanner and the biometric reader — talked perfectly to the backend BSS through APIs.
                        </p>
                        <p>
                            I did not just write requirements. I performed feasibility analysis to make sure what marketing wanted
                            was actually buildable.
                        </p>
                    </>
                ),
            },
            {
                label: "Discovery & Analysis",
                heading: "Requirements, feasibility, and the customer journey",
                body: (
                    <ul className="space-y-4 list-none">
                        <li className="border-l-2 border-gray-100 pl-4">
                            I gathered requirements across the portal&apos;s full scope, from 2FA security to corporate group
                            management.
                        </li>
                        <li className="border-l-2 border-gray-100 pl-4">
                            I performed feasibility analysis on what marketing wanted, to make sure it was actually buildable.
                        </li>
                        <li className="border-l-2 border-gray-100 pl-4">
                            I mapped the customer journey for the Kiosk — a 12-step automated journey from arrival to done.
                        </li>
                    </ul>
                ),
            },
            {
                label: "Solution & Execution",
                heading: "One FRS, one journey, one integrated kiosk",
                body: (
                    <>
                        <p>
                            The e-Care Portal was specified in a single{" "}
                            <strong className="font-semibold text-gray-900">100+ page FRS</strong>, written to stay modular and
                            scalable as the system grows.
                        </p>
                        <p>
                            The Kiosk became a{" "}
                            <strong className="font-semibold text-gray-900">12-step automated journey</strong>, with the ID
                            scanner and biometric reader integrated with the backend BSS through APIs.
                        </p>
                    </>
                ),
            },
            {
                label: "Impact & Metrics",
                heading: "60% less intervention — and onboarding, 24/7",
                body: (
                    <>
                        <p>
                            The result was a system that{" "}
                            <strong className="font-semibold text-gray-900">
                                reduced customer service intervention by 60%
                            </strong>
                            .
                        </p>
                        <p>
                            It also provided a{" "}
                            <strong className="font-semibold text-gray-900">24/7 onboarding channel</strong> for customers.
                        </p>
                    </>
                ),
            },
        ],
    },
    {
        id: "bayvero",
        label: "Case 3",
        title: "Bayvero — US Car Repair & Oil Change SaaS",
        status: "In Progress — Internal QA · Beta in 2 Weeks",
        statusTone: "yellow",
        summary:
            "A DaaS product for managing car maintenance and oil change shops in the United States. I received it at the analysis stage, and I am taking it through implementation and testing.",
        highlight: "26 → 14 clicks · 90% part-match accuracy",
        tags: ["Business Analyst", "QA", "DaaS", "Motor Data Provider", "United States"],
        sections: [
            {
                label: "Problem & Goal",
                heading: "A system that could not tell the worker which oil, how much, and for which car",
                body: (
                    <>
                        <p>
                            The company had an MVP built by its own programmers, but it could not determine how to link data
                            from the DaaS provider <strong className="font-semibold text-gray-900">Motor</strong> to each
                            specific service. For an oil change, the worker needed the system to tell him:{" "}
                            <strong className="font-semibold text-gray-900">
                                this oil container, in this quantity, from this brand, for this exact car
                            </strong>
                            .
                        </p>
                        <p>
                            The flow also had to take <strong className="font-semibold text-gray-900">fewer clicks</strong> and
                            fit a reality that varies wildly from shop to shop:{" "}
                            <strong className="font-semibold text-gray-900">
                                some shops have barely one tablet, while others have computers, a camera in every bay, and a phone
                                in every worker&apos;s hand
                            </strong>
                            .
                        </p>
                        <p>
                            Getting Motor&apos;s approval to share the data was a problem of its own. They needed{" "}
                            <strong className="font-semibold text-gray-900">
                                guarantees of safe and correct use, guarantees against copying
                            </strong>
                            , and clarity on how the data would appear, who it would appear to, how it would be recorded, and how
                            it would be entered into the system.
                        </p>
                        <p>
                            The company thought they just needed{" "}
                            <strong className="font-semibold text-gray-900">a tester or a fixer</strong>. But the reality was
                            deeper:{" "}
                            <strong className="font-semibold text-gray-900">
                                the entire flow did not match real life
                            </strong>
                            , and it left{" "}
                            <strong className="font-semibold text-gray-900">a lot of use cases unsolved</strong>.
                        </p>
                        <p>
                            The hardest part was not the normal case — it was{" "}
                            <strong className="font-semibold text-gray-900">the twisted case</strong>: commissions, taxes, and
                            inventory tracking. Would you really stop a repair because the data says the inventory of this part
                            is finished? Do you really want to track every product? Or is there no rule at all — or can a user{" "}
                            <strong className="font-semibold text-gray-900">allow negative stock</strong>, so it becomes a
                            question of <strong className="font-semibold text-gray-900">permission</strong>? And much more
                            besides. Pricing was the same question: would you really just type cost and price in by hand, or do
                            you need <strong className="font-semibold text-gray-900">a pricing matrix</strong>?
                        </p>
                        <p>
                            I came into{" "}
                            <strong className="font-semibold text-gray-900">
                                a market, a trade, data providers, and regulations I did not know
                            </strong>
                            , with a short timeline. My goal was to reposition and re-analyze the system to solve this specific
                            problem, then build the system on top of that analysis.
                        </p>
                    </>
                ),
            },
            {
                label: "My Role",
                heading: "Business Analyst & QA",
                body: (
                    <>
                        <p>
                            I discussed and analyzed the work with the business owner. I analyzed the programmers&apos; MVP and
                            the interfaces that expressed the owner&apos;s need, extracted the flow, features, rules, and data
                            providers, built story mapping and a new storyboard, defined use cases and stories, ran UAT and{" "}
                            <strong className="font-semibold text-gray-900">reverse UAT</strong>, and I am now doing the internal
                            testing and QA.
                        </p>
                    </>
                ),
            },
            {
                label: "Discovery & Analysis",
                heading: "Building the business from zero knowledge — by reverse engineering it",
                body: (
                    <ul className="space-y-4 list-none">
                        <li className="border-l-2 border-gray-100 pl-4">
                            I started by analyzing and discussing with the business owner, then I analyzed the MVP and its
                            interfaces to understand the need they expressed.
                        </li>
                        <li className="border-l-2 border-gray-100 pl-4">
                            I extracted the flow, features, rules, and data providers, and laid them out clearly and simply as
                            story mapping on the board.
                        </li>
                        <li className="border-l-2 border-gray-100 pl-4">
                            I surfaced the edge cases the MVP had left unsolved —{" "}
                            <strong className="font-semibold text-gray-900">
                                commissions, taxes, and inventory tracking
                            </strong>
                            : what happens when the data says a part is out of stock, whether every product should be tracked,
                            and whether a user can allow negative stock under permission. Pricing needed the same treatment:{" "}
                            <strong className="font-semibold text-gray-900">a pricing matrix</strong>, not just manually entered
                            cost and price.
                        </li>
                        <li className="border-l-2 border-gray-100 pl-4">
                            I built a new storyboard from one principle:{" "}
                            <strong className="font-semibold text-gray-900">I don&apos;t know the business</strong>.
                        </li>
                        <li className="border-l-2 border-gray-100 pl-4">
                            I identified the leading apps for maintenance, the leading apps for oil, and the apps that held the
                            features the owner needed. I cross-referenced them by feature and picked the best for repair, the
                            best for oil, and the best one with special features similar to ours.
                        </li>
                        <li className="border-l-2 border-gray-100 pl-4">
                            I compared them on engineering grounds — flexibility and customizability — and chose one as the main
                            reference. I defined a map to merge the two products without destroying the chosen product&apos;s
                            philosophy or its rules.
                        </li>
                        <li className="border-l-2 border-gray-100 pl-4">
                            I bought a <strong className="font-semibold text-gray-900">monthly subscription as if I owned a maintenance shop</strong>.
                        </li>
                        <li className="border-l-2 border-gray-100 pl-4">
                            I defined every use case — forward and backward, general and specific — and every story. There were{" "}
                            <strong className="font-semibold text-gray-900">hundreds</strong>, most with unknown output, because
                            this was reverse engineering. Each one went through UAT, but{" "}
                            <strong className="font-semibold text-gray-900">reverse UAT</strong>: the output of the subscribed
                            program is what defines the correct result.
                        </li>
                    </ul>
                ),
            },
            {
                label: "Solution & Execution",
                heading: "Real data, one flow, every kind of shop",
                body: (
                    <>
                        <p>
                            I made a video covering every condition Motor required, and we secured the{" "}
                            <strong className="font-semibold text-gray-900">contract for real data from Motor</strong>.
                        </p>
                        <p>
                            I handled the diversity of shops{" "}
                            <strong className="font-semibold text-gray-900">without breaking Motor&apos;s conditions</strong>.
                        </p>
                        <p>
                            I analyzed other programs to reach the most suitable solutions, despite having no prior experience
                            in this field.
                        </p>
                        <p>
                            My main tools on this project were Claude Code and Antigravity. The tech stack itself does not
                            matter here — the work was analysis, not the stack.
                        </p>
                    </>
                ),
            },
            {
                label: "Impact & Metrics",
                heading: "Fewer clicks, the right part, on schedule",
                body: (
                    <>
                        <p>
                            The service flow went from{" "}
                            <strong className="font-semibold text-gray-900">26 clicks to 14</strong>.
                        </p>
                        <p>
                            Part-match accuracy reached{" "}
                            <strong className="font-semibold text-gray-900">90%</strong> — some cars and part brands are not yet
                            subscribed in the data.
                        </p>
                        <p>
                            Timeline: 3 weeks of analysis and repositioning, 2 weeks for the MVP to reach the shops, 2 weeks of
                            beta testing, then production —{" "}
                            <strong className="font-semibold text-gray-900">7 weeks in total</strong>.
                        </p>
                        <p>
                            Status: <strong className="font-semibold text-gray-900">in progress — internal testing and QA now, beta in 2 weeks</strong>.
                        </p>
                    </>
                ),
            },
        ],
    },
];

const SectionIcon = ({ label }) => {
    const Icon = sectionIcons[label] || FileText;
    return (
        <span className="flex items-center justify-center w-10 h-10 border border-gray-200 bg-white text-gray-900">
            <Icon size={18} strokeWidth={1.5} />
        </span>
    );
};

/* Expanded case: sticky section index + reading progress, comfortable line length. */
const ExpandedCase = ({ caseId, caseLabel, sections, onClose }) => {
    const { t, isAr } = useT("caseStudies");
    const rootRef = useRef(null);
    const [active, setActive] = useState(0);
    const [progress, setProgress] = useState(0);
    const [minutes, setMinutes] = useState(null);

    useEffect(() => {
        const words = (rootRef.current?.textContent || "").trim().split(/\s+/).length;
        setMinutes(Math.max(1, Math.round(words / 200)));
    }, []);

    const chipsRef = useRef(null);

    useEffect(() => {
        const update = () => {
            const root = rootRef.current;
            if (!root) return;
            const rect = root.getBoundingClientRect();
            const total = rect.height - window.innerHeight * 0.6;
            const done = Math.min(Math.max(-rect.top + window.innerHeight * 0.3, 0), total);
            setProgress(total > 0 ? done / total : 0);
            let current = 0;
            sections.forEach((_, i) => {
                const el = document.getElementById(`${caseId}-section-${i}`);
                if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = i;
            });
            setActive(current);
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, [caseId, sections]);

    useEffect(() => {
        const box = chipsRef.current;
        const chip = box && box.children[active];
        if (!chip) return;
        box.scrollTo({ left: chip.offsetLeft - box.offsetLeft - 4, behavior: "smooth" });
    }, [active]);

    const goTo = useCallback(
        (i) => {
            const el = document.getElementById(`${caseId}-section-${i}`);
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        },
        [caseId]
    );

    return (
        <div ref={rootRef} className="px-4 md:px-10 pb-5 md:pb-14">
            {/* Mobile: sticky chip bar with progress */}
            <div className="md:hidden sticky top-0 z-30 -mx-4 pl-4 rtl:pl-0 rtl:pr-4 bg-white/95 backdrop-blur border-y border-gray-200 flex items-stretch">
                <button
                    type="button"
                    onClick={onClose}
                    className="shrink-0 self-center mr-2 rtl:mr-0 rtl:ml-2 text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1.5 border border-gray-900 text-gray-900"
                    aria-label={isAr ? t("caseStudies.closeCta") : "Close case study"}
                >
                    {isAr ? t("caseStudies.closeShort") : "Close"} &times;
                </button>
                <div ref={chipsRef} className="flex gap-1.5 overflow-x-auto py-2 pr-8 rtl:pr-0 rtl:pl-8 min-w-0 flex-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,black_calc(100%-32px),transparent)] rtl:[mask-image:linear-gradient(to_left,black_calc(100%-32px),transparent)]">
                    {sections.map((section, i) => (
                        <button
                            key={section.label}
                            type="button"
                            onClick={() => goTo(i)}
                            className={`shrink-0 text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1.5 border transition-colors ${
                                active === i
                                    ? "bg-gray-900 text-white border-gray-900"
                                    : "text-gray-500 border-gray-200"
                            }`}
                        >
                            {String(i + 1).padStart(2, "0")} {section.label}
                        </button>
                    ))}
                </div>
                <div className="absolute left-0 rtl:left-auto rtl:right-0 bottom-0 h-[2px] bg-yellow-300" style={{ width: `${progress * 100}%` }} />
            </div>

            {/* Case-file strip */}
            <div className="flex items-center justify-between gap-x-4 gap-y-1 border-b md:border-y border-gray-900 py-2 md:py-3 mt-0 mb-0 md:mb-2 text-[9px] md:text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-gray-900">
                <span>{isAr ? `${t("caseStudies.caseFile")} / ${caseLabel.replace("دراسة ", "رقم 0")}` : `Case file / ${caseLabel.replace("Case ", "No. 0")}`}</span>
                <span className="text-gray-500">{isAr ? `${sections.length} ${t("caseStudies.sectionsWord")}${minutes ? ` / ~${minutes} ${t("caseStudies.minRead")}` : ""}` : `${sections.length} sections${minutes ? ` / ~${minutes} min read` : ""}`}</span>
            </div>

            <div className="md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-14">
                {/* Desktop: sticky index */}
                <aside className="hidden md:block">
                    <nav className="sticky top-8 pt-10" aria-label="Case study sections">
                        <span className="block text-[10px] font-mono font-bold text-gray-400 uppercase tracking-[0.3em] mb-5">
                            {isAr ? t("caseStudies.contents") : "Contents"}
                        </span>
                        <ol className="relative border-l rtl:border-l-0 rtl:border-r border-gray-200">
                            <span
                                className="absolute -left-px rtl:left-auto rtl:-right-px top-0 w-[2px] bg-yellow-300 transition-[height] duration-150"
                                style={{ height: `${progress * 100}%` }}
                            />
                            {sections.map((section, i) => (
                                <li key={section.label}>
                                    <button
                                        type="button"
                                        onClick={() => goTo(i)}
                                        className={`flex items-baseline gap-3 w-full text-left rtl:text-right pl-4 rtl:pl-0 rtl:pr-4 py-2.5 text-[11px] font-mono uppercase tracking-widest transition-colors ${
                                            active === i ? "text-gray-900 font-bold" : "text-gray-400 hover:text-gray-700"
                                        }`}
                                    >
                                        <span className={active === i ? "text-gray-900" : ""}>{String(i + 1).padStart(2, "0")}</span>
                                        {section.label}
                                    </button>
                                </li>
                            ))}
                        </ol>
                        <span className="block mt-5 text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                            {isAr ? t("caseStudies.fileRead") : "File read"}: {Math.round(progress * 100)}%
                        </span>
                    </nav>
                </aside>

                <div>
                    {sections.map((section, i) => (
                        <motion.section
                            key={section.label}
                            id={`${caseId}-section-${i}`}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="relative scroll-mt-12 md:scroll-mt-8 py-6 md:py-14"
                        >
                            <motion.span
                                aria-hidden="true"
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                                transition={{ duration: 0.9, ease: "easeOut" }}
                                className={`absolute top-0 left-0 rtl:left-auto rtl:right-0 w-full h-px bg-gray-300 origin-left rtl:origin-right ${i === 0 ? "hidden" : ""}`}
                            />
                            <span
                                aria-hidden="true"
                                className="hidden md:block pointer-events-none select-none absolute right-0 top-6 md:top-8 font-serif italic text-7xl md:text-8xl leading-none text-gray-100"
                            >
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="relative flex items-center gap-3 md:gap-4 mb-3 md:mb-6">
                                <SectionIcon label={section.enLabel || section.label} />
                                <span className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-[0.3em]">
                                    &sect; {String(i + 1).padStart(2, "0")} / {section.label}
                                </span>
                            </span>
                            <h3 className="relative text-xl md:text-3xl font-serif italic text-gray-900 leading-snug mb-3 md:mb-6 max-w-[34ch]">
                                {section.heading}
                            </h3>
                            <div className="relative space-y-3 md:space-y-5 text-[15px] md:text-[17px] text-gray-600 leading-[1.7] md:leading-[1.8] max-w-[66ch] [&_strong]:font-semibold [&_strong]:text-gray-900 [&_strong]:[background:linear-gradient(transparent_74%,rgba(253,224,71,0.55)_74%)]">
                                {section.body}
                            </div>
                        </motion.section>
                    ))}
                </div>
            </div>
        </div>
    );
};

const CaseStudy = () => {
    const { t, isAr } = useT("caseStudies");
    const [openId, setOpenId] = useState(null);

    const toggleCase = (id) => {
        setOpenId((current) => (current === id ? null : id));
    };

    // In Arabic, text comes from the approved dictionary; English keeps the original JSX data untouched.
    const displayCases = cases.map((c) => {
        if (!isAr) return c;
        const ac = t(`caseStudies.cases.${c.id}`);
        return {
            ...c,
            label: ac.label,
            title: ac.title,
            status: ac.status,
            summary: ac.summary,
            highlight: ac.highlight,
            tags: ac.tags,
            sections: c.sections.map((s, i) => ({
                enLabel: s.label,
                label: ac.sections[i].label,
                heading: ac.sections[i].heading,
                body: <ArBody blocks={ac.sections[i].blocks} />,
            })),
        };
    });

    const emptySlot = (
        <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15, duration: 0.5 }}
                        className="hidden md:flex border-2 border-dashed border-gray-200 p-6 md:p-8 flex-col items-start justify-center min-h-[240px]"
                    >
                        <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em] mb-3">
                            {isAr ? t("caseStudies.moreToCome") : "More to come"}
                        </span>
                        <span className="text-2xl md:text-3xl font-serif italic text-gray-300 leading-tight">
                            {isAr ? t("caseStudies.emptySlot") : "A fourth case study will take this place."}
                        </span>
                    </motion.div>
    );

    return (
        <section id="case-studies" className="py-10 md:py-32 px-4 md:px-12 bg-[#FAFAFA] text-gray-900 overflow-clip relative">
            <PinScope steps={displayCases.length} disabled={!!openId} className="container max-w-7xl mx-auto">
                {/* Section heading — same style as Experience, Education & Skills */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-6 md:mb-16 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-gray-200 pb-4 md:pb-8"
                >
                    <div>
                        <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em] mb-4 block">
                            {isAr ? t("caseStudies.label") : "05 / Case Studies"}
                        </span>
                        <h2 className="text-xl md:text-6xl font-bold text-gray-900 mt-4 tracking-tight uppercase">
                            {isAr ? t("caseStudies.title") : "Case Studies"}
                        </h2>
                    </div>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-[13px] md:text-lg text-gray-500 leading-relaxed max-w-3xl mt-0 md:-mt-8 mb-4 md:mb-12"
                >
                    {isAr
                        ? t("caseStudies.intro")
                        : "Three projects, three problems I had to think through before building. Click a case to read how I worked through it."}
                </motion.p>

                {/* 2 x 2 grid: 3 cases + 1 empty slot for a future case */}
                <SwipeRow peek disabled={!!openId} className="md:grid md:grid-cols-2 md:gap-6" labels={displayCases.map((c) => c.label)} desktopExtra={emptySlot}>
                    {displayCases.map((caseItem, index) => {
                        const isOpen = openId === caseItem.id;
                        return (
                            <motion.article
                                key={caseItem.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05, duration: 0.5 }}
                                className={`group relative bg-white border overflow-clip transition-colors duration-500 ${openId && !isOpen ? "hidden md:block" : ""} ${isOpen ? "-mx-4 border-x-0 md:mx-0 md:border-x md:col-span-2 border-gray-300" : "border-gray-100 hover:border-gray-300"}`}
                            >
                                {/* Accent line, same as the Blueprint cards */}
                                <div className={`absolute top-0 left-0 rtl:left-auto rtl:right-0 w-full h-[2px] bg-black origin-left rtl:origin-right transition-transform duration-500 ${isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                                {/* Collapsed card header — click to expand */}
                                <button
                                    type="button"
                                    onClick={() => toggleCase(caseItem.id)}
                                    aria-expanded={isOpen}
                                    className="block w-full text-left rtl:text-right p-4 md:p-10 cursor-pointer"
                                >
                                    <span className="flex flex-wrap items-center justify-between gap-3 mb-3 md:mb-8">
                                        <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-[0.3em]">
                                            {caseItem.label}
                                        </span>
                                        {caseItem.statusTone !== "yellow" && (
                                            <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-1 border border-gray-900 text-gray-900">
                                                {caseItem.status}
                                            </span>
                                        )}
                                    </span>
                                    <span className="block text-xl md:text-3xl font-serif italic text-gray-900 leading-tight mb-2 md:mb-4 group-hover:underline decoration-1 underline-offset-4">
                                        {caseItem.title}
                                    </span>
                                    <span className="block text-gray-500 text-[13px] md:text-sm leading-snug md:leading-relaxed mb-4 md:mb-6 border-l-2 rtl:border-l-0 rtl:border-r-2 border-gray-100 pl-3 md:pl-4 rtl:pl-0 md:rtl:pl-0 rtl:pr-3 md:rtl:pr-4">{caseItem.summary}</span>
                                    <span className="block mb-4 md:mb-6 border-t border-gray-200 pt-4"><span className="bg-yellow-200/70 px-2 py-0.5 md:py-1 text-[11px] md:text-xs font-mono font-bold uppercase tracking-wider text-gray-900 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
{caseItem.highlight}</span></span>
                                    <span className="hidden md:flex flex-wrap gap-1 md:gap-2 mb-3 md:mb-8">
                                        {caseItem.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="text-[9px] md:text-[10px] uppercase tracking-wider text-gray-400 border border-gray-100 px-1.5 md:px-2 py-0.5 md:py-1 group-hover:border-gray-300 transition-colors"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </span>
                                    <span className={`items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-900 border-t border-gray-100 pt-3 md:pt-5 ${isOpen ? "hidden md:flex" : "flex"}`}>
                                        {isOpen ? (isAr ? t("caseStudies.closeCta") : "Close case study") : (isAr ? t("caseStudies.readCta") : "Read the case study")}
                                        <span
                                            className={`inline-block transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                                        >
                                            +
                                        </span>
                                    </span>
                                </button>

                                {/* Expanded case study — only one open at a time */}
                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            key="detail"
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.4, ease: "easeInOut" }}
                                            className="overflow-clip"
                                        >
                                            <ExpandedCase caseId={caseItem.id} caseLabel={caseItem.label} sections={caseItem.sections} onClose={() => toggleCase(caseItem.id)} />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.article>
                        );
                    })}

                </SwipeRow>
            </PinScope>
        </section>
    );
};

export default CaseStudy;
