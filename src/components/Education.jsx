import SwipeRow, { PinScope } from "./SwipeRow";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Award, ExternalLink, Calendar, X, ZoomIn } from "lucide-react";
import React, { useState } from "react";
import { useT } from "@/i18n/Localized";

const certifications = [
    {
        title: "Agentic AI with LangChain and LangGraph",
        issuer: "IBM",
        date: "2025",
        link: "#",
        icon: "I",
        file: "/documents/certs/IBM_RAG_Agentic_AI.pdf"
    },
    {
        title: "Customer Service in the Age of Generative AI",
        issuer: "University of Virginia Darden School Foundation",
        date: "2025",
        link: "#",
        icon: "L",
        file: "/documents/certs/Generative_AI_Customer_Service.pdf"
    },
    {
        title: "Adobe Content Creator",
        issuer: "Adobe",
        date: "2025",
        link: "#",
        icon: "A",
        file: "/documents/certs/Adobe_Content_Creator.pdf"
    },
    {
        title: "AI For Everyone",
        issuer: "DeepLearning.AI",
        date: "2025",
        link: "#",
        icon: "D",
        file: "/documents/certs/AI For Everyone.pdf"
    },
    {
        title: "Advertising in the Age of Generative AI",
        issuer: "University of Virginia Darden School Foundation",
        date: "2025",
        link: "#",
        icon: "U",
        file: "/documents/certs/Advertising in the Age of Generative AI.pdf"
    },
    {
        title: "AI Agents in LangGraph",
        issuer: "DeepLearning.AI",
        date: "2024",
        link: "#",
        icon: "D"
    },
    {
        title: "LangChain for LLM Dev",
        issuer: "DeepLearning.AI",
        date: "2023",
        link: "#",
        icon: "D"
    },
    {
        title: "Marketing Analytics",
        issuer: "University of Virginia",
        date: "2022",
        link: "#",
        icon: "U"
    }
];

