import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, Facebook } from "lucide-react";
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
        name: "X",
        value: "Follow on X",
        href: "https://x.com/a93445_allah",
        icon: <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
    }
];

const Contact = () => {
    const { t, isAr } = useT("contact");
    return (
        <section id="contact" className="pt-10 pb-24 md:py-40 px-6 md:px-12 bg-black text-white relative overflow-hidden">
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

                {/* PRIMARY: WhatsApp, then Email, then the rest smaller */}
                <div className="flex flex-col gap-4 md:gap-6">
                    <motion.a
                        href={socialLinks[0].href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="group flex items-center justify-between gap-4 bg-yellow-300 text-gray-900 px-5 py-7 md:px-10 md:py-14 hover:bg-white transition-colors duration-300"
                    >
                        <div className="min-w-0">
                            <span className="block text-[13px] md:text-sm font-mono font-bold uppercase tracking-[0.2em] mb-2">
                                WhatsApp {isAr ? "· الأسرع" : "· fastest reply"}
                            </span>
                            <span dir="ltr" className="block whitespace-nowrap text-[min(7.4vw,28px)] md:text-7xl font-black leading-none tracking-tight">{socialLinks[0].value}</span>
                        </div>
                        <span className="shrink-0 rtl:-scale-x-100"><ArrowUpRight className="w-8 h-8 md:w-14 md:h-14" /></span>
                    </motion.a>

                    <motion.a
                        href={socialLinks[1].href}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="group flex items-center justify-between gap-4 border-2 border-white/40 px-5 py-5 md:px-10 md:py-9 hover:bg-white hover:text-black transition-colors duration-300"
                    >
                        <div className="min-w-0">
                            <span className="block text-[12px] md:text-xs font-mono font-bold uppercase tracking-[0.2em] text-gray-400 group-hover:text-black mb-1">Email</span>
                            <span dir="ltr" className="block text-[18px] md:text-4xl font-bold break-all">{socialLinks[1].value}</span>
                        </div>
                        <span className="shrink-0 rtl:-scale-x-100"><ArrowUpRight className="w-6 h-6 md:w-9 md:h-9" /></span>
                    </motion.a>

                    <div className="grid grid-cols-2 gap-4 md:gap-6">
                        {socialLinks.slice(2).map((link, index) => (
                            <motion.a
                                key={link.name}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + index * 0.1 }}
                                className="group flex items-center gap-3 border border-white/20 px-4 py-4 md:px-8 md:py-6 hover:bg-white hover:text-black transition-colors duration-300"
                            >
                                <span className="shrink-0">{link.icon}</span>
                                <span className="min-w-0 text-[14px] md:text-lg font-bold text-gray-300 group-hover:text-black truncate">{link.name}</span>
                            </motion.a>
                        ))}
                    </div>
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
