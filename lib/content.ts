export type Lang = "en" | "ar";
export type T = Record<Lang, string>;
const t = (en: string, ar: string): T => ({ en, ar });
const site = "https://mpro9.com";

export const LOGO = `${site}/assets/icons/mpro9dubai.jpeg`;
export const TEAM = `${site}/assets/images/common/about1.webp`;

export const contact = {
  email: "info@mpro9.ae",
  uae: "+971 54 420 4949",
  india: ["+971 52 186 4999", "+91 90715 09510"],
  dubai: t(
    "IFZA Business Park, Dubai Digital Park (DDP), P.O. Box 342001, Dubai, UAE",
    "مجمع إيفزا للأعمال، دبي ديجيتال بارك (DDP)، ص.ب 342001، دبي، الإمارات"
  ),
  mysuru: t(
    "MPRO 9 Pvt. Ltd., #957/1A, New No. CH 29/1A, 3rd Main Sheshadri Iyer Road, Lakshmipuram, Mysuru 570 004, India",
    "‎#957/1A، الشارع الرئيسي الثالث، طريق شيشادري آير، لاكشميبورام، ميسور 570 004، الهند"
  ),
  social: [
    ["LinkedIn", "https://www.linkedin.com/company/m-pro9-pvt-ltd/"],
    ["Instagram", "https://www.instagram.com/mpro9official/"],
    ["X", "https://x.com/m_pro949540"],
    ["Facebook", "https://www.facebook.com/share/17UQA7V8g4/"],
    ["WhatsApp", "https://wa.me/971544204949"],
  ],
};

export const nav = [
  ["home", t("Home", "الرئيسية")],
  ["services", t("Services", "الخدمات")],
  ["about", t("About", "من نحن")],
  ["projects", t("Projects", "المشاريع")],
  ["contact", t("Contact", "تواصل معنا")],
] as const;

type C = "ai" | "robotics" | "sustain" | "digital" | "hardware";
export const categories: ["all" | C, T][] = [
  ["all", t("All", "الكل")],
  ["sustain", t("Sustainability", "الاستدامة")],
  ["ai", t("AI & Software", "الذكاء الاصطناعي والبرمجيات")],
  ["robotics", t("Robotics & Automation", "الروبوتات والأتمتة")],
  ["hardware", t("Hardware & Engineering", "العتاد والهندسة")],
  ["digital", t("Digital Products", "المنتجات الرقمية")],
];

const A = `${site}/assets/images`,
  blog = (f: string) => `${site}/blogs/${f}.html`;
export type Project = {
  id: string;
  name: string;
  cats: C[];
  kind: T;
  text: T;
  url: string;
  image?: string;
  industry?: T;
  problem?: T;
  solution?: T;
  techStack?: string[];
};
const p = (
  id: string,
  name: string,
  cats: C[],
  en: string,
  ar: string,
  ten: string,
  tar: string,
  url: string,
  image?: string,
  extra?: { industry?: T; problem?: T; solution?: T; techStack?: string[] }
): Project => ({ id, name, cats, kind: t(en, ar), text: t(ten, tar), url, image, ...extra });
const P = (f: string) => `${A}/Projects/${f}`;

