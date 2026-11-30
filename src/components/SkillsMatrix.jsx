import SwipeRow, { PinScope } from "./SwipeRow";
import { useState } from "react";
import { motion } from "framer-motion";

const skillCategories = [
    {
        id: "product",
        title: "Product Ownership & Business Analysis",
        subtitle: "01",
        skills: [
            "Product Roadmapping",
            "Backlog Prioritization",
            "User Stories & Acceptance Criteria",
            "PRD / Functional Specifications",
            "LLD / HLD",
            "Requirements Gathering & Elicitation",
            "Workflow & Gap Analysis",
            "RCA",
            "Stakeholder Communication",
            "UAT Coordination",
            "Agile & Scrum",
            "Jira"
        ]
    },
    {
        id: "data",
        title: "Data & Analysis",
        subtitle: "02",
        skills: [
            "SQL Server / T-SQL (Expert)",
            "Data Warehousing",
            "ETL Architecture (SSIS)",
            "Elasticsearch"
        ]
    },
    {
        id: "tech",
        title: "Technology & AI",
        subtitle: "03",
        skills: [
            "Oracle Expert (4 years)",
            "Data Modeling",
            "Vector Databases",
            "RAG & Agentic AI",
            "LangGraph & LangChain",
            "Python (Advanced)",
            "React & TypeScript",
            "Flutter",
            "Git",
            "CI/CD"
        ]
    },
    {
        id: "domains",
        title: "Domain Expertise",
        subtitle: "04",
        skills: [
            "ERP Business (Mid-High Expertise)",
            "E-commerce (Strong Understanding)",
            "Telecom Domain (Good Knowledge)",
            "Financial Knowledge (Accessible)",
            "SaaS (Strong Experience)",
            "LMS & Online Teaching (Good Experience)",
            "Government Domain (Expert)",
            "POS (High Expertise)",
            "Food & Restaurant (Good Knowledge)"
        ]
    },
    {
        id: "sales",
        title: "Software Sales & Market Insight",
        subtitle: "05",
        skills: [
            "Market Research & Competitor Analysis",
            "Lead Generation",
            "Lead Qualification & Scoring",
            "Pain-Point Discovery (Business, End Users, Management)",
            "Compelling Presentations",
            "Solution Positioning & Value Proposition",
            "Pipeline & CRM Management"
        ]
    }
];

// Where & why — one short note per skill, hidden until clicked.
// Notes are written for the portfolio; facts come from Assad's own notes.
const skillNotes = {
    "Product Roadmapping": "Learned at Damascus Governorate during legacy reverse-engineering, and in planning a repair-shop product.",
    "Backlog Prioritization": "Learned managing a team at Damascus Governorate and building a complete repair-shop project, as the only human in a five-agent AI team.",
    "User Stories & Acceptance Criteria": "Learned at WAFA Telecom, gathering department requirements from software vendors and receiving the delivered project.",
    "PRD / Functional Specifications": "Written at WAFA Telecom and Cogent Softech, for WAFA requirements work and DIVPOS / KarazPOS.",
    "LLD / HLD": "Learned at WAFA Telecom, on the self-service kiosk project.",
    "Requirements Gathering & Elicitation": "Practised at WAFA Telecom, and in current private work on the repair-shop project.",
    "Workflow & Gap Analysis": "Learned at WAFA Telecom, where every gap was followed by a change request, so avoiding gaps was part of the negotiation.",
    "RCA": "Learned on a private-school project, tracing why an event or error occurred in a system built by a single developer over a year.",
    "Stakeholder Communication": "Practised everywhere: Damascus Governorate, WAFA Telecom, and freelance work.",
    "UAT Coordination": "Learned receiving a telecom project from a vendor on my own responsibility, and delivering a SaaS repair-shop project in the US.",
    "Agile & Scrum": "Practised at WAFA Telecom, with the team at Damascus Governorate, and with an AI-agents team on private projects.",
    "Jira": "Familiar only — none of the teams I worked with needed it seriously.",
    "SQL Server / T-SQL (Expert)": "Learned at Damascus Governorate, on complex projects built around the database.",
    "Data Warehousing": "Early-phase work on Project 66, at Damascus Governorate, and for the WAFA Telecom BI pipeline.",
    "ETL Architecture (SSIS)": "Early-phase sample work at WAFA Telecom, on the BI pipeline.",
    "Elasticsearch": "Early-phase work at Cogent Softech, on DIVPOS semantic search; familiar.",
    "Oracle Expert (4 years)": "Four years of Oracle DBA work at OTI-DAWOD and Damascus Governorate.",
    "Data Modeling": "Learned at Damascus Governorate and on Project 66, with private study and early-phase WAFA Telecom BI work.",
    "Vector Databases": "Learned through project study for RAG and semantic search.",
    "RAG & Agentic AI": "Learned from certified courses, including IBM Agentic AI, and in practice on VocabMaster.",
    "LangGraph & LangChain": "Learned from the same courses, and in practice on VocabMaster.",
    "Python (Advanced)": "Used throughout my career, from university to the present.",
    "React & TypeScript": "Learned building freelance projects; good knowledge is mandatory for any client project, even when code is AI-written.",
    "Flutter": "Learned on private projects: Backup POS, Sheikh Al Jabal, and the clinic management system.",
    "Git": "Used throughout all projects and GitHub work.",
    "CI/CD": "Used throughout all projects and deployment work.",
    "ERP Business (Mid-High Expertise)": "Learned at WAFA Telecom and Damascus Governorate, within OTI-DAWOD work.",
    "E-commerce (Strong Understanding)": "Learned from my private project, Sheikh Al Jabal.",
    "Telecom Domain (Good Knowledge)": "Learned at WAFA Telecom.",
    "Financial Knowledge (Accessible)": "Learned from my own study at Souccar, applying ERPNext and replacing Al-Amin accounting.",
    "SaaS (Strong Experience)": "Learned from DIVPOS at Cogent, the clinic system, VocabMaster, and ORC at Souccar.",
    "LMS & Online Teaching (Good Experience)": "Learned from my SVU Master's and VocabMaster work.",
    "Government Domain (Expert)": "Learned at Damascus Governorate, on legacy reverse-engineering and migration.",
    "POS (High Expertise)": "Learned at Cogent Softech, on DIVPOS / KarazPOS.",
    "Food & Restaurant (Good Knowledge)": "Learned at Cogent Softech, on DIVPOS / KarazPOS."
};

