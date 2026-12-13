import { useLang } from "@/i18n/LanguageContext";
import { shell } from "@/data/innerContent";
import ViewShell from "./ViewShell";
import { skillCategories } from "@/components/SkillsMatrix";
import { experiences } from "@/components/ExperienceTimeline";
import enDict from "@/i18n/en";
import arDict from "@/i18n/ar";

// The CV groups the skills in three families and adds the domains. This page takes the same
// families and shows, under each skill, the work it actually came from. The notes are the
// owner's own words (i18n skills.notes); skill names and group titles stay English on purpose.
const families = [
    { title: "Business Analysis", key: "product", label: "01" },
    { title: "Data & Databases", key: "data", label: "02" },
    { title: "Automation & Application Stack", key: "tech", label: "03" },
    { title: "Domains", key: "domains", label: "04" },
];

const SkillsEvidenceView = ({ onClose }) => {
    const { lang } = useLang();
    const S = shell[lang] || shell.en;
    const dict = lang === "ar" ? arDict : enDict;
    const notes = (dict.skills && dict.skills.notes) || {};
    const isAr = lang === "ar";

    const byKey = Object.fromEntries(skillCategories.map((c) => [c.id, c]));

    return (
        <ViewShell title="Skills" onClose={onClose}>
            <section className="py-10 md:py-24 px-4 md:px-12 bg-[#FAFAFA]">
                <div className="container max-w-7xl mx-auto">
                    <div className={isAr ? "text-right" : "text-left"}>
                        <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em] block mb-6">
                            04 / Evidence
                        </span>
                        <h2 className="text-xl md:text-6xl font-bold text-gray-900 tracking-tight uppercase">
                            Where each skill came from
                        </h2>
                        <p dir={isAr ? "rtl" : "ltr"} className="mt-6 md:mt-10 max-w-[62ch] text-[15px] md:text-lg text-gray-600 leading-relaxed">
                            {isAr
                                ? "لكل مهارة في سيرتي عمل وراءها. هنا كل مهارة، ومعها من أين جاءت، بكلماتي."
                                : "Every skill on my CV came from a job, a project or a course. Here is each one, with the work behind it, in my own words."}
                        </p>
                    </div>

                    <div className="mt-12 md:mt-20 space-y-12 md:space-y-20">
                        {families.map((fam) => {
                            const cat = byKey[fam.key];
                            if (!cat) return null;
                            return (
                                <div key={fam.key} className="border-t border-gray-900 pt-6 md:pt-10">
                                    <div className="flex items-baseline justify-between gap-4 mb-6 md:mb-10">
                                        <h3 className="text-lg md:text-3xl font-serif italic text-gray-900">{fam.title}</h3>
                                        <span className="font-mono text-xs text-gray-400">{fam.label}</span>
                                    </div>
                                    <ul className="divide-y divide-gray-200">
                                        {cat.skills.map((skill) => (
                                            <li key={skill} className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-2 md:gap-10 py-4 md:py-5">
                                                <span className="font-mono text-[11px] md:text-[12px] font-bold uppercase tracking-[0.18em] text-gray-900">
                                                    {skill}
                                                </span>
                                                <span
                                                    dir={isAr ? "rtl" : "ltr"}
                                                    className={`text-[14px] md:text-[16px] leading-relaxed ${notes[skill] ? "text-gray-600" : "text-gray-400"}`}
                                                >
                                                    {notes[skill] || (isAr ? "—" : "—")}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            );
                        })}
                    </div>

                    {/* The path, in the order it happened */}
                    <div className="mt-16 md:mt-28 border-t border-gray-900 pt-6 md:pt-10">
                        <div className="flex items-baseline justify-between gap-4 mb-6 md:mb-10">
                            <h3 className="text-lg md:text-3xl font-serif italic text-gray-900">
                                {isAr ? "المسار، بالترتيب" : "The path, in the order it happened"}
                            </h3>
                            <span className="font-mono text-xs text-gray-400">05</span>
                        </div>
                        <ol className="divide-y divide-gray-200">
                            {[...experiences].reverse().map((e) => (
                                <li key={`${e.role}-${e.company}`} className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-2 md:gap-10 py-4 md:py-5">
                                    <span className="font-mono text-[11px] md:text-[12px] font-bold uppercase tracking-[0.18em] text-gray-500">
                                        {e.period}
                                    </span>
                                    <span className="text-[14px] md:text-[16px] leading-relaxed text-gray-600">
                                        <span className="text-gray-900 font-medium">{e.role}</span>
                                        {" — "}
                                        {e.company}
                                    </span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>
        </ViewShell>
    );
};

export default SkillsEvidenceView;
