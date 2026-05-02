// Mock data for Amr Ashraf portfolio. Replace with backend later.

export const profile = {
  name: { en: "Amr Ashraf", ar: "عمرو أشرف" },
  fullName: { en: "Amr Ashraf Ahmed Abdelaziz", ar: "عمرو أشرف أحمد عبدالعزيز" },
  title: {
    en: "Financial Accountant · UI/UX Enthusiast · Frontend Tinkerer",
    ar: "محاسب مالي · مهتم بتصميم الواجهات · مطور واجهات أمامية",
  },
  shortBio: {
    en: "Detail-oriented Financial Accountant with hands-on experience in cost analysis, inventory control and ZATCA-compliant VAT reporting — and a curious mind for design and code.",
    ar: "محاسب مالي يهتم بالتفاصيل، خبرة في تحليل التكاليف ومراقبة المخزون وإعداد تقارير ضريبة القيمة المضافة وفق هيئة الزكاة والضريبة، مع شغف بالتصميم والبرمجة.",
  },
  location: { en: "Jeddah, Saudi Arabia", ar: "جدة، المملكة العربية السعودية" },
  nationality: { en: "Egyptian", ar: "مصري" },
  email: "amrashraf631@gmail.com",
  phone: "+966 569621221",
  whatsapp: "+966569621221",
  linkedin: "https://linkedin.com/in/amr-ashraf-450901155",
  cvUrl: "https://customer-assets.emergentagent.com/job_13311bd9-ebf4-4c1e-b73c-aa7f2bfe9a04/artifacts/pe5pogxu_cv-en-amr-1%20%281%29.pdf",
  yearsExperience: 2,
};

export const aboutText = {
  en: [
    "I'm Amr — a Financial Accountant based in Jeddah with a Bachelor of Commerce (Accounting) from Mansoura University. I work daily with accounting systems like Daftra, Qoyod, Rawa, Wafiq and Phenix, and I genuinely enjoy turning messy numbers into reports a manager can read in 30 seconds.",
    "On the side, I tinker with UI/UX design and frontend development — building clean, useful interfaces is just another form of structuring information, which is exactly what accounting taught me to love.",
  ],
  ar: [
    "أنا عمرو — محاسب مالي مقيم في جدة، حاصل على بكالوريوس التجارة (محاسبة) من جامعة المنصورة. أعمل يوميًا على أنظمة محاسبية مثل دفترة وقيود وراوة ووافق وفينيكس، وأستمتع بتحويل الأرقام المبعثرة إلى تقارير يقرأها المدير في ثلاثين ثانية.",
    "بجانب المحاسبة، أتعلم تصميم واجهات المستخدم وتطوير الواجهات الأمامية — لأن بناء واجهات نظيفة ومفيدة هو في النهاية شكل آخر من تنظيم المعلومات، وهو ما علمتني المحاسبة أن أحبه.",
  ],
};

export const stats = [
  { value: "2+", label: { en: "Years in Accounting", ar: "سنوات في المحاسبة" } },
  { value: "5", label: { en: "Accounting Systems", ar: "أنظمة محاسبية" } },
  { value: "20+", label: { en: "Accounts Built", ar: "حسابات تم إنشاؤها" } },
  { value: "100%", label: { en: "ZATCA Compliance", ar: "التزام بالزكاة" } },
];