export const projects: Project[] = [
  p(
    "wastraq",
    "WASTRAQ",
    ["ai", "sustain"],
    "Circular Economy Intelligence Platform",
    "منصة ذكاء الاقتصاد الدائري",
    "Waste platform covering route optimisation, fleet tracking, billing, engagement and analytics.",
    "منصة لإدارة النفايات تشمل تحسين المسارات وتتبع الأسطول والفوترة والتفاعل والتحليلات.",
    "https://wastraq.com/",
    P("WasTraq.png"),
    {
      industry: t("Municipalities, MRFs & Enterprise Waste Operators", "البلديات ومرافق الاسترداد ومشغلو النفايات"),
      problem: t("Fragmented waste records, unverified recycling chains and limited operational visibility.", "تشتت سجلات النفايات وضعف التحقق من سلاسل التدوير ومحدودية الرؤية التشغيلية."),
      solution: t("Unified platform connecting AI material recognition, GPS fleet tracking, weighbridges and automated ESG reporting.", "منصة موحدة تربط التعرف الذكي على المواد وتتبع الأسطول والموازين الأرضية وتقارير الاستدامة الآلية."),
      techStack: ["AI Vision", "GPS & Geofencing", "Weighbridge Integration", "ESG Analytics"],
    }
  ),
  p(
    "karbantraq",
    "KarbanTraq",
    ["sustain", "digital"],
    "Carbon & Environmental Intelligence (Upcoming)",
    "الذكاء الكربوني والبيئي (قادم)",
    "Tree monitoring, environmental records and sustainability reporting.",
    "مراقبة الأشجار والسجلات البيئية وتقارير الاستدامة.",
    "https://karbantraq.com/",
    P("karbantraq.png"),
    {
      industry: t("Carbon Projects, Forestry & Corporate Net Zero Teams", "مشاريع الكربون والتشجير وفرق الحياد الصفري"),
      problem: t("Difficulty tracking nature-based initiatives and verifying environmental records consistently.", "صعوبة متابعة المبادرات القائمة على الطبيعة والتحقق من السجلات البيئية بشكل منتظم."),
      solution: t("Upcoming platform designed to support carbon project assessment and monitoring of plantation and nature-based projects.", "منصة قادمة لدعم تقييم مشاريع الكربون ومراقبة مشاريع التشجير والمبادرات القائمة على الطبيعة."),
      techStack: ["Environmental Monitoring", "Carbon Accounting", "Geospatial Records"],
    }
  ),
  p(
    "sortiva",
    "Sortiva AI",
    ["ai", "sustain"],
    "Computer vision concept",
    "مفهوم رؤية حاسوبية",
    "A concept for identifying waste material categories.",
    "مفهوم للتعرف على فئات مواد النفايات.",
    blog("sortiva-ai-waste-recognition-computer-vision"),
    P("sortiva-ai-training-dataset.jpg"),
    {
      industry: t("Material Recovery Facilities & Recycling Lines", "مرافق استرداد المواد وخطوط التدوير"),
      problem: t("Manual waste sorting struggles with speed, contamination and consistent category identification.", "يواجه الفرز اليدوي تحديات في السرعة والتلوث ودقة تحديد فئات المواد."),
      solution: t("Computer vision training dataset and classification models built for identifying waste material categories.", "مجموعة بيانات تدريبية ونماذج رؤية حاسوبية للتعرف على فئات مواد النفايات."),
      techStack: ["Computer Vision", "Deep Learning", "Material Classification"],
    }
  ),
  p(
    "robotic-arm",
    "Robotic Arm",
    ["robotics", "hardware", "ai"],
    "Robotics and computer vision",
    "الروبوتات والرؤية الحاسوبية",
    "Vision, motion control and robotic handling for material sorting.",
    "رؤية حاسوبية وتحكم بالحركة ومناولة روبوتية لفرز المواد.",
    blog("robotic-arm-conveyor-waste-sorting"),
    `${A}/Robotics%26Automation/industrial%20integration.jpeg`,
    {
      industry: t("Automated Material Recovery & Sorting Plants", "محطات الاسترداد والفرز الآلي للمواد"),
      problem: t("High-throughput conveyor streams require fast, repeatable physical separation of target recyclables.", "تتطلب خطوط السيور عالية التدفق فصلاً مادياً سريعاً ودقيقاً للمواد القابلة للتدوير."),
      solution: t("Synchronised vision detection, motion control and robotic handling for conveyor waste sorting.", "رؤية حاسوبية متزامنة مع التحكم بالحركة والمناولة الروبوتية لفرز النفايات على السيور."),
      techStack: ["Vision Guidance", "Motion Control", "Industrial Robotics"],
    }
  ),
  p(
    "tech-park",
    "Sustainable Tech Park",
    ["sustain"],
    "Circular economy",
    "الاقتصاد الدائري",
    "Modular initiative linking plastic recovery, recycling and environmental data with reporting.",
    "مبادرة معيارية تربط استرداد البلاستيك وإعادة التدوير والبيانات البيئية بالتقارير.",
    blog("sustainable-tech-park-epr-carbon-water-credits"),
    undefined,
    {
      industry: t("Circular Infrastructure & Industrial Parks", "البنية التحتية الدائرية والمجمعات الصناعية"),
      problem: t("Disconnected plastic recovery, recycling operations and environmental compliance data.", "انفصال عمليات استرداد البلاستيك وإعادة التدوير عن بيانات الامتثال والتقارير البيئية."),
      solution: t("Modular initiative linking physical recovery and recycling with structured environmental data and reporting.", "مبادرة معيارية تربط الاسترداد وإعادة التدوير الفعليين بالبيانات البيئية والتقارير المنظمة."),
      techStack: ["Modular Recovery", "EPR Traceability", "Impact Reporting"],
    }
  ),
  p(
    "watraq",
    "Watraq",
    ["sustain", "digital"],
    "Water monitoring",
    "مراقبة المياه",
    "Tracks water resources, usage and conservation activities.",
    "تتابع موارد المياه واستخدامها وأنشطة ترشيدها.",
    "https://watraq.com/",
    P("watraq.png"),
    {
      industry: t("Water Resource Stewardship & Facilities", "إدارة الموارد المائية والمرافق"),
      problem: t("Limited visibility into water consumption patterns and conservation actions across sites.", "محدودية الرؤية لأنماط استهلاك المياه وأنشطة الترشيد عبر المواقع."),
      solution: t("Digital monitoring system tracking water resources, usage and conservation activities.", "نظام رقمي لمتابعة موارد المياه واستهلاكها وأنشطة الحفاظ عليها."),
      techStack: ["Water Analytics", "Resource Tracking", "Conservation Logs"],
    }
  ),
  p(
    "bsf",
    "Black Soldier Fly (VivaTraq)",
    ["sustain", "hardware", "robotics"],
    "IoT automation",
    "أتمتة إنترنت الأشياء",
    "IoT monitoring and automation for controlled Black Soldier Fly rearing.",
    "مراقبة وأتمتة بإنترنت الأشياء لتربية ذبابة الجندي الأسود.",
    blog("automated-black-soldier-fly-farming"),
    `${site}/assets/blog/automated-black-soldier-fly-farming.jpg`,
    {
      industry: t("Organic Waste Bioconversion & Resource Recovery", "المعالجة الحيوية للنفايات العضوية واسترداد الموارد"),
      problem: t("Controlled bioconversion of organic waste requires stable environmental conditions and continuous monitoring.", "تتطلب المعالجة الحيوية للنفايات العضوية بيئة مستقرة ومراقبة مستمرة."),
      solution: t("Sensor-driven IoT monitoring and environmental automation supporting controlled rearing workflows.", "مراقبة وأتمتة بإنترنت الأشياء عبر المستشعرات لدعم بيئات التربية الخاضعة للتحكم."),
      techStack: ["IoT Sensors", "Environmental Automation", "Organic Recovery"],
    }
  ),
  p(
    "carbon-capture",
    "Carbon Capture",
    ["sustain", "hardware"],
    "Environmental technology",
    "التقنية البيئية",
    "Monitoring and data analysis for carbon capture operations.",
    "مراقبة وتحليل بيانات عمليات احتجاز الكربون.",
    `${site}/ourworks.html`,
    `${A}/Embedded_System/Real_time_monitoring.jpeg`,
    {
      industry: t("Industrial Decarbonisation & Environmental Engineering", "خفض الانبعاثات الصناعية والهندسة البيئية"),
      problem: t("Operational carbon capture systems need continuous telemetry and reliable data capture.", "تحتاج أنظمة احتجاز الكربون إلى قياس مستمر وتحليل موثوق للبيانات التشغيلية."),
      solution: t("Embedded monitoring and data analysis pipelines supporting operational visibility.", "أنظمة مراقبة مدمجة ومسارات تحليل بيانات لدعم الرؤية التشغيلية."),
      techStack: ["Embedded Monitoring", "Sensor Telemetry", "Data Analysis"],
    }
  ),
  p(
    "pet",
    "AI PET Bottle Detection",
    ["ai", "robotics", "sustain"],
    "Applied research",
    "بحث تطبيقي",
    "Deep-learning system classifying PET bottles in real time on sorting lines.",
    "نظام تعلّم عميق يصنّف قوارير PET لحظياً على خطوط الفرز.",
    `${site}/ourworks.html`,
    undefined,
    {
      industry: t("Plastic Recycling & Recovery Lines", "خطوط فرز وإعادة تدوير البلاستيك"),
      problem: t("Separating PET polymers from mixed post-consumer streams at conveyor line speeds.", "فصل عبوات PET عن النفايات المختلطة بسرعات خطوط الفرز."),
      solution: t("Real-time deep-learning classification pipeline built for PET bottle detection on conveyors.", "نظام تعلّم عميق يصنّف عبوات PET لحظياً على خطوط السيور."),
      techStack: ["Deep Learning", "Real-Time Inference", "Optical Sorting"],
    }
  ),
  p(
    "segregation",
    "Robotic Dry Waste Segregation",
    ["robotics", "hardware"],
    "Applied engineering",
    "هندسة تطبيقية",
    "Robotic arm system with motion control and sensors for dry waste sorting.",
    "نظام ذراع روبوتية بتحكم في الحركة ومستشعرات لفرز النفايات الجافة.",
    `${site}/ourworks.html`,
    `${A}/ourworks/our_works_robo.jpeg`,
    {
      industry: t("Dry Waste Recovery & Industrial Automation", "استرداد النفايات الجافة والأتمتة الصناعية"),
      problem: t("Manual sorting of dry recyclables exposes operators to hazards and inconsistent throughput.", "يعرّض الفرز اليدوي المشغلين للمخاطر ويؤثر في انتظام الإنتاجية."),
      solution: t("Integrated robotic arm with motion control and sensors engineered for dry waste segregation.", "ذراع روبوتية متكاملة مع التحكم بالحركة والمستشعرات لفرز النفايات الجافة."),
      techStack: ["Robotic Handling", "Motion Control", "Sensors"],
    }
  ),
  p(
    "bagflow",
    "BagFlow",
    ["hardware", "robotics"],
    "Smart automation and IoT",
    "أتمتة ذكية وإنترنت الأشياء",
    "Connected, unattended carry-bag dispenser with digital payments.",
    "موزّع أكياس متصل يعمل دون مشغّل ويدعم الدفع الرقمي.",
    "https://bagflow.tech/",
    undefined,
    {
      industry: t("Retail & Reusable Bag Infrastructure", "التجزئة والبنية التحتية للأكياس القابلة لإعادة الاستخدام"),
      problem: t("Uncontrolled single-use bag distribution without inventory tracking or cashless access.", "توزيع الأكياس دون تحكم أو تتبع للمخزون أو دمج للدفع الرقمي."),
      solution: t("Connected unattended dispenser combining embedded hardware, IoT telemetry and digital payments.", "جهاز توزيع متصل يعمل دون مشغّل يجمع بين العتاد المدمج وإنترنت الأشياء والدفع الرقمي."),
      techStack: ["Embedded Hardware", "IoT Telemetry", "Digital Payments"],
    }
  ),
  p("scanstory", "ScanStory", ["digital"], "WebAR platform", "منصة WebAR", "Turns printed media into AR experiences through QR codes.", "تحوّل المطبوعات إلى تجارب واقع معزز عبر رموز QR.", "https://myscanstory.com/", P("scanstory-logo.png")),
  p("ingeniouspark", "IngeniousPark", ["digital"], "Innovation management", "إدارة الابتكار", "Idea submission, evaluation, mentorship and opportunity discovery.", "تقديم الأفكار وتقييمها والإرشاد واكتشاف الفرص.", "https://ingeniouspark.in/", P("Spark.webp")),
  p("webpro9", "WEBPRO9", ["digital", "ai"], "Web audit tooling", "أدوات تدقيق المواقع", "Audit portal combining SEO, security, performance and QA scans.", "بوابة تدقيق تجمع فحوص محركات البحث والأمان والأداء والجودة.", "https://webpro9.com/", P("webpro9.png")),
  p("mudratraq", "MudraTRAQ", ["digital"], "Document verification", "التحقق من المستندات", "Auto-numbered official letters, verifiable by QR code.", "خطابات رسمية مرقّمة آلياً يمكن التحقق منها برمز QR.", "https://mudratraq.com/", P("mudratraq.webp")),
  p("namma", "Namma Complaint", ["digital"], "Civic technology", "التقنية المدنية", "Complaint reporting, tracking and communication.", "تقديم الشكاوى ومتابعتها والتواصل بشأنها.", "https://nammacomplaint.com/", P("nammacomplaint.png")),
  p("sirmv", "SIRMV", ["digital"], "Student innovation challenges", "تحديات ابتكار الطلبة", "Idea submission, evaluation and recognition through structured programmes.", "تقديم الأفكار وتقييمها وتكريمها ضمن برامج منظمة.", "https://sirmv-idea.org/", P("sirmv.webp")),
  p("aarna", "Aarna", ["digital"], "Client website", "موقع لعميل", "Business website to strengthen digital presence and customer engagement.", "موقع أعمال لتعزيز الحضور الرقمي والتفاعل مع العملاء.", "https://aarna.net.in/"),
  p("sn", "SN Industries", ["digital"], "Client website", "موقع لعميل", "Industrial website showcasing manufacturing capabilities.", "موقع صناعي يعرض القدرات التصنيعية.", "https://snindustriesmysuru.com/"),
  p("nmf", "Namma Mysore Foundation", ["digital"], "Client website", "موقع لعميل", "Platform for community, environmental and social impact initiatives.", "منصة لمبادرات المجتمع والبيئة والأثر الاجتماعي.", "https://nmf.org.in/"),
  p("cadd", "Cadd Station Technologies", ["digital"], "Client website", "موقع لعميل", "Site promoting technical training and engineering courses.", "موقع للتعريف بالتدريب التقني والدورات الهندسية.", "https://cstplmysuru.com/"),
];

