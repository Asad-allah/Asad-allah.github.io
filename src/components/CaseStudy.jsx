import { motion } from "framer-motion";

const metrics = [
    {
        value: "26 → 14",
        label: "Clicks in the service flow",
    },
    {
        value: "90%",
        label: "Part-match accuracy",
    },
    {
        value: "7 weeks",
        label: "From analysis to production",
    },
];

const CaseStudy = () => {
    return (
        <section id="case-study" className="py-20 md:py-32 px-6 md:px-12 bg-[#FAFAFA] text-gray-900 overflow-hidden relative">
            <div className="container max-w-7xl mx-auto">
                {/* Header - Matches Experience, Education & Skills */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-gray-200 pb-8"
                >
                    <div>
                        <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em] mb-4 block">
                            05 / Case Study
                        </span>
                        <h2 className="text-2xl md:text-6xl font-bold text-gray-900 mt-4 tracking-tight uppercase">
                            <span className="bg-yellow-300 px-3 py-1 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">Case Study</span>
                        </h2>
                    </div>
                </motion.div>

                {/* Project Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <div className="flex flex-wrap items-center gap-4 mb-6">
                        <span className="inline-block px-3 py-1 bg-yellow-300 text-black text-xs font-mono font-bold rounded-full">
                            In Progress — Internal QA · Beta in 2 Weeks
                        </span>
                    </div>
                    <h3 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight tracking-tight mb-4">
                        Bayvero — US Car Repair &amp; Oil Change SaaS
                    </h3>
                    <p className="text-lg text-gray-500 leading-relaxed max-w-3xl">
                        Bayvero is a DaaS product for managing car maintenance and oil change shops in the United States.
                        I received it at the analysis stage, and I am taking it through implementation and testing.
                    </p>
                    <div className="flex flex-wrap gap-2 mt-6">
                        {["Business Analyst", "QA", "DaaS", "Motor Data Provider", "United States"].map((tag) => (
                            <span key={tag} className="text-[10px] uppercase tracking-wider text-gray-400 border border-gray-200 px-2 py-1 rounded-full">
                                {tag}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
                    {metrics.map((metric, index) => (
                        <motion.div
                            key={metric.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, duration: 0.5 }}
                            className="bg-white p-6 md:p-8 border border-gray-100"
                        >
                            <div className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-2">
                                {metric.value}
                            </div>
                            <div className="text-sm text-gray-500">
                                {metric.label}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Problem & Goal */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="border-t border-gray-200 py-12"
                >
                    <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em] mb-4 block">
                        01 / Problem &amp; Goal
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-6">
                        A system that could not tell the worker which oil, how much, and for which car
                    </h3>
                    <div className="space-y-4 text-gray-600 leading-relaxed max-w-3xl">
                        <p>
                            The company had an MVP built by its own programmers, but it could not determine how to link data
                            from the DaaS provider Motor to each specific service. For an oil change, the worker needed the
                            system to tell him: this oil container, in this quantity, from this brand, for this exact car.
                        </p>
                        <p>
                            The flow also had to take fewer clicks and fit a reality that varies wildly from shop to shop:
                            some shops have barely one tablet, while others have computers, a camera in every bay, and a phone
                            in every worker&apos;s hand.
                        </p>
                        <p>
                            Getting Motor&apos;s approval to share the data was a problem of its own. They needed guarantees of
                            safe and correct use, guarantees against copying, and clarity on how the data would appear, who it
                            would appear to, how it would be recorded, and how it would be entered into the system.
                        </p>
                        <p>
                            I came into a market, a trade, data providers, and regulations I did not know, with a short timeline.
                            My goal was to reposition and re-analyze the system to solve this specific problem, then build the
                            system on top of that analysis.
                        </p>
                    </div>
                </motion.div>

                {/* Role */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="border-t border-gray-200 py-12"
                >
                    <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em] mb-4 block">
                        02 / My Role
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-6">
                        Business Analyst &amp; QA
                    </h3>
                    <div className="space-y-4 text-gray-600 leading-relaxed max-w-3xl">
                        <p>
                            I discussed and analyzed the work with the business owner. I analyzed the programmers&apos; MVP and
                            the interfaces that expressed the owner&apos;s need, extracted the flow, features, rules, and data
                            providers, built story mapping and a new storyboard, defined use cases and stories, ran UAT and
                            reverse UAT, and I am now doing the internal testing and QA.
                        </p>
                    </div>
                </motion.div>

                {/* Discovery & Analysis */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="border-t border-gray-200 py-12"
                >
                    <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em] mb-4 block">
                        03 / Discovery &amp; Analysis
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-6">
                        Building the business from zero knowledge — by reverse engineering it
                    </h3>
                    <ul className="space-y-4 text-gray-600 leading-relaxed max-w-3xl list-none">
                        <li className="border-l-2 border-gray-100 pl-4">
                            I started by analyzing and discussing with the business owner, then I analyzed the MVP and its
                            interfaces to understand the need they expressed.
                        </li>
                        <li className="border-l-2 border-gray-100 pl-4">
                            I extracted the flow, features, rules, and data providers, and laid them out clearly and simply as
                            story mapping on the board.
                        </li>
                        <li className="border-l-2 border-gray-100 pl-4">
                            I built a new storyboard from one principle: I don&apos;t know the business.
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
                            I bought a monthly subscription as if I owned a maintenance shop.
                        </li>
                        <li className="border-l-2 border-gray-100 pl-4">
                            I defined every use case — forward and backward, general and specific — and every story. There were
                            hundreds, most with unknown output, because this was reverse engineering. Each one went through UAT,
                            but reverse UAT: the output of the subscribed program is what defines the correct result.
                        </li>
                    </ul>
                </motion.div>

                {/* Solution & Execution */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="border-t border-gray-200 py-12"
                >
                    <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em] mb-4 block">
                        04 / Solution &amp; Execution
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-6">
                        Real data, one flow, every kind of shop
                    </h3>
                    <div className="space-y-4 text-gray-600 leading-relaxed max-w-3xl">
                        <p>
                            I made a video covering every condition Motor required, and we secured the contract for real data
                            from Motor.
                        </p>
                        <p>
                            I handled the diversity of shops without breaking Motor&apos;s conditions.
                        </p>
                        <p>
                            I analyzed other programs to reach the most suitable solutions, despite having no prior experience
                            in this field.
                        </p>
                        <p>
                            My main tools on this project were Claude Code and Antigravity. The tech stack itself does not
                            matter here — the work was analysis, not the stack.
                        </p>
                    </div>
                </motion.div>

                {/* Impact & Metrics */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="border-t border-b border-gray-200 py-12"
                >
                    <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em] mb-4 block">
                        05 / Impact &amp; Metrics
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-6">
                        Fewer clicks, the right part, on schedule
                    </h3>
                    <div className="space-y-4 text-gray-600 leading-relaxed max-w-3xl">
                        <p>
                            The service flow went from 26 clicks to 14.
                        </p>
                        <p>
                            Part-match accuracy reached 90% — some cars and part brands are not yet subscribed in the data.
                        </p>
                        <p>
                            Timeline: 3 weeks of analysis and repositioning, 2 weeks for the MVP to reach the shops, 2 weeks of
                            beta testing, then production — 7 weeks in total.
                        </p>
                        <p>
                            Status: in progress — internal testing and QA now, beta in 2 weeks.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CaseStudy;