export const skills = {
  accounting: {
    title: { en: "Accounting", ar: "المحاسبة" },
    items: [
      { name: { en: "Financial Reporting & Analysis", ar: "التقارير والتحليل المالي" }, level: 92 },
      { name: { en: "Cost Accounting & Inventory", ar: "محاسبة التكاليف والمخزون" }, level: 88 },
      { name: { en: "VAT Reporting (ZATCA)", ar: "إقرارات الزكاة والضريبة" }, level: 90 },
      { name: { en: "Financial Statements", ar: "إعداد القوائم المالية" }, level: 85 },
      { name: { en: "Contracting Accounting", ar: "محاسبة المقاولات" }, level: 78 },
    ],
  },
  frontend: {
    title: { en: "Frontend", ar: "الواجهات الأمامية" },
    items: [
      { name: { en: "HTML5 & Semantic Markup", ar: "HTML5 ووسوم دلالية" }, level: 80 },
      { name: { en: "CSS3 & Responsive Layouts", ar: "CSS3 وتصاميم متجاوبة" }, level: 75 },
      { name: { en: "JavaScript Fundamentals", ar: "أساسيات جافاسكريبت" }, level: 70 },
      { name: { en: "Tailwind CSS", ar: "تيلويند" }, level: 68 },
      { name: { en: "React (Learning)", ar: "رياكت (قيد التعلم)" }, level: 50 },
    ],
  },
  design: {
    title: { en: "Design", ar: "التصميم" },
    items: [
      { name: { en: "UI / UX Principles", ar: "مبادئ تصميم الواجهات" }, level: 72 },
      { name: { en: "Wireframing & Prototyping", ar: "النماذج الأولية" }, level: 70 },
      { name: { en: "Figma", ar: "فيجما" }, level: 65 },
      { name: { en: "Color & Typography", ar: "الألوان والطباعة" }, level: 75 },
    ],
  },
  tools: {
    title: { en: "Tools & Software", ar: "الأدوات والبرامج" },
    items: [
      { name: { en: "Daftra", ar: "دفترة" }, level: 95 },
      { name: { en: "Qoyod", ar: "قيود" }, level: 90 },
      { name: { en: "Rawa", ar: "راوة" }, level: 85 },
      { name: { en: "Wafiq", ar: "وافق" }, level: 82 },
      { name: { en: "Phenix", ar: "فينيكس" }, level: 80 },
      { name: { en: "Microsoft Excel (Advanced)", ar: "إكسل (متقدم)" }, level: 92 },
      { name: { en: "Oracle ERP (Intro)", ar: "أوراكل ERP (مقدمة)" }, level: 55 },
      { name: { en: "Peachtree (Intro)", ar: "بيتش تري (مقدمة)" }, level: 55 },
    ],
  },
};

export const experiences = [
  {
    id: "exp-1",
    company: { en: "Modern Supplies & Construction for General Contracting Est.", ar: "مؤسسة الإمدادات الحديثة والبناء للمقاولات العامة" },
    role: { en: "Financial Accountant", ar: "محاسب مالي" },
    location: { en: "Saudi Arabia", ar: "المملكة العربية السعودية" },
    duration: { en: "April 2025 — Present", ar: "أبريل 2025 — حتى الآن" },
    current: true,
    bullets: {
      en: [
        "Implemented Daftra Accounting System, improving organisation and reporting efficiency.",
        "Recorded daily transactions: sales, purchases, expenses and cash receipts.",
        "Managed customer & supplier accounts and ran regular reconciliations.",
        "Prepared revenue, expense and periodic financial reports for management.",
        "Participated in pricing analysis and profit-margin calculations.",
        "Coordinated with production to link manufacturing stages to cost accounting.",
      ],
      ar: [
        "تطبيق نظام دفترة المحاسبي وتحسين تنظيم الحسابات وكفاءة التقارير.",
        "تسجيل القيود اليومية للمبيعات والمشتريات والمصروفات والمقبوضات.",
        "إدارة حسابات العملاء والموردين وإجراء المطابقات الدورية.",
        "إعداد تقارير الإيرادات والمصروفات والتقارير المالية للإدارة.",
        "المشاركة في تحليل التسعير وحساب هوامش الربح.",
        "التنسيق مع الإنتاج لربط مراحل التصنيع بمحاسبة التكاليف.",
      ],
    },
  },
  {
    id: "exp-2",
    company: { en: "Masafi Bottled Drinking Water Company", ar: "شركة مسافي لمياه الشرب المعبأة" },
    role: { en: "Financial Accountant", ar: "محاسب مالي" },
    location: { en: "Qassim, Saudi Arabia", ar: "القصيم، المملكة العربية السعودية" },
    duration: { en: "July 2024 — March 2025", ar: "يوليو 2024 — مارس 2025" },
    current: false,
    bullets: {
      en: [
        "Prepared journal entries with high accuracy, reducing accounting errors.",
        "Cleared delayed invoices within one month, improving cash flow.",
        "Expanded the chart of accounts by adding 20+ new accounts.",
        "Performed supplier reconciliations and resolved financial discrepancies.",
        "Improved inventory control procedures and reduced stock variances.",
        "Assisted in VAT reporting and minimised tax-related errors.",
      ],
      ar: [
        "إعداد قيود اليومية بدقة عالية وتقليل الأخطاء المحاسبية.",
        "تسوية الفواتير المتأخرة خلال شهر، مما حسّن التدفق النقدي.",
        "توسيع شجرة الحسابات بإضافة أكثر من 20 حسابًا جديدًا.",
        "إجراء مطابقات الموردين وحل الفروقات المالية.",
        "تحسين إجراءات الرقابة على المخزون وتقليل فروقاته.",
        "المساعدة في إعداد إقرارات الضريبة وتقليل الأخطاء الضريبية.",
      ],
    },
  },
];