export const featured = ["wastraq", "robotic-arm", "sortiva", "karbantraq", "watraq", "bsf"];

export type Discipline = {
  id: string;
  name: T;
  text: T;
  build: T[];
  apps: T[];
  tech: string[];
  related: string[];
};
const d = (
  id: string,
  en: string,
  ar: string,
  ten: string,
  tar: string,
  build: [string, string][],
  apps: [string, string][],
  tech: string,
  related: string[]
): Discipline => ({
  id,
  name: t(en, ar),
  text: t(ten, tar),
  build: build.map((x) => t(...x)),
  apps: apps.map((x) => t(...x)),
  tech: tech.split(","),
  related,
});

export const disciplines: Discipline[] = [
  d("ai", "Artificial Intelligence & Machine Learning", "الذكاء الاصطناعي وتعلّم الآلة", "Machine learning, computer vision and intelligent automation that turn data and camera feeds into decisions.", "تعلّم الآلة والرؤية الحاسوبية والأتمتة الذكية لتحويل البيانات وصور الكاميرات إلى قرارات.", [["Detection and classification models", "نماذج الكشف والتصنيف"], ["Intelligent automation", "الأتمتة الذكية"], ["Data analysis pipelines", "مسارات تحليل البيانات"]], [["Waste recognition", "التعرف على النفايات"], ["Visual inspection", "الفحص البصري"]], "Computer vision,Deep learning,Data pipelines", ["sortiva", "pet", "wastraq"]),
  d("software", "Software & Web Development", "تطوير البرمجيات والويب", "Enterprise applications, web platforms, dynamic portals and custom software.", "تطبيقات المؤسسات ومنصات الويب والبوابات التفاعلية والبرمجيات المخصصة.", [["Web platforms and portals", "منصات وبوابات الويب"], ["Business applications", "تطبيقات الأعمال"], ["Dashboards and reporting", "لوحات المعلومات والتقارير"]], [["Operations management", "إدارة العمليات"], ["Civic services", "الخدمات المدنية"]], "Web applications,APIs,Databases,Cloud", ["wastraq", "webpro9", "namma"]),
  d("robotics", "Robotics & Industrial Automation", "الروبوتات والأتمتة الصناعية", "Robotic systems, industrial automation, intelligent control and machine integration.", "الأنظمة الروبوتية والأتمتة الصناعية والتحكم الذكي وتكامل الآلات.", [["Robotic handling", "المناولة الروبوتية"], ["Motion control", "التحكم بالحركة"], ["Machine integration", "تكامل الآلات"]], [["Material sorting", "فرز المواد"], ["Process automation", "أتمتة العمليات"]], "Motion control,Sensors,Grippers,Vision guidance", ["robotic-arm", "segregation", "bagflow"]),
  d("iot", "Embedded Systems & IoT", "الأنظمة المدمجة وإنترنت الأشياء", "Connected devices, embedded engineering, sensor integration and intelligent monitoring.", "الأجهزة المتصلة والهندسة المدمجة ودمج المستشعرات والمراقبة الذكية.", [["Firmware", "البرامج الثابتة"], ["Sensor nodes", "عقد المستشعرات"], ["Remote monitoring", "المراقبة عن بُعد"]], [["Environmental monitoring", "المراقبة البيئية"], ["Unattended machines", "الآلات ذاتية التشغيل"]], "Microcontrollers,ESP32,Sensors,Wireless connectivity", ["bsf", "bagflow", "carbon-capture"]),
  d("pcb", "Electronics & PCB Design", "الإلكترونيات وتصميم الدوائر المطبوعة", "Electronic circuit development, PCB engineering and hardware integration.", "تطوير الدوائر الإلكترونية وهندسة اللوحات المطبوعة وتكامل العتاد.", [["Circuit design", "تصميم الدوائر"], ["PCB layout", "تخطيط اللوحات"], ["Prototype boards", "لوحات النماذج الأولية"]], [["Custom controllers", "وحدات تحكم مخصصة"], ["Sensor interfaces", "واجهات المستشعرات"]], "Schematic capture,PCB layout,Hardware testing", ["bagflow", "bsf"]),
  d("3d", "3D Printing & Rapid Prototyping", "الطباعة ثلاثية الأبعاد والنماذج السريعة", "3D modelling, physical prototyping and engineering validation.", "النمذجة ثلاثية الأبعاد والنماذج المادية والتحقق الهندسي.", [["CAD models", "نماذج CAD"], ["Printed parts", "أجزاء مطبوعة"], ["Fit and function prototypes", "نماذج للملاءمة والوظيفة"]], [["Enclosures", "الأغلفة"], ["Mechanism trials", "تجارب الآليات"]], "3D CAD,Additive manufacturing", ["segregation"]),
  d("xr", "AR/VR & Immersive Experiences", "الواقع المعزز والافتراضي", "Augmented reality, virtual reality, WebAR and interactive digital experiences.", "الواقع المعزز والافتراضي وWebAR والتجارب الرقمية التفاعلية.", [["WebAR experiences", "تجارب WebAR"], ["AR and VR applications", "تطبيقات AR وVR"], ["Interactive media", "الوسائط التفاعلية"]], [["Print to digital engagement", "ربط المطبوع بالرقمي"], ["Training and demonstration", "التدريب والعرض"]], "WebAR,3D content,QR triggers", ["scanstory"]),
  d("product", "Product Engineering & Integration", "هندسة المنتجات والتكامل", "Bringing software, electronics and mechanics together, then deploying and supporting the result.", "جمع البرمجيات والإلكترونيات والميكانيكا ثم نشر الناتج ودعمه.", [["System architecture", "هندسة النظام"], ["Integration and testing", "التكامل والاختبار"], ["Deployment and support", "النشر والدعم"]], [["Connected products", "المنتجات المتصلة"], ["Pilot deployments", "النشر التجريبي"]], "Systems integration,Validation,Deployment", ["tech-park", "bagflow", "wastraq"]),
];

