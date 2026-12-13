// Arabic case files. Cases 1-3 reuse the approved published dictionary verbatim (no re-translation).
// Cases 4-10: the agreed Dec 2 draft wording, placeholders filled only from the owner's own words.
import arDict from "../i18n/ar";

const existing = arDict.caseStudies.cases;

const wrap = (c, extra) => ({
  ...extra,
  statusTone: extra.statusTone || "dark",
  title: c.title,
  summary: c.summary,
  highlight: c.highlight,
  tags: c.tags,
  sections: c.sections.map((s) => ({ label: s.label, heading: s.heading, blocks: s.blocks })),
});

const first3 = [
  wrap(existing.governorate, {
    id: "governorate", no: "01", status: existing.governorate.status,
    transform: { before: "نظام حرج بلا سورس كود ولا توثيق", after: "نظام جديد موثّق، بصفر توقف" },
    diagram: "migration",
  }),
  wrap(existing.wafa, {
    id: "wafa", no: "02", status: existing.wafa.status,
    transform: { before: "خدمة يدوية وفريق دعم مرهق", after: "60% تدخل أقل، وتسجيل عملاء 24/7" },
    diagram: "kiosk",
  }),
  wrap(existing.bayvero, {
    id: "bayvero", no: "03", status: existing.bayvero.status, statusTone: "yellow",
    transform: { before: "26 نقرة وتدفق لا يطابق الواقع", after: "14 نقرة و90% دقة مطابقة" },
    diagram: "clicks",
  }),
];

