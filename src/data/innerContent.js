// Bilingual content for the simplified home and the inner views.
// Arabic: agreed draft wording (Dec 2 review). English: faithful translation of the same.

export const shell = {
  en: {
    back: "Back",
    caseFiles: "Case Files",
    services: "Services",
    about: "About",
    caseFilesIntro: "Real projects, real problems. Pick a file.",
    readCta: "Read the case file",
    closeShort: "Close",
    contents: "Contents",
    fileRead: "File read",
    sectionsWord: "sections",
    minRead: "min read",
    caseFile: "Case file",
    before: "Before",
    after: "After",
    viewCode: "View code",
    tabs: { journey: "Journey", education: "Education & Certs", skills: "Skills", blueprint: "The Blueprint" },
  },
  ar: {
    back: "رجوع",
    caseFiles: "ملفات القضايا",
    services: "الخدمات",
    about: "نبذة عني",
    caseFilesIntro: "مشاريع حقيقية، مشاكل حقيقية. اختر ملفاً.",
    readCta: "اقرأ ملف القضية",
    closeShort: "إغلاق",
    contents: "المحتويات",
    fileRead: "المقروء",
    sectionsWord: "أقسام",
    minRead: "دقائق قراءة",
    caseFile: "ملف القضية",
    before: "قبل",
    after: "بعد",
    viewCode: "عرض الكود",
    tabs: { journey: "المسار", education: "التعليم والشهادات", skills: "المهارات", blueprint: "المخطط" },
  },
};

export const situations = {
  en: {
    label: "01 / How I help",
    statement:
      "I improve and develop businesses. I solve business problems and I speak the dev team's language. And I can deliver a complete project, from A to Z.",
    statementHighlights: ["improve", "solve", "dev team's language", "A to Z"],
    title: "How I help — by where you stand",
    items: [
      { q: "Your POS goes down and sales are lost", a: "I build you a backup system that keeps selling through the outage and syncs every sale back." },
      { q: "Your system is old, undocumented, untested", a: "I re-analyze it from scratch and hand it back documented and tested." },
      { q: "No ready-made solution fits your business", a: "I build you a tailored MVP." },
      { q: "You want to grow online", a: "I lead marketing, automation, and AI agents." },
    ],
  },
  ar: {
    label: "01 / كيف بساعدك",
    statement:
      "بحسّن الشغل وبطوّره. بحلّ مشاكل البزنس وبفهم الفريق البرمجي. وقادر أسلّم مشروع كامل للعميل، من الألف للياء.",
    statementHighlights: ["بحسّن", "بحلّ", "الفريق البرمجي", "من الألف للياء"],
    title: "كيف بساعدك — حسب وضعك",
    items: [
      { q: "نظام الكاشير بيوقّف وبيخسّرك مبيعات", a: "ببنيلك نظام احتياطي يشتغل وقت العطل ويرجّع المبيعات." },
      { q: "عندك نظام قديم بلا توثيق ولا اختبار", a: "بعيد تحليله من الصفر وبسلّمه موثّق ومختبَر." },
      { q: "ما في حل جاهز بيغطي شغلك", a: "ببنيلك MVP على قياسك." },
      { q: "بدك تكبّر شغلك أونلاين", a: "بقود التسويق والأتمتة وAI agents." },
    ],
  },
};

export const workHome = {
  en: {
    label: "02 / Selected Work",
    title: "Real projects, real problems",
    intro: "Products I founded, and client work behind them. Every card opens its case file.",
    productsTitle: "My products",
    clientsTitle: "Client work",
    allCases: "All case files",
  },
  ar: {
    label: "02 / أعمال مختارة",
    title: "مشاريع حقيقية، مشاكل حقيقية",
    intro: "منتجات أسستها، وشغل عملاء وراءها. كل بطاقة تفتح ملف قضيتها.",
    productsTitle: "منتجاتي",
    clientsTitle: "شغل مع عملاء",
    allCases: "كل ملفات القضايا",
  },
};

export const trust = {
  en: {
    label: "03 / Proof",
    title: "Why trust me",
    items: [
      "Systems running today at real businesses: two supermarkets and a clinic.",
      "Cross-sector experience: telecom, government, restaurants and retail, marketing.",
      "Certified in AI and LangGraph — applied in real products.",
    ],
  },
  ar: {
    label: "03 / الإثبات",
    title: "ليش تثق فيي",
    items: [
      "أنظمة شغالة لليوم عند عملاء حقيقيين: سوبرماركتان وعيادة.",
      "خبرة عبر قطاعات: اتصالات، حكومة، مطاعم وتجزئة، تسويق.",
      "شهادات موثقة بالـ AI وLangGraph — مطبّقة بمنتجات حقيقية.",
    ],
  },
};