export const leaders = [
  ["Dasharath K", "داشاراث ك", t("Founder & Director", "المؤسس والمدير"), t("Sets the company’s direction and builds the partnerships behind MPRO 9’s circular economy work.", "يقود توجه الشركة ويبني الشراكات التي تدعم عمل إم برو 9 في الاقتصاد الدائري."), "/images/team/dasharath-k-enhanced.webp"],
  ["Darshan C", "دارشان سي", t("Vice President", "نائب الرئيس"), t("Coordinates growth, partnerships and delivery across MPRO 9 initiatives.", "ينسق النمو والشراكات والتنفيذ عبر مبادرات إم برو 9."), "/images/team/darshan-c-vp-enhanced.webp"],
  ["Dr Samiullah Khan", "د. سامي الله خان", t("Chief Sustainability Officer & Director", "رئيس الاستدامة والمدير"), t("Leads sustainability strategy, climate advisory and measurable environmental value creation.", "يقود استراتيجية الاستدامة والاستشارات المناخية وصناعة القيمة البيئية القابلة للقياس."), "/images/team/dr-samiullah-khan-enhanced.webp"],
  ["Nayim A Dalawai", "نايم أ دالاوي", t("Chief Executive Officer", "الرئيس التنفيذي"), t("Leads executive direction and business delivery across MPRO 9.", "يقود التوجه التنفيذي وتنفيذ الأعمال عبر إم برو 9."), "/images/team/nayim-a-dalawai.jpeg"],
  ["Prathamraj P B", "براتامراج بي بي", t("Chief Technology Officer", "الرئيس التنفيذي للتقنية"), t("Leads technology strategy and the development of MPRO 9’s digital and intelligent systems.", "يقود استراتيجية التقنية وتطوير الأنظمة الرقمية والذكية في إم برو 9."), "/images/team/prathamraj-p-b.webp"],
] as const;

export type Pillar = {
  num: string;
  id: string;
  title: T;
  body: T;
  metricLabel: T;
  accent: "emerald" | "blue" | "cyan" | "amber";
};

export const pillars: Pillar[] = [
  {
    num: "01",
    id: "circular-economy",
    title: t("Circular Economy", "الاقتصاد الدائري"),
    body: t(
      "We keep materials in use for as long as possible and turn waste into useful resources.",
      "نحافظ على المواد قيد الاستخدام لأطول فترة ممكنة ونحوّل النفايات إلى موارد نافعة."
    ),
    metricLabel: t("Closed-loop material recovery", "استرداد المواد في دورة مغلقة"),
    accent: "emerald",
  },
  {
    num: "02",
    id: "climate-intelligence",
    title: t("Climate Intelligence", "الذكاء المناخي"),
    body: t(
      "We measure emissions and environmental impact accurately, so climate decisions rest on evidence.",
      "نقيس الانبعاثات والأثر البيئي بدقة لتستند قرارات المناخ إلى الأدلة."
    ),
    metricLabel: t("Evidence-based GHG & impact tracking", "تتبع الانبعاثات والأثر المستند إلى الأدلة"),
    accent: "blue",
  },
  {
    num: "03",
    id: "digital-transformation",
    title: t("Digital Transformation", "التحول الرقمي"),
    body: t(
      "We connect operations to data through AI, IoT and live dashboards.",
      "نربط العمليات التشغيلية بالبيانات عبر الذكاء الاصطناعي وإنترنت الأشياء ولوحات المعلومات الحية."
    ),
    metricLabel: t("AI, IoT & connected weighbridges", "الذكاء الاصطناعي وإنترنت الأشياء والموازين المتصلة"),
    accent: "cyan",
  },
  {
    num: "04",
    id: "environmental-value",
    title: t("Environmental Value Creation", "صناعة القيمة البيئية"),
    body: t(
      "We convert measured environmental impact into economic and strategic value.",
      "نحوّل الأثر البيئي المُقاس إلى قيمة اقتصادية واستراتيجية مستدامة."
    ),
    metricLabel: t("Verifiable environmental & economic return", "عائد بيئي واقتصادي قابل للتحقق"),
    accent: "amber",
  },
];

export type Solution = {
  id: string;
  num: string;
  title: T;
  summary: T;
  bullets: T[];
  applications: T[];
  tech: string[];
  relatedProjects: string[];
  accentColor: string;
  surfaceTint: string;
  frameworks: T[];
  supportingNote?: T;
  creditStages?: { title: T; description: T }[];
  note?: T;
};

