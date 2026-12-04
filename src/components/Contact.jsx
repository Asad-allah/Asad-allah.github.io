import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, Facebook, Linkedin, Twitter } from "lucide-react";
import { useT } from "@/i18n/Localized";

const socialLinks = [
    {
        name: "WhatsApp",
        value: "+963 992397741",
        href: "https://wa.me/963992397741",
        icon: <Phone className="w-6 h-6" />
    },
    {
        name: "Email",
        value: "contact@asad-allah.com",
        href: "mailto:contact@asad-allah.com",
        icon: <Mail className="w-6 h-6" />
    },
    {
        name: "Facebook",
        value: "Assad Allah Alebrahim",
        href: "https://www.facebook.com/AssadAllahAlebrahim/",
        icon: <Facebook className="w-6 h-6" />
    },
    {
        name: "LinkedIn",
        value: "Connect with me",
        href: "https://linkedin.com/in/assad-allah-alebrahim",
        icon: <Linkedin className="w-6 h-6" />
    }
];

const Contact = () => {
    const { t, isAr } = useT("contact");
    return (
        <section id="contact" className="py-10 md:py-40 px-6 md:px-12 bg-black text-white relative overflow-hidden">
            <div className="container max-w-7xl mx-auto relative z-10">
                {/* HEADLINE */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-32 border-b border-white/20 pb-8">
                    <div>
                        <span className="text-xs font-mono font-bold text-gray-500 uppercase tracking-[0.3em] mb-4 block">
                            {isAr ? t("contact.label") : "05 / Contact"}
                        </span>
                        <h2 className="text-5xl md:text-8xl font-serif italic tracking-tighter leading-[0.8]">
                            {isAr ? t("contact.titleA") : "Start the"} <br />
                            <span className="font-sans font-bold not-italic text-white">{isAr ? t("contact.titleB") : "Dialogue."}</span>
                        </h2>
                    </div>
                </div>

                {/* LINKS LIST (Architectural Table) */}
                <div className="flex flex-col">
                    {socialLinks.map((link, index) => (
                        <motion.a
                            key={link.name}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative flex items-center justify-between py-6 md:py-12 border-b border-white/20 hover:bg-white transition-colors duration-500 px-4 -mx-4 cursor-pointer"
                        >
                            {/* TEXT CONTENT */}
                            <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-12 relative z-10">
                                <span className="text-xs font-mono text-gray-500 uppercase tracking-widest min-w-[100px] group-hover:text-black transition-colors delay-75">
                                    {link.name}
                                </span>
                                <span dir="auto" className="text-sm md:text-5xl font-bold text-gray-300 group-hover:text-black transition-colors duration-300 break-all text-right">
                                    {isAr && link.name === "LinkedIn" ? t("contact.linkedinValue") : link.value}
                                </span>
                            </div>

                            {/* ARROW ICON */}
                            <div className="relative z-10 p-3 md:p-4 shrink-0 ml-3 border rounded-none md:rounded-full border-white/20 text-white group-hover:border-black group-hover:text-black group-hover:rotate-45 transition-all duration-500">
                                <ArrowUpRight size={24} />
                            </div>
                        </motion.a>
                    ))}
                </div>

                {/* FOOTER */}
                <nav className="mt-12 md:mt-32 pt-6 border-t border-white/10 flex flex-wrap gap-x-8 gap-y-3 text-xs font-mono uppercase tracking-widest text-gray-400">
                    {[["cases", "Case Studies", "دراسات الحالة"], ["services", "Services", "الخدمات"], ["about", "About", "نبذة عني"]].map(([v, en, ar]) => (
                        <button key={v} type="button" onClick={() => window.dispatchEvent(new CustomEvent("open-view", { detail: v }))} className="hover:text-yellow-400 transition-colors">
                            {isAr ? ar : en}
                        </button>
                    ))}
                    <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-yellow-400 transition-colors">
                        ↑
                    </button>
                </nav>
                <div className="mt-8 md:mt-10 pt-4 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-gray-600 uppercase tracking-widest">
                    <p dir="ltr">© 2026 Assad Allah Alebrahim</p>
                    <p>{isAr ? t("contact.designedIn") : "Designed in Damascus"}</p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
