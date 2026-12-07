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
        <section id="contact" className="pt-10 pb-24 md:pt-[64px] md:pb-10 px-6 md:px-12 bg-black text-white relative overflow-hidden">
            <div className="container max-w-7xl mx-auto relative z-10 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-x-12 md:items-center md:min-h-[calc(100svh-56px-104px)]">
                {/* HEADLINE */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-0 border-b border-white/20 pb-8 md:border-b-0 md:pb-0">
                    <div>
                        <span className="text-xs md:text-base font-mono font-bold text-gray-400 uppercase tracking-[0.3em] mb-4 md:mb-2 block">
                            {isAr ? t("contact.label") : "04 / Contact"}
                        </span>
                        <h2 className="text-5xl md:text-7xl font-serif italic tracking-tighter leading-[0.8]">
                            {isAr ? t("contact.titleA") : "Start the"} <br />
                            <span className="font-sans font-bold not-italic text-white">{isAr ? t("contact.titleB") : "Dialogue."}</span>
                        </h2>
                    </div>
                </div>

                {/* PRIMARY: WhatsApp, then Email, then the rest smaller */}
                <div className="flex flex-col gap-4 md:gap-3">
                {/* BOOK A CALL: opens his Cal.com page; every request needs his own confirmation */}
                    <motion.div
                        id="book"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.45 }}
                        className="border-2 border-yellow-300 px-5 py-5 md:px-8 md:py-4 scroll-mt-20"
                    >
                        <span className="block text-[12px] md:text-xs font-mono font-bold uppercase tracking-[0.2em] text-yellow-300 mb-2">
                            {isAr ? "٣٠ دقيقة · Google Meet" : "30 min · Google Meet"}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-black leading-tight mb-2">{isAr ? "احجز مكالمة تعارف" : "Book an intro call"}</h3>
                        <p className="text-sm md:text-base text-gray-300 mb-4">
                            {isAr
                                ? "اختر موعداً من الأوقات المتاحة (الاثنين إلى الجمعة، ١٠:٠٠ إلى ١٧:٠٠ بتوقيت دمشق). يؤكد أسد الله الطلب بنفسه، وتصلك رسالة تأكيد."
                                : "Pick a slot from his open hours (Mon to Fri, 10:00 to 17:00 Damascus time). Assad Allah confirms each request himself, and you get a confirmation email."}
                        </p>
                        <a
                            href="https://cal.com/assad-allah/intro-call"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-yellow-300 text-gray-900 px-5 py-3 font-mono font-bold uppercase tracking-[0.15em] text-sm hover:bg-white transition-colors"
                        >
                            {isAr ? "اختر موعداً" : "Pick a time"}
                            <span className="rtl:-scale-x-100"><ArrowUpRight className="w-5 h-5" /></span>
                        </a>
                    </motion.div>

                    <motion.a
                        href={socialLinks[0].href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.45 }}
                        className="group flex items-center justify-between gap-4 bg-yellow-300 text-gray-900 px-5 py-7 md:px-8 md:py-4 hover:bg-white transition-colors duration-300"
                    >
                        <div className="min-w-0 flex items-center gap-3 md:gap-6">
                            <svg viewBox="0 0 24 24" className="w-8 h-8 md:w-10 md:h-10 shrink-0" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.94.96-3.49-.22-.36a9.44 9.44 0 0 1-1.45-5.04c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.9.99 6.69 2.78a9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46zM20.5 3.49A11.35 11.35 0 0 0 12.05.1C5.78.1.68 5.2.68 11.47c0 2 .52 3.96 1.52 5.69L.58 23.1l6.06-1.59a11.36 11.36 0 0 0 5.4 1.38h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.89-3.32-8.03z"/></svg>
                            <div className="min-w-0">
                            <span className="block text-[13px] md:text-sm font-mono font-bold uppercase tracking-[0.2em] mb-1">
                                WhatsApp {isAr ? "· الأسرع" : "· fastest reply"}
                            </span>
                            <span dir="ltr" className="block whitespace-nowrap text-[min(5.6vw,28px)] md:text-4xl font-black leading-none tracking-tight">{socialLinks[0].value}</span>
                            </div>
                        </div>
                        <span className="shrink-0 rtl:-scale-x-100"><ArrowUpRight className="w-8 h-8 md:w-9 md:h-9" /></span>
                    </motion.a>

                    <motion.a
                        href={socialLinks[1].href}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.08 }}
                        className="group flex items-center justify-between gap-4 border-2 border-white/40 px-5 py-5 md:px-8 md:py-2.5 hover:bg-white hover:text-black transition-colors duration-300"
                    >
                        <div className="min-w-0">
                            <span className="block text-[12px] md:text-xs font-mono font-bold uppercase tracking-[0.2em] text-gray-300 group-hover:text-black mb-1">Email</span>
                            <span dir="ltr" className="block text-[18px] md:text-2xl font-bold break-all">{socialLinks[1].value}</span>
                        </div>
                        <span className="shrink-0 rtl:-scale-x-100"><ArrowUpRight className="w-6 h-6 md:w-9 md:h-9" /></span>
                    </motion.a>

                    <div className="grid grid-cols-2 gap-4 md:gap-3">
                        {socialLinks.slice(2).map((link, index) => (
                            <motion.a
                                key={link.name}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: 0.16 + index * 0.08 }}
                                className="group flex items-center gap-3 border border-white/40 px-4 py-4 md:px-8 md:py-2.5 hover:bg-white hover:text-black transition-colors duration-300"
                            >
                                <span className="shrink-0 md:scale-100">{link.icon}</span>
                                <span className="min-w-0 flex flex-col">
                                    <span className="text-[14px] md:text-lg font-bold text-white group-hover:text-black truncate">{link.name}</span>
                                    <span dir="ltr" className="hidden md:block text-sm text-gray-300 group-hover:text-gray-700 truncate rtl:text-right">{link.value}</span>
                                </span>
                            </motion.a>
                        ))}
                    </div>
                </div>

                {/* FOOTER */}
                <nav className="mt-12 md:mt-8 md:col-span-2 pt-4 border-t border-white/10 flex flex-wrap gap-x-8 gap-y-3 text-xs md:text-base font-mono uppercase tracking-widest text-gray-300">
                    {[["cases", "Case Studies", "دراسات الحالة"], ["services", "Services", "الخدمات"], ["about", "About", "نبذة عني"]].map(([v, en, ar]) => (
                        <button key={v} type="button" onClick={() => window.dispatchEvent(new CustomEvent("open-view", { detail: v }))} className="hover:text-yellow-400 transition-colors">
                            {isAr ? ar : en}
                        </button>
                    ))}
                    <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-yellow-400 transition-colors">
                        ↑
                    </button>
                </nav>
                <div className="mt-8 md:mt-10 flex justify-center md:justify-start"><img src={`${import.meta.env.BASE_URL}images/brand/mark-dark.svg`} alt="Asadallah" className="h-14 w-auto" draggable="false" /></div>
                <div className="pt-4 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm font-mono text-gray-400 uppercase tracking-widest">
                    <p dir="ltr">© 2026 Assad Allah Alebrahim</p>
                    <p>{isAr ? t("contact.designedIn") : "Designed in Damascus"}</p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
