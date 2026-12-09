import type { T } from "./content";

const t = (en: string, ar: string): T => ({ en, ar });

export type ArticleSection = {
  heading: T;
  paragraphs: T[];
};

export type InsightArticle = {
  slug: string;
  category: "circular-economy" | "waste-management" | "epr-regulations";
  categoryLabel: T;
  title: T;
  subtitle: T;
  readTime: T;
  accent: string;
  keyPoints: T[];
  sections: ArticleSection[];
  relatedSolutionId: string;
  relatedLabel: T;
};

export const insights: InsightArticle[] = [
  {
    slug: "from-take-make-dispose-to-a-system-that-keeps-value",
    category: "circular-economy",
    categoryLabel: t("Circular Economy", "الاقتصاد الدائري"),
    title: t(
      'From "take, make, dispose" to a system that keeps value.',
      "من «الاستخراج والتصنيع والتخلص» إلى منظومة تحفظ القيمة."
    ),
    subtitle: t(
      "A practical introduction to circular economy principles and measurable implementation.",
      "مقدمة عملية لمبادئ الاقتصاد الدائري والتنفيذ القابل للقياس."
    ),
    readTime: t("4 min read", "4 دقائق قراءة"),
    accent: "#0f9f76",
    keyPoints: [
      t(
        "Linear material flows treat post-use outputs as disposal costs rather than recoverable feedstock.",
        "تتعامل التدفقات الخطية مع المخلفات بوصفها تكلفة تخلص بدلاً من كونها مواد أولية قابلة للاسترداد."
      ),
      t(
        "Circularity requires measurable data across generation, segregation, recovery and verified end-use.",
        "يتطلب الاقتصاد الدائري بيانات قابلة للقياس عبر مراحل التوليد والفرز والاسترداد والاستخدام النهائي الموثق."
      ),
      t(
        "Connecting operational engineering with digital traceability prevents downcycling and unverified claims.",
        "يربط التكامل بين الهندسة التشغيلية والتتبع الرقمي المسارات المادية بالتحقق الفعلي ويمنع الادعاءات غير الموثقة."
      ),
    ],
    sections: [
      {
        heading: t("Why linear systems leak economic and environmental value", "لماذا تفقد الأنظمة الخطية القيمة الاقتصادية والبيئية"),
        paragraphs: [
          t(
            "For decades, industrial and municipal systems operated on a straightforward linear model: extract raw materials, manufacture products, consume them, and dispose of the remainder. Once mixed materials enter conventional disposal streams, contamination rises and recovery becomes technically harder and costlier.",
            "لعقود طويلة، عملت الأنظمة الصناعية والبلدية وفق نموذج خطي بسيط: استخراج المواد الخام، تصنيع المنتجات، استهلاكها، ثم التخلص من الباقي. وبمجرد اختلاط المواد في مسارات التخلص التقليدية، يرتفع التلوث وتصبح عملية الاسترداد أكثر صعوبة وتكلفة."
          ),
          t(
            "Shifting toward a circular economy does not mean relying solely on downstream recycling bins. It means designing collection, segregation, recovery and reporting as one connected system so materials stay in productive circulation for as long as possible.",
            "لا يعني التحول نحو الاقتصاد الدائري الاكتفاء بحاويات التدوير في نهاية المسار، بل تصميم الجمع والفرز والاسترداد والتقارير كمنظومة مترابطة تُبقي المواد في دورة إنتاجية لأطول فترة ممكنة."
          ),
        ],
      },
      {
        heading: t("Four practical steps from concept to measurable circularity", "أربع خطوات عملية من المفهوم إلى الدائرية القابلة للقياس"),
        paragraphs: [
          t(
            "First, establish an honest baseline through waste audits and composition studies. You cannot improve recovery rates without knowing which polymers, organics, metals and paper fractions are actually present.",
            "أولاً، يجب بناء خط أساس دقيق عبر تدقيق النفايات ودراسات التركيب. فلا يمكن تحسين معدلات الاسترداد دون معرفة نسب البلاستيك والمواد العضوية والمعادن والورق الفعلية."
          ),
          t(
            "Second, separate streams as early as possible—at the source and through automated optical or robotic sorting at recovery facilities—to preserve material purity. Third, connect weighbridges and transport logs so every kilogram diverted has an auditable chain of custody to verified recyclers. Finally, translate verified diversion into environmental and ESG indicators using transparent methodologies.",
            "ثانياً، فصل المسارات في أبكر مرحلة ممكنة عند المصدر وعبر الفرز البصري والروبوتي في مرافق الاسترداد للحفاظ على نقاء المواد. ثالثاً، ربط الموازين الأرضية وسجلات النقل لتوثيق سلسلة الحفظ لكل كيلوغرام محوّل. وأخيراً، ترجمة التحويل الموثق إلى مؤشرات بيئية وتقارير ESG وفق منهجيات شفافة."
          ),
        ],
      },
    ],
    relatedSolutionId: "sustainable-infrastructure",
    relatedLabel: t("Explore Sustainable Infrastructure", "استكشف البنية التحتية المستدامة"),
  },
  {
    slug: "modern-waste-management-why-efficiency-starts-with-data",
    category: "waste-management",
    categoryLabel: t("Waste Management", "إدارة النفايات"),
    title: t(
      "Modern waste management: why efficiency starts with data.",
      "إدارة النفايات الحديثة: لماذا تبدأ الكفاءة من البيانات."
    ),
    subtitle: t(
      "How digitalisation and tracking can support lower costs and improved recovery rates.",
      "كيف تدعم الرقمنة والتتبع خفض التكاليف ورفع معدلات الاسترداد."
    ),
    readTime: t("4 min read", "4 دقائق قراءة"),
    accent: "#1463d6",
    keyPoints: [
      t(
        "Unmonitored collection routes and paper weighbridge tickets create blind spots across municipal and enterprise operations.",
        "تؤدي مسارات الجمع غير المراقبة وتذاكر الموازين الورقية إلى فجوات رؤية في العمليات البلدية والمؤسسية."
      ),
      t(
        "GPS, geofencing and automated weight capture create a single operational record for every vehicle and material stream.",
        "يوفّر تتبع GPS والنطاقات الجغرافية وتسجيل الأوزان الآلي سجلاً تشغيلياً موحداً لكل مركبة ومسار مواد."
      ),
      t(
        "Computer vision on sorting lines turns visual inspection into structured category and brand-level datasets.",
        "تحوّل الرؤية الحاسوبية على خطوط الفرز الفحص البصري إلى بيانات منظمة حسب الفئة والعلامة التجارية."
      ),
    ],
    sections: [
      {
        heading: t("Closing the visibility gap between bins, trucks and facilities", "سد فجوة الرؤية بين الحاويات والشاحنات والمرافق"),
        paragraphs: [
          t(
            "In conventional waste operations, collection schedules, route compliance, bin fill patterns and recovery facility weigh-ins often sit in separate spreadsheets or manual logbooks. Without connected telemetry, operators struggle to identify under-utilised routes, high-contamination zones or bottlenecks at transfer stations.",
            "في العمليات التقليدية، غالباً ما تتوزع جداول الجمع والالتزام بالمسارات وأوزان المرافق على سجلات ورقية أو ملفات متفرقة. ودون قياس رقمي متصل، يصعب تحديد المسارات غير الفعالة أو مناطق التلوث المرتفع أو نقاط الاختناق."
          ),
          t(
            "Digitalising the chain—from GPS-tracked vehicles and geofenced pickups to connected weighbridges—turns day-to-day logistics into structured operational intelligence.",
            "تُحوّل رقمنة السلسلة—من المركبات المتتبعة بنظام GPS ونقاط الجمع المحددة جغرافياً إلى الموازين المتصلة—العمليات اللوجستية اليومية إلى ذكاء تشغيلي منظم."
          ),
        ],
      },
      {
        heading: t("Where AI identification meets facility engineering", "حيث يلتقي التعرف بالذكاء الاصطناعي مع هندسة المرافق"),
        paragraphs: [
          t(
            "Once collected materials arrive at a Material Recovery Facility (MRF), efficiency depends on throughput and sorting accuracy. Computer vision systems such as Sortiva AI and real-time PET bottle detection examine mixed conveyor streams, classifying polymers and packaging formats continuously.",
            "عند وصول المواد المجمعة إلى مرفق استرداد المواد، تعتمد الكفاءة على سرعة التدفق ودقة الفرز. وتفحص أنظمة الرؤية الحاسوبية التدفقات المختلطة على السيور لتصنيف البوليمرات والعبوات باستمرار."
          ),
          t(
            "When paired with platforms like WASTRAQ, facility managers and sustainability teams see what entered the gate, what was recovered by category, and where material moved next—supporting both operational cost control and verifiable environmental reporting.",
            "وعند ربطها بمنصات مثل WASTRAQ، يرى مديرو المرافق وفرق الاستدامة ما دخل المرفق وما تم استرداده حسب الفئة وإلى أين انتقلت المواد، مما يدعم ضبط التكاليف وإعداد التقارير الموثوقة."
          ),
        ],
      },
    ],
    relatedSolutionId: "smart-waste-tech",
    relatedLabel: t("Explore Smart Waste Technology", "استكشف تقنيات النفايات الذكية"),
  },
  {
    slug: "extended-producer-responsibility-what-manufacturers-and-importers-need-to-know",
    category: "epr-regulations",
    categoryLabel: t("EPR Regulations", "لوائح مسؤولية المنتج الممتدة"),
    title: t(
      "Extended Producer Responsibility: what manufacturers and importers need to know.",
      "مسؤولية المنتج الممتدة: ما يحتاج المصنّعون والمستوردون إلى معرفته."
    ),
    subtitle: t(
      "An overview of EPR principles and preparation.",
      "نظرة عامة على مبادئ مسؤولية المنتج الممتدة والاستعداد لها."
    ),
    readTime: t("5 min read", "5 دقائق قراءة"),
    accent: "#08b6d4",
    keyPoints: [
      t(
        "EPR shifts end-of-life packaging and product recovery responsibility upstream to producers, brand owners and importers.",
        "تنقل لوائح EPR مسؤولية استرداد العبوات والمنتجات في نهاية عمرها إلى المنتجين وأصحاب العلامات التجارية والمستوردين."
      ),
      t(
        "Credible compliance depends on verifiable material traceability and verified recycler documentation—not estimates.",
        "يعتمد الامتثال الموثوق على تتبع فعلي للمواد وتوثيق جهات التدوير المعتمدة، وليس على التقديرات."
      ),
      t(
        "Digital platforms connecting brand-wise segregation, weighbridges and chain-of-custody records simplify audit readiness.",
        "تُبسّط المنصات الرقمية التي تربط الفرز حسب العلامة التجارية والموازين وسجلات سلسلة الحفظ الجاهزية للتدقيق."
      ),
    ],
    sections: [
      {
        heading: t("Understanding the core principle behind EPR", "فهم المبدأ الأساسي لمسؤولية المنتج الممتدة"),
        paragraphs: [
          t(
            "Extended Producer Responsibility (EPR) is a policy approach under which manufacturers, brand owners and importers take structured responsibility for the post-consumer lifecycle of the packaging and materials they place on the market. Rather than leaving collection and recovery solely to municipal budgets, EPR frameworks encourage better packaging design and verifiable material recovery.",
            "مسؤولية المنتج الممتدة (EPR) هي نهج تنظيمي يتحمل بموجبه المصنّعون وأصحاب العلامات التجارية والمستوردون مسؤولية منظمة عن مرحلة ما بعد الاستهلاك للعبوات والمواد التي يطرحونها في السوق، مما يشجع على تحسين تصميم العبوات وتوثيق الاسترداد الفعلي."
          ),
        ],
      },
      {
        heading: t("Preparing operations for verifiable traceability", "تهيئة العمليات للتتبع القابل للتحقق"),
        paragraphs: [
          t(
            "For obligated organisations, readiness starts with mapping packaging volumes by polymer and format, partnering with compliant collection and recovery channels, and ensuring that every transfer between aggregators and recyclers is backed by weight and batch documentation.",
            "تبدأ الجاهزية للمؤسسات المعنية بحصر كميات العبوات حسب نوع البوليمر والشكل، والتعاون مع قنوات جمع واسترداد متوافقة، وضمان توثيق كل عملية تسليم بين المجمّعين والمدوّرين بسجلات الأوزان والدفعات."
          ),
          t(
            "Digital infrastructure plays a decisive role here. Through AI-assisted brand and material identification, weighbridge integration and recycler verification workflows inside WASTRAQ, organisations can maintain transparent chain-of-custody records ready for compliance reviews.",
            "وتؤدي البنية التحتية الرقمية دوراً حاسماً هنا؛ فمن خلال التعرف المدعوم بالذكاء الاصطناعي على العلامات التجارية والمواد، وربط الموازين، ومسارات التحقق من المدوّرين ضمن منصة WASTRAQ، تستطيع المؤسسات حفظ سجلات سلسلة حفظ شفافة وجاهزة لمراجعات الامتثال."
          ),
        ],
      },
    ],
    relatedSolutionId: "epr",
    relatedLabel: t("Explore EPR Solutions", "استكشف حلول مسؤولية المنتج الممتدة"),
  },
];