export const solutions: Solution[] = [
  {
    id: "municipal-sustainability",
    num: "01",
    title: t("Municipal Sustainability Solutions", "حلول الاستدامة البلدية"),
    summary: t(
      "We help municipalities and local governments transform conventional waste systems into data-driven systems that recover resources, reduce landfill dependency and measure environmental and climate impact transparently.",
      "نساعد البلديات والحكومات المحلية على تحويل أنظمة النفايات التقليدية إلى أنظمة قائمة على البيانات تسترد الموارد وتحد من الاعتماد على المكبات وتقيس الأثر البيئي والمناخي بشفافية."
    ),
    bullets: [t("Integrated solid waste systems", "أنظمة متكاملة للنفايات الصلبة"), t("Efficient collection and segregation", "جمع وفرز فعّالان للنفايات"), t("City-wide sustainability roadmaps", "خرائط طريق للاستدامة على مستوى المدينة")],
    applications: [
      t("Real-time operational visibility of waste flows from source to treatment", "رؤية تشغيلية آنية لتدفقات النفايات من المصدر إلى المعالجة"),
      t("Actionable plans to reduce landfill dependency", "خطط قابلة للتنفيذ للحد من الاعتماد على المكبات"),
      t("Standardised KPIs for decision-makers", "مؤشرات أداء موحدة لصنّاع القرار"),
      t("Data ready for reporting and potential green finance", "بيانات جاهزة لإعداد التقارير والتمويل الأخضر المحتمل"),
    ],
    tech: ["WASTRAQ", "GPS & Geofencing", "Route Optimisation", "AI Waste Audits"],
    relatedProjects: ["wastraq", "namma", "watraq"],
    accentColor: "#0f9f76",
    surfaceTint: "from-emerald/15 via-transparent to-teal/10",
    frameworks: [t("SDGs 11, 12 and 13, and relevant national and local circular economy frameworks.", "أهداف التنمية المستدامة 11 و12 و13، والأطر الوطنية والمحلية ذات الصلة بالاقتصاد الدائري.")],
    supportingNote: t("Actual outcomes depend on each project’s scope and baseline, and are measured and documented during delivery.", "تعتمد النتائج الفعلية على نطاق كل مشروع وخط أساسه، ويجري قياسها وتوثيقها أثناء التنفيذ."),
  },
  {
    id: "corporate-net-zero",
    num: "02",
    title: t("Corporate Sustainability & Net Zero", "استدامة الشركات والحياد الصفري"),
    summary: t(
      "We support organisations from establishing an emissions baseline to delivering decarbonisation plans, with a particular focus on waste and resources: an often-overlooked lever for both emission reductions and savings.",
      "ندعم المؤسسات من تحديد خط أساس الانبعاثات إلى تنفيذ خطط خفض الكربون، مع تركيز خاص على النفايات والموارد بوصفهما رافعة غالباً ما تُغفل لخفض الانبعاثات وتحقيق الوفورات."
    ),
    bullets: [t("Net Zero strategies and roadmaps", "استراتيجيات وخرائط طريق الحياد الصفري"), t("Scope 1, 2 and 3 accounting", "محاسبة النطاقات 1 و2 و3"), t("Decarbonisation planning", "تخطيط خفض الانبعاثات الكربونية")],
    applications: [
      t("A documented, methodical emissions baseline", "خط أساس موثق ومنهجي للانبعاثات"),
      t("Realistic interim targets and clear reduction pathways", "أهداف مرحلية واقعية ومسارات واضحة للخفض"),
      t("Cost-saving opportunities through resource efficiency", "فرص لخفض التكاليف عبر كفاءة الموارد"),
      t("Disclosure-ready data aligned with recognised frameworks", "بيانات جاهزة للإفصاح ومتوافقة مع الأطر المعترف بها"),
    ],
    tech: ["KARBANTRAQ (Upcoming)", "Scope 1–3 Accounting", "Activity Data Pipelines"],
    relatedProjects: ["karbantraq", "carbon-capture"],
    accentColor: "#1463d6",
    surfaceTint: "from-mproblue/15 via-transparent to-cyan/10",
    frameworks: [t("Our work is aligned with the GHG Protocol, ISO 14064, ISO 14067, ISO 14068 and other applicable frameworks. Alignment describes our methodology and does not imply that M PRO9 holds certification to these standards.", "يتوافق عملنا مع بروتوكول غازات الدفيئة وISO 14064 وISO 14067 وISO 14068 وغيرها من الأطر المعمول بها. ويصف هذا التوافق منهجيتنا ولا يعني أن M PRO9 حاصلة على شهادة بهذه المعايير.")],
    supportingNote: t("Actual outcomes depend on each project’s scope and baseline, and are measured and documented during delivery.", "تعتمد النتائج الفعلية على نطاق كل مشروع وخط أساسه، ويجري قياسها وتوثيقها أثناء التنفيذ."),
  },
  {
    id: "epr",
    num: "03",
    title: t("Extended Producer Responsibility (EPR)", "مسؤولية المنتج الممتدة (EPR)"),
    summary: t(
      "We provide manufacturers, importers, FMCG companies and other obligated entities with end-to-end solutions to manage Extended Producer Responsibility obligations, from brand-level traceability to documentation and reporting.",
      "نوفر للمصنعين والمستوردين وشركات السلع الاستهلاكية والجهات الملزمة حلولاً متكاملة لإدارة التزامات مسؤولية المنتج الممتدة، من التتبع على مستوى العلامة التجارية إلى التوثيق وإعداد التقارير."
    ),
    bullets: [t("EPR compliance", "الامتثال لمتطلبات مسؤولية المنتج الممتدة"), t("Plastic waste traceability", "تتبّع نفايات البلاستيك"), t("Recycler verification", "التحقق من جهات إعادة التدوير"), t("Digital monitoring", "المراقبة الرقمية")],
    applications: [
      t("A trusted digital chain of custody for recovered material", "سلسلة عهدة رقمية موثوقة للمواد المستردة"),
      t("Greater audit and regulatory readiness", "جاهزية أكبر للتدقيق والامتثال التنظيمي"),
      t("Clear visibility of brand and packaging performance", "رؤية واضحة لأداء العلامات التجارية والعبوات"),
      t("Reduced reputational and regulatory risk", "تقليل المخاطر المتعلقة بالسمعة والامتثال التنظيمي"),
    ],
    tech: ["WASTRAQ", "Brand Recognition AI", "Weighbridge Integration", "Digital Chain of Custody"],
    relatedProjects: ["wastraq", "tech-park", "sortiva"],
    accentColor: "#08b6d4",
    surfaceTint: "from-cyan/15 via-transparent to-mproblue/10",
    frameworks: [t("EPR regimes differ by country. We help clients understand the requirements that apply in each market and always recommend confirming final obligations with the relevant regulator.", "تختلف أنظمة مسؤولية المنتج الممتدة من دولة إلى أخرى. نساعد العملاء على فهم المتطلبات السارية في كل سوق ونوصي دائماً بتأكيد الالتزامات النهائية مع الجهة التنظيمية المعنية.")],
    supportingNote: t("Actual outcomes depend on each project’s scope and baseline, and are measured and documented during delivery.", "تعتمد النتائج الفعلية على نطاق كل مشروع وخط أساسه، ويجري قياسها وتوثيقها أثناء التنفيذ."),
  },
  {
    id: "environmental-carbon-credits",
    num: "04",
    title: t("Environmental & Carbon Credits", "الأرصدة البيئية والكربونية"),
    summary: t(
      "Some eligible waste management and environmental projects may generate additional economic value through environmental and carbon credit markets. We help clients assess this potential objectively, prepare data and documentation, and coordinate with independent verifiers and registries.",
      "قد تحقق بعض مشاريع إدارة النفايات والمشاريع البيئية المؤهلة قيمة اقتصادية إضافية عبر أسواق الأرصدة البيئية والكربونية. نساعد العملاء على تقييم هذه الإمكانية بموضوعية وإعداد البيانات والوثائق والتنسيق مع جهات التحقق والسجلات المستقلة."
    ),
    bullets: [t("Environmental project assessment", "تقييم المشاريع البيئية"), t("Carbon-credit eligibility assessment", "تقييم أهلية الأرصدة الكربونية"), t("Environmental impact evaluation", "تقييم الأثر البيئي")],
    applications: [
      t("A candid view of project eligibility before investment", "صورة صريحة عن أهلية المشروع قبل الاستثمار"),
      t("Structured monitoring data that supports verification", "بيانات رصد منظمة تدعم عملية التحقق"),
      t("A clear understanding of stages, costs and risks", "فهم واضح للمراحل والتكاليف والمخاطر"),
    ],
    tech: ["KARBANTRAQ (Upcoming)", "MRV Data Structuring", "Impact Evaluation"],
    relatedProjects: ["karbantraq", "tech-park", "carbon-capture"],
    accentColor: "#15803d",
    surfaceTint: "from-leaf/15 via-transparent to-emerald/10",
    frameworks: [t("We never guarantee credit issuance. Issuance depends on the chosen standard’s methodology, eligibility and additionality requirements, independent verification and the registry’s decision.", "لا نضمن إصدار الأرصدة مطلقاً. ويعتمد الإصدار على منهجية المعيار المختار ومتطلبات الأهلية والإضافية والتحقق المستقل وقرار السجل.")],
    supportingNote: t("Actual outcomes depend on each project’s scope and baseline, and are measured and documented during delivery.", "تعتمد النتائج الفعلية على نطاق كل مشروع وخط أساسه، ويجري قياسها وتوثيقها أثناء التنفيذ."),
    creditStages: [
      { title: t("Environmental impact", "الأثر البيئي"), description: t("The real-world environmental benefit of a project, such as diverting waste from landfill or reducing emissions. Impact alone does not automatically mean credit eligibility.", "الفائدة البيئية الفعلية للمشروع، مثل تحويل النفايات عن المكبات أو خفض الانبعاثات. ولا يعني الأثر وحده تلقائياً أهلية المشروع للأرصدة.") },
      { title: t("Credit eligibility", "أهلية الأرصدة"), description: t("Assessing whether the project meets the requirements of a recognised methodology, including additionality, baseline and permanence.", "تقييم استيفاء المشروع لمتطلبات منهجية معترف بها، بما يشمل الإضافية وخط الأساس والاستمرارية.") },
      { title: t("Verification", "التحقق"), description: t("Independent review by an accredited verification body of the data and claims under the chosen standard.", "مراجعة مستقلة للبيانات والادعاءات من جهة تحقق معتمدة وفق المعيار المختار.") },
      { title: t("Registration", "التسجيل"), description: t("Acceptance and registration of the project by a credit registry, under its own rules and procedures.", "قبول المشروع وتسجيله لدى سجل الأرصدة وفق قواعده وإجراءاته الخاصة.") },
      { title: t("Actual issuance", "الإصدار الفعلي"), description: t("Credits are issued by the registry after a monitoring period is verified. This step is outside M PRO9’s control and cannot be guaranteed.", "يصدر السجل الأرصدة بعد التحقق من فترة الرصد. وهذه الخطوة خارج نطاق سيطرة M PRO9 ولا يمكن ضمانها.") },
    ],
    note: t("M PRO9 does not guarantee the issuance of any carbon or environmental credits. Any estimates we provide are preliminary and subject to independent verification and registry decisions.", "لا تضمن M PRO9 إصدار أي أرصدة كربونية أو بيئية. وأي تقديرات نقدمها أولية وتخضع للتحقق المستقل وقرارات السجلات."),
  },
  {
    id: "esg-reporting",
    num: "05",
    title: t("ESG, CSR & Sustainability Reporting", "تقارير ESG والمسؤولية الاجتماعية والاستدامة"),
    summary: t(
      "We help organisations produce structured, credible sustainability reports built on traceable data and clear KPIs, aligned with recognised international frameworks.",
      "نساعد المؤسسات على إعداد تقارير استدامة منظمة وموثوقة تستند إلى بيانات قابلة للتتبع ومؤشرات أداء واضحة ومتوافقة مع الأطر الدولية المعترف بها."
    ),
    bullets: [t("Sustainability reporting", "إعداد تقارير الاستدامة"), t("Environmental dashboards", "لوحات المعلومات البيئية"), t("Measurable KPIs", "مؤشرات أداء قابلة للقياس")],
    applications: [
      t("Interactive dashboards and measurable KPIs", "لوحات معلومات تفاعلية ومؤشرات أداء قابلة للقياس"),
      t("Traceable data that supports external assurance", "بيانات قابلة للتتبع تدعم التأكيد الخارجي"),
      t("A clear, balanced narrative for stakeholders", "سرد واضح ومتوازن لأصحاب المصلحة"),
    ],
    tech: ["WASTRAQ Reporting Engine", "ESG Dashboards", "API Data Connectors"],
    relatedProjects: ["wastraq", "watraq", "karbantraq"],
    accentColor: "#0d7a72",
    surfaceTint: "from-teal/15 via-transparent to-emerald/10",
    frameworks: [t("GRI, UN SDGs, BRSR where applicable, and other frameworks according to client and market requirements.", "GRI وأهداف التنمية المستدامة للأمم المتحدة وBRSR حيثما ينطبق، وغيرها من الأطر وفق متطلبات العميل والسوق.")],
    supportingNote: t("Actual outcomes depend on each project’s scope and baseline, and are measured and documented during delivery.", "تعتمد النتائج الفعلية على نطاق كل مشروع وخط أساسه، ويجري قياسها وتوثيقها أثناء التنفيذ."),
  },
  {
    id: "smart-waste-tech",
    num: "06",
    title: t("Smart Waste Management & Technology", "إدارة النفايات الذكية والتكنولوجيا"),
    summary: t(
      "We connect every link of the waste value chain with data, from bin and truck to weighbridge and recovery facility, turning day-to-day operations into reliable operational and environmental intelligence.",
      "نربط كل حلقة من سلسلة قيمة النفايات بالبيانات، من الحاوية والشاحنة إلى الميزان ومرفق الاسترداد، محولين العمليات اليومية إلى معلومات تشغيلية وبيئية موثوقة."
    ),
    bullets: [t("AI waste identification", "التعرف على النفايات بالذكاء الاصطناعي"), t("Digital traceability", "التتبع الرقمي"), t("Fleet tracking", "تتبع الأسطول"), t("Connected weighbridges", "الموازين المتصلة")],
    applications: [
      t("Operational decisions based on real-time data", "قرارات تشغيلية تستند إلى بيانات آنية"),
      t("Optimised routes and potential operating cost reductions", "مسارات محسنة وإمكانية خفض تكاليف التشغيل"),
      t("An auditable digital record for every tonne", "سجل رقمي قابل للتدقيق لكل طن"),
    ],
    tech: ["WASTRAQ", "Sortiva AI", "AI PET Detection", "IoT & Weighbridges"],
    relatedProjects: ["wastraq", "sortiva", "pet", "bagflow"],
    accentColor: "#d97706",
    surfaceTint: "from-amber/15 via-transparent to-orange/10",
    frameworks: [t("Blockchain is applied only where it adds genuine value for trust and traceability, not as an end in itself.", "لا نستخدم سلسلة الكتل إلا عندما تضيف قيمة حقيقية للثقة والتتبع، وليس كغاية بحد ذاتها.")],
    supportingNote: t("Actual outcomes depend on each project’s scope and baseline, and are measured and documented during delivery.", "تعتمد النتائج الفعلية على نطاق كل مشروع وخط أساسه، ويجري قياسها وتوثيقها أثناء التنفيذ."),
  },
  {
    id: "sustainable-infrastructure",
    num: "07",
    title: t("Sustainable Infrastructure & Innovation", "البنية التحتية المستدامة والابتكار"),
    summary: t(
      "Together with partners, we explore and develop a new generation of waste and resource infrastructure, combining automation, AI and materials science to recover more value from every waste stream.",
      "نعمل مع شركائنا لاستكشاف وتطوير جيل جديد من البنى التحتية للنفايات والموارد، يجمع الأتمتة والذكاء الاصطناعي وعلوم المواد لاسترداد قيمة أكبر من كل تيار نفايات."
    ),
    bullets: [t("Advanced Material Recovery Facilities", "مرافق استرداد المواد المتقدمة"), t("Dark MRF concepts", "مفاهيم مرافق الاسترداد المؤتمتة"), t("Robotic segregation", "الفرز الروبوتي"), t("Upcycling and resource recovery", "إعادة التدوير النوعي واسترداد الموارد")],
    applications: [
      t("Bankable feasibility studies and design concepts", "دراسات جدوى ومفاهيم تصميم قابلة للتمويل"),
      t("Higher recovery rates and better material purity", "معدلات استرداد أعلى ونقاء أفضل للمواد"),
      t("New pathways to turn waste into products", "مسارات جديدة لتحويل النفايات إلى منتجات"),
    ],
    tech: ["Robotic Arm", "Dry Waste Segregation", "VivaTraq (BSF)", "Sustainable Tech Park"],
    relatedProjects: ["robotic-arm", "segregation", "bsf", "tech-park"],
    accentColor: "#ea580c",
    surfaceTint: "from-orange/15 via-transparent to-amber/10",
    frameworks: [t("Any claim that a material is “carbon-negative” must rest on a verified, independently reviewed lifecycle assessment. Some of these solutions are presented as concepts under development.", "يجب أن يستند أي ادعاء بأن مادة ما «سالبة الكربون» إلى تقييم دورة حياة متحقق منه وخاضع لمراجعة مستقلة. وبعض هذه الحلول مطروح كمفاهيم قيد التطوير.")],
    supportingNote: t("Actual outcomes depend on each project’s scope and baseline, and are measured and documented during delivery.", "تعتمد النتائج الفعلية على نطاق كل مشروع وخط أساسه، ويجري قياسها وتوثيقها أثناء التنفيذ."),
  },
];
export type WasteStage = {
  num: string;
  id: string;
  title: T;
  body: T;
  output: T;
  telemetry: T;
  color: string;
};

