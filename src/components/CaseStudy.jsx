import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* Key "wow" moments are bolded and darkened inside the narratives. */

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

const CaseStudy = () => {
    const [openId, setOpenId] = useState(null);

    const toggleCase = (id) => {
        setOpenId((current) => (current === id ? null : id));
    };

    return (
        <section id="case-studies" className="py-20 md:py-32 px-6 md:px-12 bg-[#FAFAFA] text-gray-900 overflow-hidden relative">
            <div className="container max-w-7xl mx-auto">
                {/* Section heading — same style as Experience, Education & Skills */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-gray-200 pb-8"
                >
                    <div>
                        <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em] mb-4 block">
                            05 / Case Studies
                        </span>
                        <h2 className="text-2xl md:text-6xl font-bold text-gray-900 mt-4 tracking-tight uppercase">
                            <span className="bg-yellow-300 px-3 py-1 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">Case Studies</span>
                        </h2>
                    </div>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-lg text-gray-500 leading-relaxed max-w-3xl -mt-8 mb-12"
                >
                    Three projects, three problems I had to think through before building. Click a case to read how I worked
                    through it.
                </motion.p>

                {/* 2 x 2 grid: 3 cases + 1 empty slot for a future case */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {cases.map((caseItem, index) => {
                        const isOpen = openId === caseItem.id;
                        return (
                            <motion.article
                                key={caseItem.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05, duration: 0.5 }}
                                className={`group relative bg-white border overflow-hidden transition-colors duration-500 ${isOpen ? "md:col-span-2 border-gray-300" : "border-gray-100 hover:border-gray-300"}`}
                            >
                                {/* Accent line, same as the Blueprint cards */}
                                <div className={`absolute top-0 left-0 w-full h-[2px] bg-black origin-left transition-transform duration-500 ${isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                                {/* Collapsed card header — click to expand */}
                                <button
                                    type="button"
                                    onClick={() => toggleCase(caseItem.id)}
                                    aria-expanded={isOpen}
                                    className="block w-full text-left p-6 md:p-10 cursor-pointer"
                                >
                                    <span className="flex flex-wrap items-center justify-between gap-3 mb-8">
                                        <span className="text-[10px] font-mono font-bold text-blue-600 uppercase tracking-[0.3em]">
                                            {caseItem.label}
                                        </span>
                                        <span className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-gray-500">
                                            <span
                                                className={`inline-block w-2 h-2 ${
                                                    caseItem.statusTone === "yellow" ? "bg-yellow-300" : "bg-gray-900"
                                                }`}
                                            />
                                            {caseItem.status}
                                        </span>
                                    </span>
                                    <span className="block text-2xl md:text-3xl font-serif italic text-gray-900 leading-tight mb-4 group-hover:underline decoration-1 underline-offset-4">
                                        {caseItem.title}
                                    </span>
                                    <span className="block text-gray-500 text-sm leading-relaxed mb-6 border-l-2 border-gray-100 pl-4">{caseItem.summary}</span>
                                    <span className="block mb-6"><span className="bg-yellow-300 px-2 py-1 text-xs font-mono font-bold uppercase tracking-wider text-gray-900 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
{caseItem.highlight}</span></span>
                                    <span className="flex flex-wrap gap-2 mb-8">
                                        {caseItem.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="text-[10px] uppercase tracking-wider text-gray-400 border border-gray-100 px-2 py-1 rounded-full group-hover:border-gray-300 transition-colors"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </span>
                                    <span className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-900 border-t border-gray-100 pt-5">
                                        {isOpen ? "Close case study" : "Read the case study"}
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
                                            className="overflow-hidden"
                                        >
                                            <div className="px-6 md:px-10 pb-8 md:pb-12">
                                                {caseItem.sections.map((section, sectionIndex) => (
                                                    <div key={section.label} className="border-t border-gray-200 py-8 md:grid md:grid-cols-[200px_1fr] md:gap-10">
                                                        <span className="flex items-start gap-3 text-[10px] font-mono font-bold text-gray-400 uppercase tracking-[0.3em] mb-4 md:mb-0 md:pt-2">
                                                            <span className="text-blue-600">{String(sectionIndex + 1).padStart(2, "0")}</span>
                                                            {section.label}
                                                        </span>
                                                        <div>
                                                        <h3 className="text-xl md:text-2xl font-serif italic text-gray-900 leading-snug mb-4">
                                                            {section.heading}
                                                        </h3>
                                                        <div className="space-y-4 text-gray-600 leading-relaxed max-w-3xl">
                                                            {section.body}
                                                        </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.article>
                        );
                    })}

                    {/* Empty slot — room for a future fourth case */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15, duration: 0.5 }}
                        className="border-2 border-dashed border-gray-200 p-6 md:p-8 flex flex-col items-start justify-center min-h-[240px]"
                    >
                        <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em] mb-3">
                            More to come
                        </span>
                        <span className="text-2xl md:text-3xl font-serif italic text-gray-300 leading-tight">
                            A fourth case study will take this place.
                        </span>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default CaseStudy;
