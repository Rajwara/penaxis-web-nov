// Arabic: Blog page and blog post labels, post titles/excerpts/categories.
// Keys are the exact English text rendered by the components; values are Arabic.
const blogUi: Record<string, string> = {
  // Banner (ContactBanner on /blog)
  "From the blog": "من المدونة",
  "Penaxis Insights": "رؤى Penaxis",
  "Notes from the projects we build, the teams we work with, and what we're learning about shipping software and AI products well.":
    "ملاحظات من المشاريع التي نبنيها والفرق التي نعمل معها، وما نتعلّمه عن إطلاق برمجيات ومنتجات ذكاء اصطناعي بجودة عالية.",

  // Blog index
  "Featured article": "مقال مميّز",
  "Read Blog": "اقرأ المقال",
  "Archive": "الأرشيف",
  "Browse by topic": "تصفّح حسب الموضوع",
  "Search articles": "ابحث في المقالات",
  "Filter posts by category": "تصفية المقالات حسب الفئة",
  "All": "الكل",
  "No articles match your search.": "لا توجد مقالات تطابق بحثك.",
  "No posts in this category yet.": "لا توجد مقالات في هذه الفئة بعد.",
  "Previous": "السابق",
  "Next Blog": "المقال التالي",

  // Single post labels
  "Written by": "بقلم",
  "Category": "الفئة",
  "Published": "تاريخ النشر",
  "Reading time": "مدة القراءة",

  // Author (lib/blog.ts)
  "Penaxis Team": "فريق Penaxis",

  // WordPress posts: "In English" label on the Arabic blog, and the Arabic
  // name of a category when an Arabic post uses the English category
  "In English": "بالإنجليزية",
  "AI & Automation": "الذكاء الاصطناعي والأتمتة",
  "Practical notes from the Penaxis team on AI-powered MVPs, custom software, digital transformation and sales growth.":
    "ملاحظات عملية من فريق Penaxis حول المنتجات الأولية (MVP) المدعومة بالذكاء الاصطناعي، والبرمجيات المخصّصة، والتحول الرقمي، ونمو المبيعات.",

  // Categories
  "AI & MVP Development": "الذكاء الاصطناعي وتطوير المنتجات الأولية",
  "Digital Transformation": "التحول الرقمي",
  "Engineering": "الهندسة",
  "Growth": "النمو",

  // Read times
  "5 min read": "5 دقائق قراءة",
  "6 min read": "6 دقائق قراءة",
  "7 min read": "7 دقائق قراءة",

  // Post titles and excerpts (lib/data.ts insights)
  "How to Validate a Startup Idea With a 5-Day MVP Sprint": "كيف تختبر فكرة شركتك الناشئة عبر سباق MVP لمدة 5 أيام",
  "Most founders don't need six months and a six-figure budget to find out if an idea works. Here's how a tightly scoped MVP sprint gets you a real answer in days, not quarters.":
    "لا يحتاج معظم المؤسسين إلى ستة أشهر وميزانية بستة أرقام ليعرفوا ما إذا كانت فكرتهم ناجحة. إليك كيف يمنحك سباق MVP محدد النطاق بدقة إجابة حقيقية خلال أيام، لا أرباع سنة.",

  "Bespoke Software vs. Off-the-Shelf Tools: How to Choose": "البرمجيات المخصّصة أم الأدوات الجاهزة: كيف تختار؟",
  "Off-the-shelf tools get you moving fast, but they can start working against you the moment your process doesn't fit their defaults. Here's a practical way to decide which path makes sense.":
    "تتيح لك الأدوات الجاهزة الانطلاق بسرعة، لكنها قد تبدأ بالعمل ضدك بمجرد ألّا تتوافق عملياتك مع إعداداتها الافتراضية. إليك طريقة عملية لتحديد المسار الأنسب.",

  "What We've Learned Shipping 50+ Products: Lessons From Our Engineering Team": "ما تعلّمناه من إطلاق أكثر من 50 منتجًا: دروس من فريقنا الهندسي",
  "Patterns repeat across client work more than you'd expect. Here are the habits that consistently separate projects that ship on time from the ones that drift.":
    "تتكرر الأنماط في مشاريع العملاء أكثر مما تتوقع. إليك العادات التي تفصل باستمرار بين المشاريع التي تُسلَّم في موعدها وتلك التي تنحرف عن مسارها.",

  "Turning Case Studies Into Pipeline: A Practical Guide": "تحويل دراسات الحالة إلى فرص مبيعات: دليل عملي",
  "A case study that only lives on your website isn't doing its job. Here's how to structure, publish, and reuse your proof of work so it actually generates conversations.":
    "دراسة الحالة التي لا توجد إلا على موقعك الإلكتروني لا تؤدي دورها. إليك كيف تنظّم أدلة إنجازاتك وتنشرها وتعيد استخدامها لتولّد محادثات فعلية.",

  "How Software Teams Stay Up to Date Without Chasing Every Trend": "كيف تواكب فرق البرمجيات المستجدات دون اللهاث وراء كل صيحة",
  "New frameworks and AI tools show up every month. Here's the filter we use internally to decide what's actually worth adopting, and what's just noise.":
    "تظهر أطر عمل وأدوات ذكاء اصطناعي جديدة كل شهر. إليك المعيار الذي نعتمده داخليًا لنحدد ما يستحق التبنّي فعلًا، وما هو مجرد ضجيج.",

  "CRM Migration Checklist: Moving Off Spreadsheets Without Losing Data": "قائمة التحقق لنقل نظام CRM: التخلي عن جداول البيانات دون فقدان البيانات",
  "Spreadsheet CRMs break down quietly, long before anyone notices. This is the checklist we run with clients before, during, and after a migration.":
    "تتعطل أنظمة CRM القائمة على جداول البيانات بصمت، قبل أن يلاحظ أحد ذلك بوقت طويل. هذه هي قائمة التحقق التي نعتمدها مع عملائنا قبل عملية النقل وأثناءها وبعدها.",
};

// Reading times of WordPress posts ("12 min read") on the Arabic blog.
for (let n = 1; n <= 60; n++) {
  const key = `${n} min read`;
  if (!(key in blogUi)) blogUi[key] = n === 1 ? "دقيقة قراءة واحدة" : n === 2 ? "دقيقتان قراءة" : n <= 10 ? `${n} دقائق قراءة` : `${n} دقيقة قراءة`;
}

export default blogUi;