export const wasteToValueStages: WasteStage[] = [
  {
    num: "01",
    id: "generation",
    title: t("Waste Generation", "توليد النفايات"),
    body: t(
      "We study waste sources, volumes and composition through audits and measurement.",
      "ندرس مصادر النفايات وأحجامها ومكوناتها عبر عمليات التدقيق والقياس."
    ),
    output: t("Baseline of waste composition and volumes.", "خط أساس لتركيب النفايات وأحجامها."),
    telemetry: t("Source Audit · Composition Mix", "تدقيق المصدر · تركيب المواد"),
    color: "#64748b",
  },
  {
    num: "02",
    id: "collection",
    title: t("Collection", "الجمع"),
    body: t(
      "GPS-tracked collection runs on optimised routes, with a digital record for every trip.",
      "تنطلق عمليات الجمع المتتبعة بنظام GPS على مسارات محسّنة، مع سجل رقمي لكل رحلة."
    ),
    output: t("Digital collection records and optimised routes.", "سجلات جمع رقمية ومسارات محسّنة."),
    telemetry: t("GPS Fleet · Geofenced Trips", "أسطول GPS · رحلات بنطاق جغرافي"),
    color: "#08b6d4",
  },
  {
    num: "03",
    id: "segregation",
    title: t("Segregation", "الفرز"),
    body: t(
      "Waste is separated at source and in recovery facilities, with AI helping identify materials and brands.",
      "تُفصل النفايات عند المصدر وفي مرافق الاسترداد، مع مساعدة الذكاء الاصطناعي في التعرف على المواد والعلامات التجارية."
    ),
    output: t("Cleaner material streams and category-level data.", "مسارات مواد أنظف وبيانات على مستوى الفئات."),
    telemetry: t("AI Vision · Material & Brand ID", "رؤية ذكية · تحديد المادة والعلامة"),
    color: "#1463d6",
  },
  {
    num: "04",
    id: "recovery",
    title: t("Recovery", "الاسترداد"),
    body: t(
      "Dedicated facilities recover reusable, recyclable and treatable materials.",
      "تسترد المرافق المخصصة المواد القابلة لإعادة الاستخدام والتدوير والمعالجة."
    ),
    output: t("Weighed and documented recovered materials.", "مواد مستردة موزونة وموثقة."),
    telemetry: t("Connected Weighbridge · MRF Output", "ميزان متصل · مخرجات الاسترداد"),
    color: "#d97706",
  },
  {
    num: "05",
    id: "recycling",
    title: t("Recycling", "إعادة التدوير"),
    body: t(
      "Materials go to verified recyclers, with a digital chain of custody to the final destination.",
      "تنتقل المواد إلى جهات إعادة تدوير معتمدة، مع سلسلة حفظ رقمية حتى الوجهة النهائية."
    ),
    output: t("An auditable chain of custody.", "سلسلة حفظ قابلة للتدقيق."),
    telemetry: t("Recycler Verification · Custody Log", "تحقق المدوّر · سجل الحفظ"),
    color: "#0f9f76",
  },
  {
    num: "06",
    id: "impact-measurement",
    title: t("Environmental Impact Measurement", "قياس الأثر البيئي"),
    body: t(
      "We calculate landfill diversion and avoided emissions using recognised methodologies.",
      "نحسب نسبة التحويل عن المكبات والانبعاثات المتجنبة وفق منهجيات معترف بها."
    ),
    output: t("Verifiable impact indicators.", "مؤشرات أثر قابلة للتحقق."),
    telemetry: t("Diversion Rate · Avoided tCO₂e", "نسبة التحويل · الانبعاثات المتجنبة"),
    color: "#0d7a72",
  },
  {
    num: "07",
    id: "eligible-credits",
    title: t("Eligible Environmental Credits", "الأرصدة البيئية المؤهلة"),
    body: t(
      "We assess whether measured impact may qualify for environmental or carbon credits. Issuance is never guaranteed.",
      "نقيّم ما إذا كان الأثر المقاس مؤهلاً لأرصدة بيئية أو كربونية. ولا يُضمن الإصدار أبداً."
    ),
    output: t("Eligibility assessment and verification plan.", "تقييم الأهلية وخطة التحقق."),
    telemetry: t("Eligibility Review · MRV Plan", "مراجعة الأهلية · خطة MRV"),
    color: "#15803d",
  },
  {
    num: "08",
    id: "reporting",
    title: t("Reporting", "التقارير"),
    body: t(
      "Reports and dashboards serve management, regulators and stakeholders.",
      "تخدم التقارير ولوحات المعلومات الإدارة والجهات التنظيمية وأصحاب المصلحة."
    ),
    output: t("ESG, SDG and compliance reports.", "تقارير الحوكمة والاستدامة والامتثال."),
    telemetry: t("ESG · SDG · Compliance Ready", "تقارير ESG وSDG والامتثال"),
    color: "#10b981",
  },
];