const rest = [
  {
    id: "backup-pos",
    no: "04",
    status: "MVP شغّال",
    title: "Backup POS — نظام احتياطي لنقاط البيع",
    summary: "تطبيق جوال يشيل البيع وقت توقف نظام الكاشير ويرجّع المبيعات أول ما يرجع النظام.",
    highlight: "البيع ما بيوقّف",
    tags: ["مؤسس ومطوّر", "Flutter", "Offline-First", "تجزئة"],
    image: "images/backup_pos_showcase.png",
    link: "https://github.com/Asad-allah/Backup_POS",
    transform: { before: "توقف الكاشير = مبيعات ضايعة بلا سجل", after: "بيع مستمر أوفلاين ومزامنة ترجع للنظام" },
    diagram: "sync",
    sections: [
      {
        label: "المشكلة والهدف",
        heading: "توقف نص ساعة = مبيعات ضايعة بلا سجل",
        blocks: [
          { p: "سوبرماركتان كانتا تخسران مبيعات كلما توقف نظام الكاشير أو علِق. الهدف: بيع مستمر وقت العطل، وبيانات ترجع للنظام بلا ضياع." },
        ],
      },
      {
        label: "دوري",
        heading: "مؤسس ومطوّر — من الفكرة للتشغيل",
        blocks: [{ p: "بنيت الـ MVP كتطبيق جوال، وتابعت تطويره مع الاستخدام الحقيقي." }],
      },
      {
        label: "الاكتشاف والتحليل",
        heading: "من مشكلة العطل لنظام يومي كامل",
        blocks: [
          { li: "النواة: تسجيل عمليات البيع وقت التوقف وإعادتها على النظام أول ما يرجع." },
          { li: "مع الاستخدام توسّع: إدارة ديون، رسائل واتساب للزبائن، متابعة تواريخ الصلاحية." },
        ],
      },
      {
        label: "الحل والتنفيذ",
        heading: "تطبيق صار بديل الكاشير المكتبي",
        blocks: [
          { p: "التطبيق صار يُستخدم **بدل نظام الكاشير المكتبي** المحلي لسهولته — وشغّال من وقتها لليوم." },
        ],
      },
      {
        label: "الأثر والأرقام",
        heading: "شغّال عند سوبرماركتين لليوم",
        blocks: [
          { p: "المبيعات وقت العطل صارت **تُسجَّل وترجع للنظام** بدل ما تضيع." },
          { p: "سوبرماركتان تعتمدانه — من يوم انطلق لليوم." },
        ],
      },
    ],
  },
  {
    id: "vocabmaster",
    no: "05",
    status: "MVP",
    title: "VocabMaster — منصة تعلم لغات بالذكاء الاصطناعي",
    summary: "منصة تعلم لغات مع spaced repetition وصفوف فيديو مباشرة — مبنية بـ AI agents.",
    highlight: "MVP كامل بـ 5 أشهر، بفريق AI agents",
    tags: ["مؤسس ومطوّر", "LangGraph", "Django", "React", "Flutter"],
    image: "images/vocab_showcase.webp",
    link: "https://github.com/Asad-allah/vocab-web",
    transform: { before: "فكرة منصة تعلم لغات", after: "MVP كامل بناه فريق من خمسة AI agents" },
    sections: [
      {
        label: "المشكلة والهدف",
        heading: "منصة تعلم لغات بالذكاء الاصطناعي",
        blocks: [
          { p: "الهدف: منصة تعلم لغات تجمع **spaced repetition** مع **صفوف فيديو مباشرة** — مبنية من الألف للياء بـ AI agents." },
        ],
      },
      {
        label: "دوري",
        heading: "مؤسس ومطوّر",
        blocks: [
          { p: "بنيت المنصة من التصوّر للتنفيذ، بإدارة **AI agents مبنية بـ LangGraph** كفريق بناء." },
        ],
      },
      {
        label: "الاكتشاف والتحليل",
        heading: "منصة مبنية بالوكلاء",
        blocks: [
          { li: "خمسة أشهر شغل على MVP كامل." },
          { li: "AI agents مبنية بـ LangGraph كجزء من البناء." },
          { li: "الستاك: Django وReact وFlutter وLangGraph." },
        ],
      },
      {
        label: "الحل والتنفيذ",
        heading: "Spaced repetition وصفوف مباشرة",
        blocks: [
          { p: "منصة تعلم لغات بالـ AI مع spaced repetition وصفوف فيديو مباشرة — تحديد نطاق وبناء من البداية للنهاية." },
        ],
      },
      {
        label: "الأثر والأرقام",
        heading: "دليل إن الـ AI agents بتسلّم",
        blocks: [
          { p: "خمسة أشهر أنتجت **MVP كاملاً** — بفريق AI agents يديره شخص واحد." },
        ],
      },
    ],
  },
  {
    id: "sheikh",
    no: "06",
    status: "MVP قيد التطوير",
    statusTone: "yellow",
    title: "Sheikh Al Jabal — متجر إلكتروني ونقاط بيع",
    summary: "موديل جديد بالسوق بلا حل جاهز — متجر إلكتروني وPOS بنفس النظام.",
    highlight: "متجر + POS بنظام واحد",
    tags: ["مؤسس ومطوّر", "Flutter", "Supabase", "تجزئة"],
    image: "images/tstore_showcase.png",
    transform: { before: "موديل سوق ما إله حل جاهز", after: "جناح تجزئة على القياس، MVP قيد التطوير" },
    sections: [
      {
        label: "المشكلة والهدف",
        heading: "موديل جديد ما إله حل جاهز",
        blocks: [
          { p: "موديل جديد بالسوق، وما في حل جاهز بيغطي كل احتياجاته: **متجر إلكتروني ونقاط بيع بنفس النظام**." },
        ],
      },
      {
        label: "دوري",
        heading: "مؤسس ومطوّر",
        blocks: [{ p: "أربعة أشهر تطوير للـ MVP." }],
      },
      {
        label: "الاكتشاف والتحليل",
        heading: "جناح تجزئة متكامل",
        blocks: [
          { li: "POS يشتغل offline لموظفي المتجر." },
          { li: "لوحة تحكم إدارية real-time." },
          { li: "تطبيق زبائن ببحث دلالي عن المنتجات." },
          { li: "الستاك: Flutter وSupabase." },
        ],
      },
      {
        label: "الحل والتنفيذ",
        heading: "مجموعة إدارة تجزئة على القياس",
        blocks: [
          { p: "مجموعة متكاملة لإدارة عمليات البيع بالتجزئة: POS أوفلاين للموظفين، لوحة إدارية فورية، وتطبيق زبائن ببحث دلالي." },
        ],
      },
      {
        label: "الأثر والأرقام",
        heading: "قيد التطوير",
        blocks: [{ p: "الـ MVP **لم يكتمل بعد** — أربعة أشهر شغل لليوم." }],
      },
    ],
  },
  {
    id: "clinics",
    no: "07",
    status: "MVP — عيادة تعتمده",
    title: "منصة عيادات SaaS متعددة المستأجرين",
    summary: "نظام SaaS متعدد العيادات للإدارة والحجوزات — عيادة تعتمد حجوزاتها عليه فعلياً.",
    highlight: "عيادة تعتمده اليوم",
    tags: ["مؤسس ومطوّر", "Multi-tenant SaaS", "حجوزات", "صحة"],
    transform: { before: "حجوزات العيادة يدوية", after: "عيادة تعتمد حجوزاتها على النظام" },
    sections: [
      {
        label: "المشكلة والهدف",
        heading: "إدارة عيادات وحجوزات بنظام واحد",
        blocks: [
          { p: "الهدف: نظام **SaaS متعدد المستأجرين** لإدارة العيادات وحجوزاتها — نظام واحد يخدم أكثر من عيادة." },
        ],
      },
      {
        label: "دوري",
        heading: "مؤسس ومطوّر",
        blocks: [{ p: "بنيت الـ MVP لنظام multi-tenant." }],
      },
      {
        label: "الاكتشاف والتحليل",
        heading: "إدارة عيادات وحجوزات",
        blocks: [
          { li: "بنية multi-tenant تخدم أكثر من عيادة بنفس النظام." },
          { li: "وحدة حجوزات مستخدمة فعلياً." },
        ],
      },
      {
        label: "الحل والتنفيذ",
        heading: "MVP شغّال",
        blocks: [{ p: "MVP لإدارة العيادات والحجوزات — وعم يكبر." }],
      },
      {
        label: "الأثر والأرقام",
        heading: "عيادة وحدة تعتمده فعلياً",
        blocks: [
          { p: "**عيادة واحدة تعتمد النظام حالياً** — لوحدة الحجوزات." },
        ],
      },
    ],
  },
  {
    id: "divpos-rescue",
    no: "08",
    status: "منجزة",
    title: "إنقاذ نظام POS للمطاعم من الفوضى",
    summary: "نظام عمره سنتان بلا توثيق ولا اختبار — إعادة تحليل من الصفر، story map وSRS واختبار.",
    highlight: "من الفوضى لنظام قابل للتسليم",
    tags: ["Business Analyst", "Story Mapping", "SRS", "QA"],
    transform: { before: "سنتان بلا توثيق ولا اختبار", after: "Story map وSRS ونظام مختبَر" },
    sections: [
      {
        label: "المشكلة والهدف",
        heading: "سنتان تطوير بلا تحليل",
        blocks: [
          { p: "نظام POS للمطاعم عمره سنتان من التطوير: غير موثّق وغير مختبَر، وشغل متراكم بلا تحليل. (شركة برمجيات — بدون تسمية)" },
        ],
      },
      {
        label: "دوري",
        heading: "محلل أعمال",
        blocks: [{ p: "مهمتي: إعادة النظام لسكة قابلة للتسليم." }],
      },
      {
        label: "الاكتشاف والتحليل",
        heading: "إعادة تحليل من الصفر",
        blocks: [
          { li: "إعادة تحليل كاملة للنظام." },
          { li: "بناء story map." },
          { li: "كتابة SRS." },
        ],
      },
      {
        label: "الحل والتنفيذ",
        heading: "اختبار النظام",
        blocks: [{ p: "اختبار منهجي للنظام بعد التوثيق." }],
      },
      {
        label: "الأثر والأرقام",
        heading: "رجع على سكة التسليم",
        blocks: [
          { p: "سنتان من الشغل المبعثر صاروا **نظاماً موثّقاً ومختبَراً** يقدر الفريق يسلّم منه." },
        ],
      },
    ],
  },
  {
    id: "marketing",
    no: "09",
    status: "منجزة",
    title: "قيادة تسويق رقمي لثلاثة أعمال",
    summary: "قيادة 3 مصممين ومدير حسابات لرفع الحضور أونلاين، بـ AI agents وأتمتة.",
    highlight: "3 أعمال، فريق واحد مدعوم بالـ AI",
    tags: ["قيادة تسويق", "AI Agents", "أتمتة", "قيادة فريق"],
    transform: { before: "حضور أونلاين ضعيف", after: "3 أعمال بتكبر أونلاين بقيادة فريق وأتمتة" },
    sections: [
      {
        label: "المشكلة والهدف",
        heading: "حضور أونلاين ضعيف",
        blocks: [{ p: "ثلاثة أعمال تحتاج حضوراً أقوى أونلاين. (بدون تسمية)" }],
      },
      {
        label: "دوري",
        heading: "قائد التسويق",
        blocks: [{ p: "بعد دراسة التسويق، قدت الفريق والأدوات." }],
      },
      {
        label: "الاكتشاف والتحليل",
        heading: "فريق وأتمتة",
        blocks: [
          { li: "قيادة 3 مصممين ومدير حسابات." },
          { li: "استخدام AI agents وأتمتة تدفقات العمل." },
        ],
      },
      {
        label: "الحل والتنفيذ",
        heading: "حضور يُدار بفريق مدعوم بالـ AI",
        blocks: [
          { p: "إدارة الحضور أونلاين يومياً عبر AI agents وأتمتة تدفقات العمل، بقيادتي للفريق." },
        ],
      },
      {
        label: "الأثر والأرقام",
        heading: "ثلاثة أعمال بحضور أقوى",
        blocks: [
          { p: "الحضور أونلاين لـ **ثلاثة أعمال** ارتفع بقيادة فريق واحد." },
        ],
      },
    ],
  },
  {
    id: "neonradar",
    no: "10",
    status: "مساهمة مفتوحة المصدر",
    title: "NeonRadar — منصة تحقيق رسومية لمكافحة غسيل الأموال",
    summary: "منصة تحقيق مفتوحة المصدر مبنية على الرسوم البيانية لمكافحة غسيل الأموال — ساهمت فيها خلال تدريبي مع Robotat Technologies.",
    highlight: "مفتوحة المصدر، فريق الإصدار الأول",
    tags: ["مساهم", "Neo4j", "Python", "مفتوح المصدر"],
    image: "images/neonradar_showcase.png",
    link: "https://github.com/Robotat-Technologies/neon-radar",
    transform: { before: "تحقيقات AML عبر سجلات عامة مبعثرة", after: "رسوم ملكية وكشف أنماط قابل للتفسير" },
    sections: [
      {
        label: "المشكلة والهدف",
        heading: "التحقيق بغسيل الأموال يحتاج أدوات رسومية",
        blocks: [
          { p: "منصة تحقيق مفتوحة المصدر لعمل **مكافحة غسيل الأموال**، مبنية على Neo4j." },
        ],
      },
      {
        label: "دوري",
        heading: "مساهم بفريق الإصدار الأول",
        blocks: [
          { p: "عضو في فريق الإصدار الأول، ساهمت خلال تدريبي مع **Robotat Technologies**." },
        ],
      },
      {
        label: "الاكتشاف والتحليل",
        heading: "من السجلات العامة للأنماط",
        blocks: [
          { li: "رسوم بيانية للملكيات من سجلات عامة." },
          { li: "كشف أنماط لأساليب غسيل الأموال الموثقة." },
          { li: "واجهة استكشاف مع تنبيهات قابلة للتفسير." },
        ],
      },
      {
        label: "الحل والتنفيذ",
        heading: "مفتوح المصدر، على العلن",
        blocks: [{ p: "المنصة عامة ومفتوحة المصدر — الكود على GitHub." }],
      },
      {
        label: "الأثر والأرقام",
        heading: "إصدار أول، بمساهمة",
        blocks: [{ p: "مساهمة في **الإصدار الأول** لمنصة تحقيق شغالة." }],
      },
    ],
  },
  {
    id: "education",
    no: "11",
    status: "قيد التطوير",
    statusTone: "yellow",
    title: "منصة تعليمية سورية — قيد التطوير",
    summary: "منصة تعليمية للسوق السوري، لسا عم تنبني. دوري: تحليل وتصميم وظيفي واختبار.",
    highlight: "تحليل وتصميم وظيفي واختبار",
    tags: ["Business Analyst", "Functional Design", "QA", "تعليم", "سوريا"],
    transform: { before: "فكرة منصة تعليمية سورية", after: "تصميم وظيفي وبناء مختبَر عليه" },
    sections: [
      {
        label: "المشكلة والهدف",
        heading: "منصة تعليمية للسوق السوري، من الصفر",
        blocks: [
          { p: "المنصة عم تنبني للسوق السوري ولسا مو مطلقة. دوري فيها محلل: التصميم الوظيفي أولاً، والبناء ينختبر على أساس هذا التصميم." },
        ],
      },
      {
        label: "دوري",
        heading: "تحليل أعمال وتصميم وظيفي واختبار",
        blocks: [
          { p: "أحدد شو لازم تعمل المنصة، وأحوّله لتصميم وظيفي يقدر المطوّر يبني عليه، وأختبر النتيجة على أساسه." },
        ],
      },
      {
        label: "الحالة",
        heading: "قيد التطوير",
        blocks: [
          { p: "لسا قيد التطوير. المشكلة والنطاق وشو تغيّر بينكتبوا هون أول ما يطلع الإصدار الأول." },
        ],
      },
    ],
  },
];

export const caseFilesAr = [...first3, ...rest];