export const servicesContent = {
  en: {
    intro: "Business analysis, full system builds, and growth — for owners who want a system that actually works.",
    helpTitle: "How I can help",
    help: [
      "If your POS freezes or goes down: a phone app that keeps selling through the outage and syncs every sale back.",
      "If your system is old, undocumented and untested: full re-analysis from scratch, a story map and SRS, then testing.",
      "If no ready-made product fits: a tailored MVP (store + POS, clinics, car repair).",
      "If paperwork slows you down: digitization and purpose-built transaction systems.",
      "If your online presence is weak: marketing leadership, automation and AI agents.",
    ],
    valueTitle: "Real value, by example",
    value: [
      "Supermarket sales no longer vanish when the POS goes down — the app records them and syncs them back.",
      "Debts are tracked instead of paper and memory.",
      "Expiry dates are watched before stock is lost.",
    ],
    phasesTitle: "How a project runs",
    phases: ["Analysis", "Design", "Build", "Launch", "Support"],
    packages: "Packages by scope of work — no prices on the site; pricing is a conversation.",
    aiTitle: "Why AI doesn't replace me",
    aiKey: "AI is a tool in my hand, not my replacement.",
    aiBody:
      "I decide what must be built and why. I use AI tools and LangGraph-built agents to deliver faster — VocabMaster is a live example: five months to a full MVP built with AI agents.",
    listTitle: "What you get",
    list: [
      "Business analysis, SRS writing, story mapping",
      "Rescuing stuck systems and reverse engineering",
      "Product ownership and full project delivery",
      "Testing and QA",
      "POS, retail and restaurant systems",
      "Automation and AI agents",
      "Websites and web apps",
      "ERPNext consulting and implementation",
      "Local representation for a global POS company in Syria",
    ],
    outcomes: [
      { title: "You know exactly what you are getting", text: "Your needs written down as an SRS and story maps." },
      { title: "A stuck project moves again", text: "Stuck systems rescued, analyzed again and reverse engineered." },
      { title: "A complete system, from idea to running", text: "Product ownership and full project delivery: POS, retail and restaurant systems, websites and web apps, ERPNext, automation and AI agents." },
      { title: "Quality you can rely on", text: "Testing and QA." },
    ],
    outcomesNote: "Also: local representation for a global POS company in Syria.",
    cta: "Tell me your problem",
    ctaSub: "and we'll find the right solution.",
  },
  ar: {
    intro: "تحليل أعمال، وبناء أنظمة كاملة، ونمو — لأصحاب الأعمال اللي بدّهم نظام يشتغل فعلاً.",
    helpTitle: "كيف بساعد العميل",
    help: [
      "لو نظام الكاشير بيوقّف أو بيعلّق: تطبيق جوال يشتغل وقت التوقف ويرجّع المبيعات على النظام.",
      "لو النظام قديم وبدون توثيق ولا اختبار: إعادة تحليل من الصفر، story map وSRS، واختبار.",
      "لو ما في حل جاهز بيغطي شغلك: MVP مبني على قياسك (متجر + POS، عيادات، ورش سيارات).",
      "لو المعاملات ورقية وبطيئة: رقمنة وأنظمة معاملات متخصصة.",
      "لو الحضور أونلاين ضعيف: فريق تسويق وأتمتة وAI agents.",
    ],
    valueTitle: "قيمة حقيقية بالأمثلة",
    value: [
      "مبيعات السوبرماركت ما عادت تضيع وقت توقف الـ POS — التطبيق يسجّلها ويعيدها على النظام.",
      "الديون صارت مسجّلة ومتابَعة بدل الورق والذاكرة.",
      "تواريخ الصلاحية صارت متابَعة قبل ما تخسر بضاعة.",
    ],
    phasesTitle: "كيف بيمرّ المشروع",
    phases: ["التحليل", "التصميم", "البناء", "الإطلاق", "الدعم"],
    packages: "باقات حسب نطاق الشغل — بدون أسعار على الموقع؛ السعر بينحكى بالحوار.",
    aiTitle: "ليش الـ AI ما بيحل محلي",
    aiKey: "الـ AI أداة بإيدي، مو بديل عني.",
    aiBody:
      "أنا اللي بقرر شو لازم ينبني وليش. وبستخدم أدوات AI وagents مبنية بـ LangGraph لسلّم أسرع — VocabMaster مثال حي: خمسة أشهر شغل على MVP كامل بالـ AI agents.",
    listTitle: "شو بتاخد",
    list: [
      "تحليل الأعمال وكتابة SRS وبناء story maps",
      "إعادة تحليل الأنظمة المتعثرة والهندسة العكسية",
      "قيادة المنتج وتسليم مشروع كامل من الألف للياء",
      "الاختبار وضمان الجودة",
      "أنظمة POS والتجزئة والمطاعم",
      "الأتمتة وAI agents",
      "المواقع وتطبيقات الويب",
      "استشارات ERPNext وتنفيذه",
      "تمثيل محلي لشركة POS عالمية في سوريا",
    ],
    outcomes: [
      { title: "بتعرف بالضبط شو رح تاخد", text: "احتياجاتك مكتوبة بوثيقة SRS وstory maps." },
      { title: "المشروع المتعثر بيرجع يمشي", text: "إعادة تحليل الأنظمة المتعثرة والهندسة العكسية." },
      { title: "نظام كامل من الفكرة للتشغيل", text: "قيادة المنتج وتسليم مشروع كامل: أنظمة POS والتجزئة والمطاعم، المواقع وتطبيقات الويب، ERPNext، الأتمتة وAI agents." },
      { title: "جودة بتقدر تعتمد عليها", text: "الاختبار وضمان الجودة." },
    ],
    outcomesNote: "وكمان: تمثيل محلي لشركة POS عالمية في سوريا.",
    cta: "احكيلي عن مشكلتك",
    ctaSub: "وبنشوف شو أنسب حل.",
  },
};