export type SdgGoal = {
  num: number;
  title: T;
  color: string;
  description: T;
  indicators: T[];
  solutions: T[];
};

export const sdgGoals: SdgGoal[] = [
  {
    num: 6,
    title: t("Clean Water and Sanitation", "المياه النظيفة والنظافة الصحية"),
    color: "#26BDE2",
    description: t("Support water resource protection and water-efficiency solutions.", "دعم حماية الموارد المائية وحلول كفاءة استخدام المياه."),
    indicators: [t("Water saved", "المياه الموفّرة"), t("Reduction in waste-related pollution", "الحد من التلوث المرتبط بالنفايات")],
    solutions: [t("Watraq water monitoring", "منصة Watraq لمراقبة المياه"), t("Leachate & landfill pollution prevention", "الوقاية من تلوث المياه بالنفايات")],
  },
  {
    num: 7,
    title: t("Affordable and Clean Energy", "طاقة نظيفة وبأسعار معقولة"),
    color: "#FCC30B",
    description: t("Support energy recovery from organic waste where viable and energy efficiency in operations.", "دعم استرداد الطاقة من النفايات العضوية حيثما أمكن وكفاءة الطاقة في العمليات."),
    indicators: [t("Energy recovered", "الطاقة المستردة"), t("Energy consumption reduced", "انخفاض استهلاك الطاقة")],
    solutions: [t("Organic stream valorisation", "تثمين مسارات النفايات العضوية"), t("Optimised collection routing & facility efficiency", "تحسين مسارات الجمع وكفاءة المرافق")],
  },
  {
    num: 8,
    title: t("Decent Work and Economic Growth", "العمل اللائق ونمو الاقتصاد"),
    color: "#A21942",
    description: t("Support economic opportunities in recycling value chains and improve working conditions.", "دعم الفرص الاقتصادية في سلاسل قيمة التدوير وتحسين ظروف العمل."),
    indicators: [t("Jobs supported", "الوظائف المدعومة"), t("Economic value of recovered materials", "القيمة الاقتصادية للمواد المستردة")],
    solutions: [t("Formalised digital waste value chains", "سلاسل قيمة رقمية منظمة للنفايات"), t("Automated sorting reducing manual hazard", "الفرز الآلي لتقليل المخاطر اليدوية")],
  },
  {
    num: 9,
    title: t("Industry, Innovation and Infrastructure", "الصناعة والابتكار والهياكل الأساسية"),
    color: "#FD6925",
    description: t("Provide smart waste infrastructure, AI and environmental data platforms.", "توفير بنية تحتية ذكية للنفايات ومنصات الذكاء الاصطناعي والبيانات البيئية."),
    indicators: [t("Facilities digitalised", "المرافق المُرقمنة"), t("Share of digitally tracked data", "نسبة البيانات المتتبعة رقمياً")],
    solutions: [t("WASTRAQ intelligence platform", "منصة الذكاء WASTRAQ"), t("Robotic sorting & Dark MRF engineering", "الفرز الروبوتي وهندسة مرافق الاسترداد المؤتمتة")],
  },
  {
    num: 11,
    title: t("Sustainable Cities and Communities", "مدن ومجتمعات محلية مستدامة"),
    color: "#FD9D24",
    description: t("Build integrated municipal solid waste systems that reduce reliance on landfill.", "بناء أنظمة متكاملة للنفايات البلدية الصلبة تقلل الاعتماد على المكبات."),
    indicators: [t("Landfill diversion rate", "معدل التحويل عن المكبات"), t("Collection coverage", "تغطية خدمات الجمع")],
    solutions: [t("Municipal Sustainability Solutions", "حلول الاستدامة البلدية"), t("GPS-tracked municipal fleet systems", "أنظمة تتبع الأساطيل البلدية")],
  },
  {
    num: 12,
    title: t("Responsible Consumption and Production", "الاستهلاك والإنتاج المسؤولان"),
    color: "#BF8B2E",
    description: t("Support circular economy, EPR, waste minimisation and sustainability reporting.", "دعم الاقتصاد الدائري ومسؤولية المنتج الممتدة وتقليل النفايات وتقارير الاستدامة."),
    indicators: [t("Recycling rate", "معدل إعادة التدوير"), t("Waste per unit of output", "النفايات لكل وحدة إنتاج")],
    solutions: [t("EPR plastic traceability", "تتبع البلاستيك ضمن مسؤولية المنتج الممتدة"), t("ESG & CSR structured reporting", "تقارير الحوكمة البيئية والاستدامة")],
  },
  {
    num: 13,
    title: t("Climate Action", "العمل المناخي"),
    color: "#3F7E44",
    description: t("Deliver emissions accounting, Net Zero strategies and avoided landfill methane.", "تقديم محاسبة الانبعاثات واستراتيجيات الحياد الصفري وتجنب ميثان المكبات."),
    indicators: [t("Avoided emissions (tCO₂e)", "الانبعاثات المتجنبة (طن مكافئ CO₂)")],
    solutions: [t("Corporate Net Zero & Scope 1–3 roadmaps", "خرائط الحياد الصفري ونطاقات 1–3"), t("KARBANTRAQ (Upcoming) & impact measurement", "منصة KARBANTRAQ (قادمة) وقياس الأثر")],
  },
  {
    num: 15,
    title: t("Life on Land", "الحياة في البر"),
    color: "#56C02B",
    description: t("Help reduce soil and ecosystem pollution and monitor plantation and nature-based projects.", "المساهمة في تقليل تلوث التربة والنظم البيئية ومراقبة مشاريع التشجير والطبيعة."),
    indicators: [t("Land restored", "الأراضي المُستعادة"), t("Trees monitored", "الأشجار المراقَبة")],
    solutions: [t("KARBANTRAQ plantation monitoring (Upcoming)", "مراقبة التشجير عبر KARBANTRAQ (قادمة)"), t("Plastic leakage & soil pollution prevention", "منع تسرب البلاستيك وتلوث التربة")],
  },
  {
    num: 17,
    title: t("Partnerships for the Goals", "عقد الشراكات لتحقيق الأهداف"),
    color: "#19486A",
    description: t("Bring governments, private-sector organisations and research institutions together to accelerate circular transition.", "جمع الحكومات ومؤسسات القطاع الخاص والمراكز البحثية لتسريع التحول الدائري."),
    indicators: [t("Active partnerships", "الشراكات الفاعلة"), t("Shared data", "البيانات المشتركة")],
    solutions: [t("Integrated multi-stakeholder circular programmes", "برامج دائرية متكاملة متعددة الأطراف"), t("Shared digital chain-of-custody ecosystems", "منظومات رقمية مشتركة لسلسلة الحفظ")],
  },
];