const SkillsMatrix = () => {
    // Accordion: only one note open at a time; click again to close.
    const [openSkill, setOpenSkill] = useState(null);
    const toggleSkill = (skill) => setOpenSkill(openSkill === skill ? null : skill);

    return (
        <section id="skills" className="py-10 md:py-40 px-4 md:px-12 bg-[#FAFAFA] relative">
            <PinScope steps={skillCategories.length} className="container max-w-7xl mx-auto">

                {/* MAGAZINE HEADER */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-8 md:mb-24 text-left"
                >
                    <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em] block mb-6">
                        03 / Core Skills
                    </span>
                    <h2 className="text-xl md:text-6xl font-bold text-gray-900 mt-4 tracking-tight uppercase">
                        <span className="bg-yellow-300 px-3 py-1 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">Core Skills</span>
                    </h2>
                </motion.div>

                {/* THE EDITORIAL GRID */}
                <SwipeRow className="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-0 border-t border-gray-200">
                    {skillCategories.map((cat, i) => (
                        <div key={cat.id} className={`relative group border-gray-200 pt-6 md:pt-12 ${i % 2 === 0 && i !== skillCategories.length - 1 ? "md:border-r" : ""} ${i % 4 === 3 ? "lg:border-r-0" : i !== skillCategories.length - 1 ? "lg:border-r" : ""} ${i % 2 === 0 ? "md:pl-0 md:pr-12" : "md:pl-12 md:pr-0"} ${i % 4 === 0 ? "lg:pl-0 lg:pr-12" : i % 4 === 3 || i === skillCategories.length - 1 ? "lg:pl-12 lg:pr-0" : "lg:pl-12 lg:pr-12"} ${i >= 2 ? "md:border-t md:mt-12" : ""} ${i >= 4 ? "lg:border-t lg:mt-12" : i >= 2 ? "lg:border-t-0 lg:mt-0" : ""}`}>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2, duration: 0.8 }}
                            >
                                {/* Category Header */}
                                <div className="flex items-baseline justify-between mb-4 md:mb-10">
                                    <h3 className="text-xl md:text-2xl font-serif text-gray-900 italic">
                                        {cat.title}
                                    </h3>
                                    <span className="font-mono text-xs text-gray-400">
                                        {cat.subtitle}
                                    </span>
                                </div>

                                <motion.ul
                                    className="space-y-3 md:space-y-4"
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, margin: "-10%" }}
                                    variants={{
                                        visible: { transition: { staggerChildren: 0.1 } }
                                    }}
                                >
                                    {cat.skills.map((skill, idx) => (
                                        <motion.li
                                            key={idx}
                                            variants={{
                                                hidden: { opacity: 0, y: 6 },
                                                visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
                                            }}
                                            className="group/item"
                                        >
                                            <button
                                                type="button"
                                                onClick={() => toggleSkill(skill)}
                                                aria-expanded={openSkill === skill}
                                                className="flex items-center gap-3 md:gap-4 w-full text-left cursor-pointer"
                                            >
                                                <span className="w-1.5 h-1.5 shrink-0 rounded-none md:rounded-full bg-gray-200 group-hover/item:bg-gray-900 transition-colors duration-300" />
                                                <span className="text-[13px] md:text-base font-medium text-gray-500 group-hover/item:text-gray-900 transition-colors duration-300 tracking-wide">
                                                    {skill}
                                                </span>
                                            </button>
                                            {openSkill === skill && skillNotes[skill] && (
                                                <p className="text-xs md:text-sm text-gray-400 leading-relaxed pl-6 pt-2 pr-2">
                                                    {skillNotes[skill]}
                                                </p>
                                            )}
                                        </motion.li>
                                    ))}
                                </motion.ul>
                            </motion.div>
                        </div>
                    ))}
                </SwipeRow>

                {/* Bottom Line */}
                <div className="w-full h-px bg-gray-200 mt-6 block md:hidden" />
            </PinScope>
        </section>
    );
};

export default SkillsMatrix;
