// Fixed catalogue of things the assistant may offer as buttons. The model only names an id;
// everything here (links, files, targets) is written by hand, so it cannot invent a destination.
const base = () => import.meta.env.BASE_URL || "/";
const nav = (kind, id) => () => window.dispatchEvent(new CustomEvent("assistant-nav", { detail: { kind, id } }));
const file = (path) => () => { const a = document.createElement("a"); a.href = base() + path; a.target = "_blank"; a.rel = "noopener"; a.click(); };
const link = (href) => () => { window.open(href, "_blank", "noopener"); };

const A = (en, ar, run, icon) => ({ label: { en, ar }, run, icon });

export const ACTIONS = {
  nav_work: A("Go to his work", "اذهب إلى أعماله", nav("section", "work"), "↓"),
  nav_cases: A("Open case studies", "افتح دراسات الحالة", nav("view", "cases"), "↗"),
  nav_services: A("See services", "شوف الخدمات", nav("view", "services"), "↗"),
  nav_about: A("About him", "عنه", nav("view", "about"), "↗"),
  nav_book: A("Book a call", "احجز مكالمة", nav("section", "book"), "◷"),
  link_book: A("Pick a time (Cal.com)", "اختر موعداً (Cal.com)", link("https://cal.com/assad-allah/intro-call"), "◷"),
  nav_contact: A("Contact page", "صفحة التواصل", nav("view", "contact"), "↗"),
  case_governorate: A("Case: Damascus Governorate", "حالة: محافظة دمشق", nav("case", "governorate"), "↗"),
  case_wafa: A("Case: WAFA Telecom", "حالة: وفا للاتصالات", nav("case", "wafa"), "↗"),
  case_bayvero: A("Case: Bayvero", "حالة: Bayvero", nav("case", "bayvero"), "↗"),
  "case_backup-pos": A("Case: Backup POS", "حالة: Backup POS", nav("case", "backup-pos"), "↗"),
  case_vocabmaster: A("Case: VocabMaster", "حالة: VocabMaster", nav("case", "vocabmaster"), "↗"),
  case_sheikh: A("Case: Sheikh Al Jabal", "حالة: شيخ الجبل", nav("case", "sheikh"), "↗"),
  case_clinics: A("Case: Clinic SaaS", "حالة: نظام العيادات", nav("case", "clinics"), "↗"),
  "case_divpos-rescue": A("Case: Restaurant POS rescue", "حالة: إنقاذ نظام مطعم", nav("case", "divpos-rescue"), "↗"),
  case_marketing: A("Case: Digital marketing", "حالة: التسويق الرقمي", nav("case", "marketing"), "↗"),
  case_neonradar: A("Case: NeonRadar", "حالة: NeonRadar", nav("case", "neonradar"), "↗"),
  file_cv: A("Download CV (PDF)", "حمّل السيرة الذاتية", file("Assad_Allah_CV.pdf"), "⬇"),
  file_prodaio_srs: A("Prodaio SRS (PDF)", "Prodaio SRS (PDF)", file("documents/Prodaio_SRS.pdf"), "⬇"),
  file_wafa_frs: A("WAFA e-Care FRS (PDF)", "WAFA e-Care FRS (PDF)", file("documents/Wafa_ECare_FRS.pdf"), "⬇"),
  file_wafa_hld: A("New SIM architecture HLD (PDF)", "New SIM HLD (PDF)", file("documents/Wafa_SIM_HLD_V3.pdf"), "⬇"),
  file_divpos_docs: A("DIVPOS docs (PDF)", "DIVPOS docs (PDF)", file("documents/Cogent_DIVPOS_Docs.pdf"), "⬇"),
  file_market_analysis: A("Market analysis (PDF)", "تحليل السوق (PDF)", file("documents/Marketing_Analysis.pdf"), "⬇"),
  file_prodaio_proposal: A("Prodaio proposal (PDF)", "Prodaio proposal (PDF)", file("documents/Prodaio_Proposal.pdf"), "⬇"),
  link_email: A("Email him", "راسله بالبريد", link("mailto:contact@asad-allah.com"), "@"),
  link_whatsapp: A("WhatsApp him", "راسله واتساب", link("https://wa.me/963992397741"), "↗"),
  link_linkedin: A("LinkedIn", "LinkedIn", link("https://linkedin.com/in/assad-allah-alebrahim"), "in"),
};

// The reply ends with [[SRC: x]] and optionally [[ACTIONS: a,b]]. Strip them (also half-typed while streaming).
export function parseReply(raw) {
  let text = raw;
  const cut = text.indexOf("[[");
  const tail = cut >= 0 ? text.slice(cut) : "";
  if (cut >= 0) text = text.slice(0, cut);
  else if (/\[$/.test(text)) text = text.slice(0, -1);
  const a = tail.match(/\[\[ACTIONS:\s*([^\]]*)\]\]/i);
  const s = tail.match(/\[\[SRC:\s*([^\]]*)\]\]/i);
  const ids = a ? [...new Set(a[1].split(",").map((x) => x.trim().replace(/^case-/, "case_")).filter((x) => ACTIONS[x]))].slice(0, 4) : [];
  const src = s ? s[1].trim() : "";
  const m = src.match(/^case-([a-z-]+)$/);
  if (m && ACTIONS["case_" + m[1]] && !ids.includes("case_" + m[1])) ids.unshift("case_" + m[1]);   // the cited case file always gets its button
  return { text: text.trim(), actions: ids.slice(0, 4), src };
}