const Education = () => {
    const [selectedCert, setSelectedCert] = useState(null);
    const { t, isAr } = useT("education");
    const tx = (k, en) => (isAr ? t(`education.${k}`) : en);
    const per = (k, en) => (isAr ? t(`education.${k}`).split(" — ").map((x, i) => (<React.Fragment key={i}>{i > 0 && " — "}<bdi>{x}</bdi></React.Fragment>)) : en);

    return (
        <section id="education" className="py-10 md:py-32 px-4 md:px-12 bg-[#FAFAFA] text-gray-900 overflow-clip relative">
            <PinScope steps={3} className="container max-w-7xl mx-auto">
                {/* Header - Matches Experience & Skills */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 md:mb-24 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-gray-200 pb-8"
                >
                    <div>
                        <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em] mb-4 block">
                            {tx("label", "02 / The Foundation")}
                        </span>
                        <h2 className="text-xl md:text-6xl font-bold text-gray-900 mt-4 tracking-tight uppercase">
                            {tx("title", "Academic & Professional")}
                        </h2>
                    </div>
                </motion.div>

                <div className="hidden md:grid md:grid-cols-1 lg:grid-cols-2 md:gap-12 lg:gap-32">
                    <div className="space-y-8 md:space-y-16">
                        <h3 className="text-2xl font-serif italic text-gray-400 mb-4 md:mb-8 border-b border-gray-100 pb-2 inline-block">
                            {tx("degrees", "Degrees")}
                        </h3>

                        {/* Master's */}
                        <motion.div
                            initial={{ opacity: 0, x: -20, filter: "blur(5px)" }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="group"
                        >
                            <div className="flex items-start gap-3 md:gap-4 mb-2 md:mb-4">
                                <div className="p-3 bg-gray-100 text-gray-600 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                                    <GraduationCap size={24} strokeWidth={1.5} />
                                </div>
                                <div className="flex-1">
                                    <span className="inline-block px-3 py-1 bg-gray-50 text-gray-400 text-xs font-mono mb-3">
                                        {per("d1Period", "2023 — Present")}
                                    </span>
                                    <h4 className="text-lg md:text-3xl font-bold text-gray-900 leading-tight mb-1 group-hover:text-gray-900 transition-colors">
                                        {tx("d1Title", "Master in Web Science")}
                                    </h4>
                                    <p className="text-base md:text-lg text-gray-500 font-medium">
                                        {tx("d1Org", "Syrian Virtual University")}
                                    </p>
                                    <p className="text-gray-400 text-sm mt-1 font-mono uppercase tracking-wider">
                                        {tx("d1Place", "Damascus, Syria")}
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Bachelor's */}
                        <motion.div
                            initial={{ opacity: 0, x: -20, filter: "blur(5px)" }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="group"
                        >
                            <div className="flex items-start gap-3 md:gap-4 mb-2 md:mb-4">
                                <div className="p-3 bg-gray-100 text-gray-600 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                                    <GraduationCap size={24} strokeWidth={1.5} />
                                </div>
                                <div className="flex-1">
                                    <span className="inline-block px-3 py-1 bg-gray-50 text-gray-400 text-xs font-mono mb-3">
                                        {per("d2Period", "2016 — 2022")}
                                    </span>
                                    <h4 className="text-lg md:text-3xl font-bold text-gray-900 leading-tight mb-1 group-hover:text-gray-900 transition-colors">
                                        {tx("d2Title", "Bachelor of Information Technology Engineering")}
                                    </h4>
                                    <p className="text-base md:text-lg text-gray-500 font-medium">
                                        {tx("d2Org", "AI Specialist")}
                                    </p>
                                    <p className="text-gray-400 text-sm mt-1 font-mono uppercase tracking-wider">
                                        {tx("d2Place", "Damascus University")}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                    <div>
                        <h3 className="text-2xl font-serif italic text-gray-400 mb-4 md:mb-12 border-b border-gray-100 pb-2 inline-block">
                            {tx("certs", "Certifications")}
                        </h3>
                        <div className="space-y-1 md:space-y-6">
                            {certifications.map((cert, index) => (
                                <CertCard
                                    key={index}
                                    cert={cert}
                                    index={index}
                                    onClick={() => setSelectedCert(cert)}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* PHONES: degrees, then certificates in two pages, swiped side to side */}
                <div className="md:hidden">
                    <SwipeRow labels={[tx("degrees", "Degrees"), tx("certs", "Certificates"), tx("certs", "Certificates")]}>
                    <div className="space-y-8 md:space-y-16">
                        <h3 className="text-2xl font-serif italic text-gray-400 mb-4 md:mb-8 border-b border-gray-100 pb-2 inline-block">
                            {tx("degrees", "Degrees")}
                        </h3>

                        {/* Master's */}
                        <motion.div
                            initial={{ opacity: 0, x: -20, filter: "blur(5px)" }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="group"
                        >
                            <div className="flex items-start gap-3 md:gap-4 mb-2 md:mb-4">
                                <div className="p-3 bg-gray-100 text-gray-600 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                                    <GraduationCap size={24} strokeWidth={1.5} />
                                </div>
                                <div className="flex-1">
                                    <span className="inline-block px-3 py-1 bg-gray-50 text-gray-400 text-xs font-mono mb-3">
                                        {per("d1Period", "2023 — Present")}
                                    </span>
                                    <h4 className="text-lg md:text-3xl font-bold text-gray-900 leading-tight mb-1 group-hover:text-gray-900 transition-colors">
                                        {tx("d1Title", "Master in Web Science")}
                                    </h4>
                                    <p className="text-base md:text-lg text-gray-500 font-medium">
                                        {tx("d1Org", "Syrian Virtual University")}
                                    </p>
                                    <p className="text-gray-400 text-sm mt-1 font-mono uppercase tracking-wider">
                                        {tx("d1Place", "Damascus, Syria")}
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Bachelor's */}
                        <motion.div
                            initial={{ opacity: 0, x: -20, filter: "blur(5px)" }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="group"
                        >
                            <div className="flex items-start gap-3 md:gap-4 mb-2 md:mb-4">
                                <div className="p-3 bg-gray-100 text-gray-600 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                                    <GraduationCap size={24} strokeWidth={1.5} />
                                </div>
                                <div className="flex-1">
                                    <span className="inline-block px-3 py-1 bg-gray-50 text-gray-400 text-xs font-mono mb-3">
                                        {per("d2Period", "2016 — 2022")}
                                    </span>
                                    <h4 className="text-lg md:text-3xl font-bold text-gray-900 leading-tight mb-1 group-hover:text-gray-900 transition-colors">
                                        {tx("d2Title", "Bachelor of Information Technology Engineering")}
                                    </h4>
                                    <p className="text-base md:text-lg text-gray-500 font-medium">
                                        {tx("d2Org", "AI Specialist")}
                                    </p>
                                    <p className="text-gray-400 text-sm mt-1 font-mono uppercase tracking-wider">
                                        {tx("d2Place", "Damascus University")}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                        <div>
                            <h3 className="text-xl font-serif italic text-gray-400 mb-3 border-b border-gray-100 pb-2 inline-block">{tx("certs", "Certifications")} <span className="text-gray-300">1 / 2</span></h3>
                            <div className="space-y-1">
                                {certifications.slice(0, 4).map((cert, index) => (
                                    <CertCard key={index} cert={cert} index={index} onClick={() => setSelectedCert(cert)} />
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-serif italic text-gray-400 mb-3 border-b border-gray-100 pb-2 inline-block">{tx("certs", "Certifications")} <span className="text-gray-300">2 / 2</span></h3>
                            <div className="space-y-1">
                                {certifications.slice(4).map((cert, index) => (
                                    <CertCard key={index} cert={cert} index={index} onClick={() => setSelectedCert(cert)} />
                                ))}
                            </div>
                        </div>
                    </SwipeRow>
                </div>
            </PinScope>

            {/* CERTIFICATE MODAL */}
            <AnimatePresence>
                {selectedCert && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedCert(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 cursor-zoom-out"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white overflow-hidden max-w-4xl w-full shadow-2xl relative"
                        >
                            <button
                                onClick={() => setSelectedCert(null)}
                                aria-label="Close" className="absolute top-3 right-3 md:top-4 md:right-4 p-3 md:p-2 bg-gray-100 hover:bg-gray-200 transition-colors z-30 touch-manipulation"
                            >
                                <X size={20} className="text-gray-600" />
                            </button>

                            <div className="flex flex-col md:flex-row h-auto md:h-auto min-h-[50vh]">
                                {/* Image Placeholder Area */}
                                <div className="w-full md:w-2/3 bg-gray-200 flex items-center justify-center relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-gray-300 animate-pulse"></div>
                                    <div className="relative z-10 text-center p-12">
                                        <Award size={64} className="mx-auto text-gray-400 mb-4" />

                                        {selectedCert.file ? (
                                            <button
                                                onClick={() => window.open(selectedCert.file, "_blank")}
                                                className="mt-4 px-6 py-3 bg-black text-white text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors flex items-center gap-2 mx-auto"
                                            >
                                                {tx("viewDoc", "View Document")} <ExternalLink size={16} />
                                            </button>
                                        ) : (
                                            <p className="text-gray-500 font-mono text-sm uppercase tracking-widest border border-dashed border-gray-400 p-4">
                                                {tx("pending", "[ Verification Pending ]")}<br />
                                                {selectedCert.title}
                                            </p>
                                        )}
                                    </div>
                                    {/* Simulated "Certificate" look */}
                                    <div className="absolute inset-4 border-4 border-double border-gray-400/30 pointer-events-none"></div>
                                </div>

                                {/* Details Panel */}
                                <div className="w-full md:w-1/3 p-8 flex flex-col justify-center bg-white border-l rtl:border-l-0 rtl:border-r border-gray-100">
                                    <span className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-4 bg-yellow-300 px-2 py-0.5 self-start">
                                        {tx("issuedBy", "Issued By")}
                                    </span>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                        {selectedCert.issuer}
                                    </h3>
                                    <div className="w-12 h-1 bg-gray-100 mb-6"></div>

                                    <h4 className="text-xl font-serif italic text-gray-600 mb-6">
                                        {selectedCert.title}
                                    </h4>

                                    <div className="flex items-center gap-3 text-sm text-gray-500 font-mono uppercase tracking-wider mb-8">
                                        <Calendar size={14} />
                                        {selectedCert.date}
                                    </div>

                                    {selectedCert.link && (
                                        <a
                                            href={selectedCert.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-gray-900 transition-colors"
                                        >
                                            {tx("verify", "Verify Credential")} <ExternalLink size={14} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

const CertCard = ({ cert, index, onClick }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.04 * index }}
            onClick={onClick}
            className="group flex items-center gap-3 md:gap-6 py-3 md:p-4 md:-mx-4 md:hover:bg-white transition-colors duration-300 cursor-pointer border border-transparent md:hover:border-gray-900 relative"
        >
            <div className="flex-shrink-0 text-gray-300 group-hover:text-black transition-colors duration-300 relative">
                <Award size={24} strokeWidth={1.5} />
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                    <h4 className="text-[15px] md:text-lg font-bold text-gray-900 pr-3 rtl:pr-0 rtl:pl-3 leading-snug">
                        {cert.title}
                    </h4>
                    <span className="text-xs font-mono text-gray-400 flex-shrink-0">
                        {cert.date}
                    </span>
                </div>
                <p className="text-sm font-serif italic text-gray-500">
                    {cert.issuer}
                </p>
            </div>

            <div className="hidden md:block opacity-0 group-hover:opacity-100 transition-opacity -mr-2">
                <ZoomIn size={16} className="text-gray-400" />
            </div>
        </motion.div>
    );
};

export default Education;