export const education = [
  {
    degree: { en: "Bachelor of Commerce — Accounting", ar: "بكالوريوس التجارة — محاسبة" },
    school: { en: "Mansoura University, Egypt", ar: "جامعة المنصورة، مصر" },
    duration: { en: "2017 — 2021", ar: "2017 — 2021" },
  },
];

export const certifications = {
  en: [
    "Financial Accounting & Financial Statements Preparation",
    "Cost Accounting for Industrial Companies",
    "VAT Accounting & Tax Returns",
    "Advanced Microsoft Excel — Financial Analysis & Automation",
    "Introduction to Oracle ERP & Peachtree",
    "Customer & Supplier Balance Follow-up",
    "Contracting Accounting Fundamentals",
  ],
  ar: [
    "المحاسبة المالية وإعداد القوائم المالية",
    "محاسبة التكاليف للشركات الصناعية",
    "محاسبة ضريبة القيمة المضافة والإقرارات الضريبية",
    "إكسل المتقدم — التحليل المالي والأتمتة",
    "مقدمة في أوراكل ERP وبيتش تري",
    "متابعة أرصدة العملاء والموردين",
    "أساسيات محاسبة المقاولات",
  ],
};

export const projects = [
  {
    id: "p1",
    category: "accounting",
    title: { en: "Daftra Implementation — Modern Supplies", ar: "تطبيق دفترة — الإمدادات الحديثة" },
    summary: {
      en: "Migrated a contracting firm from spreadsheets to Daftra, structured the chart of accounts and automated monthly reporting.",
      ar: "نقل شركة مقاولات من جداول البيانات إلى دفترة، وهيكلة شجرة الحسابات وأتمتة التقارير الشهرية.",
    },
    tools: ["Daftra", "Excel", "ZATCA"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
  },
  {
    id: "p2",
    category: "accounting",
    title: { en: "VAT Returns Workflow (ZATCA)", ar: "سير عمل إقرارات ضريبة القيمة المضافة" },
    summary: {
      en: "Designed a repeatable monthly VAT-reporting workflow with reconciliation checklists, reducing tax-filing errors significantly.",
      ar: "تصميم سير عمل شهري متكرر لإقرارات الضريبة مع قوائم مطابقة، مما قلل أخطاء الإقرارات بشكل كبير.",
    },
    tools: ["ZATCA", "Excel", "Qoyod"],
    image: "https://images.pexels.com/photos/7735778/pexels-photo-7735778.jpeg?w=1200",
  },
  {
    id: "p3",
    category: "accounting",
    title: { en: "Cost Analysis Model — Manufacturing", ar: "نموذج تحليل التكاليف — التصنيع" },
    summary: {
      en: "Built an Excel cost model linking cutting, painting, galvanising, installation and packaging stages to job-level profitability.",
      ar: "بناء نموذج تكاليف بإكسل يربط مراحل القص والدهان والجلفنة والتركيب والتغليف بربحية كل مشروع.",
    },
    tools: ["Excel", "Pivot Tables", "Power Query"],
    image: "https://images.unsplash.com/photo-1542744173-05336fcc7ad4?w=1200&q=80",
  },
  {
    id: "p4",
    category: "design",
    title: { en: "Finance Dashboard — UI Concept", ar: "لوحة معلومات مالية — تصميم مفاهيمي" },
    summary: {
      en: "Personal Figma concept for a clean Arabic-first finance dashboard targeting small Saudi businesses.",
      ar: "تصميم شخصي على فيجما للوحة معلومات مالية عربية أولاً موجهة للشركات السعودية الصغيرة.",
    },
    tools: ["Figma", "UI/UX", "RTL"],
    image: "https://images.unsplash.com/photo-1556155092-490a1ba16284?w=1200&q=80",
  },
  {
    id: "p5",
    category: "frontend",
    title: { en: "Personal Portfolio Site", ar: "موقع المحفظة الشخصية" },
    summary: {
      en: "This very portfolio — bilingual (EN/AR), responsive and built as a hands-on frontend exercise.",
      ar: "هذا الموقع نفسه — ثنائي اللغة ومتجاوب، مبني كتمرين عملي على الواجهات الأمامية.",
    },
    tools: ["React", "Tailwind", "Motion"],
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=1200&q=80",
  },
  {
    id: "p6",
    category: "accounting",
    title: { en: "Inventory Control Revamp — Masafi", ar: "تحسين الرقابة على المخزون — مسافي" },
    summary: {
      en: "Redesigned stock-count procedures and reconciliation cadence, materially reducing stock variances.",
      ar: "إعادة تصميم إجراءات الجرد ومطابقة المخزون، مما خفض الفروقات بشكل ملموس.",
    },
    tools: ["Excel", "Internal Controls"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
  },
];

export const services = [
  {
    id: "s1",
    iconKey: "calculator",
    title: { en: "Accounting Systems Setup", ar: "تأسيس الأنظمة المحاسبية" },
    description: {
      en: "Implementing and configuring Daftra, Qoyod, Rawa, Wafiq or Phenix for SMEs — from chart of accounts to monthly reporting.",
      ar: "تطبيق وإعداد دفترة وقيود وراوة ووافق وفينيكس للشركات الصغيرة — من شجرة الحسابات إلى التقارير الشهرية.",
    },
  },
  {
    id: "s2",
    iconKey: "fileSpreadsheet",
    title: { en: "VAT & ZATCA Compliance", ar: "الامتثال لضريبة القيمة المضافة وزاتكا" },
    description: {
      en: "Monthly/quarterly VAT returns, reconciliation checklists and clean documentation that survives any audit.",
      ar: "إقرارات شهرية وربع سنوية ومطابقات وتوثيق نظيف يصمد أمام أي مراجعة.",
    },
  },
  {
    id: "s3",
    iconKey: "trendingUp",
    title: { en: "Financial Reporting & Analysis", ar: "التقارير والتحليل المالي" },
    description: {
      en: "Custom Excel dashboards, cost models and pricing analyses that turn raw entries into decisions.",
      ar: "لوحات إكسل مخصصة ونماذج تكاليف وتحليلات تسعير تحوّل القيود الخام إلى قرارات.",
    },
  },
  {
    id: "s4",
    iconKey: "layoutDashboard",
    title: { en: "UI / UX Design", ar: "تصميم واجهات المستخدم" },
    description: {
      en: "Wireframes and Figma mockups for finance and admin tools — clean, Arabic-friendly, RTL-aware.",
      ar: "مخططات أولية وتصاميم فيجما لأدوات الإدارة والمحاسبة — نظيفة وداعمة للعربية وRTL.",
    },
  },
  {
    id: "s5",
    iconKey: "code2",
    title: { en: "Simple Websites", ar: "مواقع ويب بسيطة" },
    description: {
      en: "Responsive landing pages and small dashboards using HTML, CSS, JavaScript and Tailwind.",
      ar: "صفحات هبوط ولوحات صغيرة متجاوبة باستخدام HTML وCSS وجافاسكريبت وتيلويند.",
    },
  },
  {
    id: "s6",
    iconKey: "graduationCap",
    title: { en: "Excel Training", ar: "تدريب على إكسل" },
    description: {
      en: "Practical sessions on advanced formulas, pivot tables and financial automation tailored to your team.",
      ar: "جلسات عملية على المعادلات المتقدمة والجداول المحورية والأتمتة المالية مخصصة لفريقك.",
    },
  },
];

export const testimonials = [
  {
    id: "t1",
    name: { en: "Operations Manager — Modern Supplies", ar: "مدير العمليات — الإمدادات الحديثة" },
    quote: {
      en: "Amr restructured our chart of accounts in weeks. Monthly reports now land on my desk on the 3rd, every month.",
      ar: "عمرو أعاد هيكلة شجرة حساباتنا خلال أسابيع. التقارير الشهرية تصل مكتبي يوم 3 من كل شهر بدون تأخير.",
    },
  },
  {
    id: "t2",
    name: { en: "Finance Lead — Masafi Water", ar: "مسؤول المالية — مياه مسافي" },
    quote: {
      en: "Tax-filing errors dropped to near zero after Amr standardised our VAT workflow. Detail-oriented and reliable.",
      ar: "أخطاء الإقرارات الضريبية اختفت تقريبًا بعد أن وحّد عمرو إجراءات الضريبة. دقيق وموثوق.",
    },
  },
];