export type UaePolicy = {
  id: string;
  scope: "UAE" | "Dubai";
  name: T;
  timeframe: string;
  target: T;
  mpro9Alignment: T;
};

export const uaePolicies: UaePolicy[] = [
  {
    id: "net-zero-2050",
    scope: "UAE",
    name: t("UAE Net Zero by 2050 Strategic Initiative", "المبادرة الاستراتيجية للحياد المناخي 2050"),
    timeframe: "2050",
    target: t(
      "National pathway to achieve net-zero greenhouse gas emissions by 2050 across six core sectors including waste, industry, power, transport, buildings and agriculture.",
      "مسار وطني لتحقيق الحياد الصفري لانبعاثات غازات الدفيئة بحلول عام 2050 عبر ستة قطاعات رئيسية تشمل النفايات والصناعة والطاقة والنقل والمباني والزراعة."
    ),
    mpro9Alignment: t(
      "Supports organisations with Scope 1–3 accounting, landfill methane avoidance tracking and verifiable waste diversion analytics.",
      "يدعم المؤسسات عبر محاسبة انبعاثات النطاق 1–3 وتتبع تجنب ميثان المكبات وتحليلات تحويل النفايات القابلة للتحقق."
    ),
  },
  {
    id: "circular-economy-policy",
    scope: "UAE",
    name: t("UAE Circular Economy Policy (2021–2031)", "سياسة الإمارات للاقتصاد الدائري (2021–2031)"),
    timeframe: "2021–2031",
    target: t(
      "Ten-year multisectoral framework shifting from linear 'take-make-dispose' models toward sustainable production and consumption across infrastructure, transport, manufacturing and food.",
      "إطار عشري متعدد القطاعات للتحول من النموذج الخطي إلى الإنتاج والاستهلاك المستدامين في البنية التحتية والنقل والتصنيع والغذاء."
    ),
    mpro9Alignment: t(
      "Enables closed-loop material traceability, EPR plastic recovery and digital chain-of-custody via WASTRAQ and automated sorting.",
      "يمكّن تتبع المواد في دورة مغلقة واسترداد البلاستيك وسلاسل الحفظ الرقمية عبر WASTRAQ والفرز الآلي."
    ),
  },
  {
    id: "dubai-clean-energy",
    scope: "Dubai",
    name: t("Dubai Clean Energy Strategy 2050", "استراتيجية دبي للطاقة النظيفة 2050"),
    timeframe: "2030 / 2050",
    target: t(
      "Targets 25% clean energy in Dubai's energy mix by 2030 and 75% by 2050, aiming to establish the lowest carbon footprint globally.",
      "تستهدف رفع حصة الطاقة النظيفة في مزيج الطاقة بدبي إلى 25% بحلول 2030 و75% بحلول 2050 لتحقيق أقل بصمة كربونية عالمياً."
    ),
    mpro9Alignment: t(
      "Supports industrial energy efficiency, smart resource telemetry and organic waste-to-energy feedstock preparation where viable.",
      "يدعم كفاءة الطاقة الصناعية والقياس الذكي للموارد وتهيئة مسارات النفايات العضوية لاسترداد الطاقة حيثما أمكن."
    ),
  },
  {
    id: "dubai-waste-strategy",
    scope: "Dubai",
    name: t("Dubai Integrated Waste Management Strategy 2021–2041", "استراتيجية دبي المتكاملة لإدارة النفايات 2021–2041"),
    timeframe: "2021–2041",
    target: t(
      "Long-term blueprint to reduce waste generation, divert waste away from landfills, modernise collection fleets and expand resource and energy recovery.",
      "خطة طويلة الأمد لخفض توليد النفايات وتحويلها عن المكبات وتحديث أساطيل الجمع وتوسيع استرداد الموارد والطاقة."
    ),
    mpro9Alignment: t(
      "Provides GPS fleet optimisation, AI material identification, connected weighbridges and automated MRF sorting engineering.",
      "يوفر تحسين أساطيل الجمع بنظام GPS والتعرف الذكي على المواد والموازين المتصلة وهندسة الفرز الآلي."
    ),
  },
  {
    id: "uae-ndc",
    scope: "UAE",
    name: t("UAE Nationally Determined Contributions (NDC)", "المساهمات المحددة وطنياً لدولة الإمارات"),
    timeframe: "Paris Agreement",
    target: t(
      "Progressively strengthened national climate pledges establishing multi-year greenhouse gas reduction checkpoints across government and enterprise sectors.",
      "تعهدات مناخية وطنية متصاعدة تضع محطات قياس متعددة السنوات لخفض انبعاثات غازات الدفيئة عبر القطاعات الحكومية والخاصة."
    ),
    mpro9Alignment: t(
      "Delivers structured activity data and auditable ESG reporting that help organisations measure progress against decarbonisation milestones.",
      "يوفّر بيانات نشاط منظمة وتقارير ESG قابلة للتدقيق لمساعدة المؤسسات على قياس التقدم نحو مستهدفات خفض الانبعاثات."
    ),
  },
  {
    id: "green-agenda-2030",
    scope: "UAE",
    name: t("UAE Green Agenda 2030", "الأجندة الخضراء لدولة الإمارات 2030"),
    timeframe: "2030",
    target: t(
      "Overarching national blueprint for transitioning into a competitive, low-carbon green economy while preserving natural resources and quality of life.",
      "مخطط وطني شامل للتحول إلى اقتصاد أخضر تنافسي منخفض الكربون مع صون الموارد الطبيعية وجودة الحياة."
    ),
    mpro9Alignment: t(
      "Connects environmental intelligence platforms, water monitoring and circular industrial infrastructure to turn sustainability into measurable economic value.",
      "يربط منصات الذكاء البيئي ومراقبة المياه والبنية التحتية الدائرية لتحويل الاستدامة إلى قيمة اقتصادية قابلة للقياس."
    ),
  },
  {
    id: "dubai-d33",
    scope: "Dubai",
    name: t("Dubai Economic Agenda (D33)", "أجندة دبي الاقتصادية (D33)"),
    timeframe: "2023–2033",
    target: t(
      "Decade-long economic roadmap aiming to double the size of Dubai's economy by 2033 while accelerating innovation, advanced technology and sustainable global trade.",
      "خارطة طريق اقتصادية لعقد كامل تهدف إلى مضاعفة حجم اقتصاد دبي بحلول 2033 مع تسريع الابتكار والتقنيات المتقدمة والتجارة المستدامة."
    ),
    mpro9Alignment: t(
      "Headquartered in Dubai, MPRO 9 engineers scalable sustainability technology and circular economy infrastructure for enterprises operating across regional and global corridors.",
      "انطلاقاً من مقرها في دبي، تهندس MPRO 9 تقنيات استدامة وبنية تحتية للاقتصاد الدائري قابلة للتوسع للمؤسسات الإقليمية والدولية."
    ),
  },
];
