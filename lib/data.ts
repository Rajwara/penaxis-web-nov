// Shared slugify helper — turns an industry title into a URL-safe anchor id,
// e.g. "Software, IT & SaaS" -> "software-it-saas". Used by both the
// /industries page (to set the anchor) and the mobile nav accordion (to
// link straight to it).
export function slugify(str: string) {
  return str
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Left navigation capsule — primary destinations
export const navLeft = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Case Studies", href: "/case-studies" },
];

// Right navigation capsule — About (quiet, with a small hover dropdown for
// the two About-style pages) + Start a Project (primary CTA)
export const navRight = [
  {
    label: "About",
    href: "/who-we-are",
    children: [
      { label: "Who We Are", href: "/who-we-are" },
      { label: "Game Changers", href: "/game-changers" },
      { label: "Careers", href: "/careers" },
    ],
  },
];

export const navCta = { label: "Contact Us", href: "/contact-us" };

// Kept for mobile full-screen menu — same destinations plus Team,
// per the spec's note that Team/Insights stay out of primary desktop nav for now
export const navMobile = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Game Changers", href: "/game-changers" },
  { label: "Who We Are", href: "/who-we-are" },
  { label: "Careers", href: "/careers" },
  { label: "Our Team", href: "#team" },
];

export const stats = [
  { value: "5", suffix: " Days", prefix: "", label: "Average MVP launch timeline" },
  { value: "4", suffix: " Core Verticals", prefix: "", label: "Strategy, Design, Technology, Growth" },
  { value: "12", suffix: "+", prefix: "", label: "Industries Served" },
  { value: "100", suffix: "%", prefix: "", label: "Milestones delivered on time" },
  { value: "50", suffix: "+", prefix: "", label: "Websites, platforms, or CRMs launched" },
];

export const missionVision = [
  {
    label: "Mission",
    icon: "target",
    copy: "To build practical, AI-powered digital solutions that help businesses grow with clarity, speed, and impact.",
  },
  {
    label: "Vision",
    icon: "eye",
    copy: "To become a trusted partner for businesses seeking smarter technology, stronger execution, and sustainable growth.",
  },
];

export const momentum = [
  { period: "Q2 2025", value: 6, image: "/images/who-we-are/momentum-q2-2025.webp" },
  { period: "Q3 2025", value: 13, image: "/images/who-we-are/momentum-q3-2025.webp" },
  { period: "Q4 2025", value: 17 },
  { period: "Q1 2026", value: 22, image: "/images/who-we-are/momentum-q1-2026.webp" },
  { period: "Q2 2026", value: 28, image: "/images/who-we-are/momentum-q2-2026.webp" },
];

export const regions = [
  { id: 1, name: "North America", detail: "USA, Canada", x: 21, y: 36 },
  { id: 2, name: "Europe", detail: "UK, Germany, Netherlands, Ireland", x: 47, y: 30 },
  { id: 3, name: "GCC", detail: "KSA, Qatar, UAE", x: 58, y: 45 },
  { id: 4, name: "Pakistan", detail: "Pakistan", x: 66, y: 42 },
  { id: 5, name: "India", detail: "India", x: 70, y: 47 },
  { id: 6, name: "Australia", detail: "Australia", x: 82, y: 74 },
  { id: 7, name: "New Zealand", detail: "New Zealand", x: 90, y: 78 },
  { id: 8, name: "South Africa", detail: "South Africa", x: 51, y: 68 },
  { id: 9, name: "Argentina", detail: "Argentina", x: 30, y: 76 },
];

export const geoStats = [
  { value: "9", label: "Regions" },
  { value: "14+", label: "Countries" },
  { value: "Global", label: "Presence" },
];

export const services = [
  {
    number: "01",
    slug: "ai-mvp",
    title: "AI-Powered MVP Development",
    short:
      "Turning ideas into launch-ready SaaS products, AI assistants, automation tools, and scalable MVPs built for real-world validation and growth.",
    long: "We transform concepts into scalable digital products with practical AI built in. From SaaS tools and dashboards to AI assistants and automation platforms, we build launch-ready MVPs focused on essential functionality, speed to market, and measurable business value.",
    heroImage: "/images/services/ai-mvp-about.webp",
    listImage: "/images/services/ai-mvp-list.webp", // services list (homepage, /services)
    highlightImage: "/images/services/ai-mvp-highlight.webp",
    pillars: [
      {
        title: "Product Discovery & MVP Strategy",
        copy: "Defining the problem, target users, core features, and roadmap before development begins.",
        image: "/images/services/pillar-product-discovery-mvp-strategy.webp",
      },
      {
        title: "SaaS & Custom MVP Development",
        copy: "Building responsive platforms, portals, dashboards, and web products with the right features first.",
        image: "/images/services/pillar-saas-custom-mvp-development.webp",
      },
      {
        title: "AI Assistants & Intelligent Features",
        copy: "Integrating chatbots, knowledge assistants, document intelligence, content generation, and smart workflows.",
        image: "/images/services/pillar-ai-assistants-intelligent-features.webp",
      },
      {
        title: "Automation & Third-Party Integrations",
        copy: "Connecting APIs, CRMs, payment systems, communication tools, and business platforms.",
        image: "/images/services/pillar-automation-third-party-integrations.webp",
      },
    ],
    engagements: ["Rapid prototype / proof of concept", "End-to-End MVP Build", "MVP Enhancement & AI Integration", "Post-Launch Support & Iteration"],
    stack: ["Claude", "Gemini", "Firebase", "Next.js", "Stripe", "Supabase", "LangChain", "Vercel", "Azure", "AWS", "Docker", "Zapier"],
  },
  {
    number: "02",
    slug: "digital-transformation",
    title: "Digital Transformation",
    short:
      "Helping businesses improve how they operate and grow through business analysis, process optimization, workflow automation, social media marketing, and a stronger digital presence.",
    long: "From business analysis and digital strategy to workflow automation and social media marketing, we help businesses improve efficiency, strengthen their digital presence, and build a more scalable foundation for growth.",
    heroImage: "/images/services/digital-transformation-about.webp",
    listImage: "/images/services/digital-transformation-list.webp", // services list (homepage, /services)
    highlightImage: "/images/services/digital-transformation-highlight.webp",
    pillars: [
      {
        title: "Business Analysis & Process Optimization",
        copy: "Assessing current workflows, identifying inefficiencies, and recommending practical improvements that support better decision-making and smoother operations.",
        image: "/images/services/pillar-business-analysis-process.webp",
      },
      {
        title: "Digital Strategy & Transformation Roadmap",
        copy: "Creating clear digital strategies and step-by-step transformation plans aligned with business goals, market needs, and long-term growth priorities.",
        image: "/images/services/pillar-digital-strategy-roadmap.webp",
      },
      {
        title: "Social Media Marketing & Digital Presence",
        copy: "Strengthening online visibility through strategic social media management, content planning, audience engagement, and a more consistent digital brand presence.",
        image: "/images/services/pillar-social-media-digital-presence.webp",
      },
    ],
    engagements: ["Business Audit & Discovery", "Digital Strategy & Transformation Roadmap", "Social Media Strategy & Management", "Workflow Automation & Systems Integration"],
    stack: ["Meta", "TikTok", "LinkedIn", "HubSpot", "Jira", "Monday.com", "Google Workspace", "Miro", "Power BI"],
  },
  {
    number: "03",
    slug: "sales-growth",
    title: "Fractional Sales & Growth",
    short:
      "Providing dedicated sales and growth support to identify prospects, generate qualified leads, build pipelines, and convert opportunities into revenue.",
    long: "We work as an extension of your sales team to identify ideal prospects, start qualified conversations, build a consistent pipeline, and support opportunities through the sales process. Clients engage us on a monthly retainer, with an additional commission linked to the sales opportunities we help generate and close.",
    heroImage: "/images/services/sales-growth-about.webp",
    listImage: "/images/services/sales-growth-list.webp", // services list (homepage, /services)
    highlightImage: "/images/services/sales-growth-highlight.webp",
    pillars: [
      {
        title: "Business Development-as-a-Service",
        copy: "We operate as an extension of your commercial team, handling targeted prospecting, outreach, lead qualification, follow-ups, and meeting generation to build a consistent pipeline of relevant opportunities.",
        image: "/images/services/pillar-business-development-as-a-service.webp",
      },
    ],
    engagements: ["Dedicated Monthly BD Partnership", "Focused Outreach Campaign", "Upwork Sales Management"],
    stack: ["Upwork", "Apollo.io", "HubSpot", "Salesforce", "Indeed", "Mailchimp", "Pipedrive", "ZoomInfo", "Instantly"],
  },
  {
    number: "04",
    slug: "web-crm-software",
    title: "Web, CRM & Software Solutions",
    short:
      "Designing websites, custom CRMs, business portals, dashboards, and integrated software tailored to your workflows and business goals.",
    long: "We design and develop digital systems tailored to how your business actually works. From high-performing websites and custom CRMs to portals, dashboards, and internal platforms, we build solutions that improve and simplify operations, and support long-term growth.",
    heroImage: "/images/services/web-crm-software-about.webp",
    listImage: "/images/services/web-crm-software-list.webp", // services list (homepage, /services)
    highlightImage: "/images/services/web-crm-software-highlight.webp",
    pillars: [
      {
        title: "Website & E-Commerce Development",
        copy: "Building responsive business websites, e-commerce stores, landing pages, and digital experiences designed for usability, performance, and conversion.",
        image: "/images/services/pillar-website-ecommerce-development.webp",
      },
      {
        title: "Custom CRM & Business Portals",
        copy: "Developing tailored CRM systems, customer portals, admin panels, and internal tools that centralize information and improve day-to-day management.",
        image: "/images/services/pillar-custom-crm-business-portals.webp",
      },
      {
        title: "Custom Software & Integrated Systems",
        copy: "Creating dashboards, workflow platforms, reporting systems, and custom applications connected with the tools and services your business relies on.",
        image: "/images/services/pillar-custom-software-integrated-systems.webp",
      },
    ],
    engagements: ["Fixed-Price Project", "Time & Materials", "Dedicated Development Team", "Maintenance & Support Retainer"],
    stack: ["Next.js", "React", "Node", "NestJS", "Django", "FastAPI", "Flutter", "Kotlin", "Swift", "Kubernetes", ".NET"],
  },
];

export const industries = [
  {
    title: "Software, IT & SaaS",
    copy: "Custom software, SaaS platforms and IT solutions for enterprises and startups.",
    challenge:
      "Most SaaS products live or die on how fast they can ship without breaking what already works. Early-stage teams often carry technical debt from a rushed MVP, while growing platforms struggle to add enterprise features - SSO, audit logs, granular permissions - without a rewrite. Integrating with the dozen other tools a B2B buyer already uses adds another layer of complexity most roadmaps underestimate.",
    outcomes: [
      "A product architecture that can absorb new features without a rewrite",
      "Integrations that connect cleanly with the tools your buyers already use",
      "AI features scoped to solve a real workflow problem, not bolted on for a pitch deck",
    ],
    image: "/images/industries/software-it-and-saas.webp",
    solutions: [
      "Custom SaaS platforms built around how your product actually works, not a generic template",
      "API integrations and internal tools that connect the systems your team already relies on",
      "AI-assisted features - search, matching, summarization - built into your existing product",
    ],
  },
  {
    title: "Education & EdTech",
    copy: "E-learning platforms, student portals, and digital learning solutions.",
    challenge:
      "EdTech has to work for very different users at once - students who expect something as simple as a consumer app, instructors who need real control over content and grading, and administrators who need enrollment and compliance data to be accurate. Tools built for one of these groups usually frustrate the other two.",
    outcomes: [
      "Interfaces simple enough for every grade level and tech comfort level",
      "Instructor tools that don't require a training session to use",
      "Enrollment and attendance data admins can actually trust",
    ],
    image: "/images/industries/education-and-edtech.webp",
    solutions: [
      "Student and learning management portals that stay simple enough for every grade level to use",
      "Virtual classroom and course delivery tools built around how your instructors actually teach",
      "Enrollment, attendance, and admin systems that cut manual paperwork for staff",
    ],
  },
  {
    title: "Automotive & Auto Care",
    copy: "Platforms for dealerships, auto care, repair shops, and fleet management.",
    challenge:
      "Buyers expect to search and compare vehicles the way they shop for anything else online, while the businesses behind them are often still running bookings, inventory, and service bays on a mix of spreadsheets and disconnected software. The gap between a modern buying experience and the operations behind it is where most automotive platforms fall short.",
    outcomes: [
      "Search and discovery that matches how buyers actually decide",
      "Booking and workshop systems that cut down double-entry between tools",
      "Inventory visibility that keeps service bays and showrooms in sync",
    ],
    image: "/images/industries/automotive-and-auto-care.webp",
    solutions: [
      "AI-powered vehicle search and listing platforms that help buyers find the right match faster",
      "Booking and workshop management systems for repair shops, dealerships, and fleet operators",
      "Inventory and parts-tracking tools that keep service bays and showrooms running on time",
    ],
  },
  {
    title: "Home Services & Maintenance",
    copy: "Platforms for on-demand home services, bookings, and field management.",
    challenge:
      "On-demand home service businesses win or lose on response time and trust - a customer wants to book in a couple of taps and know roughly when someone will show up. Behind the scenes, that means dispatch, routing, and real-time technician status all have to work together, which is where most off-the-shelf booking tools stop short.",
    outcomes: [
      "Booking flows short enough that customers actually finish them",
      "Dispatch and routing that keeps technicians' schedules realistic",
      "Status updates that cut down on \"where's my technician\" calls",
    ],
    image: "/images/industries/home-services-and-maintenance.webp",
    solutions: [
      "On-demand booking platforms that let customers schedule service in a couple of taps",
      "Field-team dispatch and scheduling tools that keep technicians routed efficiently",
      "Delivery and pickup tracking so customers always know where their order stands",
    ],
  },
  {
    title: "Logistics & Transportation",
    copy: "Solutions for fleet tracking, freight management, and transport companies.",
    challenge:
      "Fleet and freight operations depend on visibility - knowing where every vehicle and shipment is right now, not in yesterday's report. Many operators are still piecing that picture together from GPS units, paper manifests, and phone calls between dispatch and drivers, which makes it hard to catch delays before a customer does.",
    outcomes: [
      "Real-time fleet visibility dispatch can actually act on",
      "Shipment tracking that replaces manual status-chasing",
      "Route and driver tools that bring down fuel and idle time",
    ],
    image: "/images/industries/logistics-and-transportation.webp",
    solutions: [
      "Fleet tracking and dispatch platforms built for real-time visibility across every vehicle",
      "Freight and shipment management systems that cut manual coordination between teams",
      "Driver and route optimization tools that bring down fuel and time costs",
    ],
  },
  {
    title: "Consulting, Staffing & Immigration",
    copy: "Solutions for consulting firms, staffing agencies, and immigration services.",
    challenge:
      "Recruiters, consultants, and immigration teams all run on the same raw material - candidate and case data - but it usually arrives as scattered resumes, email threads, and spreadsheets. Without a system that can search and structure that information, good candidates and case history get lost, and teams end up redoing work that's already been done once.",
    outcomes: [
      "A searchable, reusable pipeline instead of scattered resumes and threads",
      "Case and document tracking built for compliance-heavy workflows",
      "Pipelines every stakeholder can see without a status-update meeting",
    ],
    image: "/images/industries/consulting-staffing-and-immigration.webp",
    solutions: [
      "Applicant tracking and recruitment CRMs with AI-assisted candidate matching",
      "Case and document management systems built for immigration and consulting workflows",
      "Client and vacancy pipelines that keep every stakeholder working from the same data",
    ],
  },
  {
    title: "E-Commerce & Retail",
    copy: "Scalable platforms for online stores, marketplaces, and omnichannel retail.",
    challenge:
      "Template storefronts get a store live fast, but they flatten every brand into the same layout and checkout flow. As a retailer grows, that sameness becomes a ceiling - on how products are presented, how inventory syncs across channels, and how much of the buying decision can happen before checkout.",
    outcomes: [
      "A storefront that looks and feels like the brand, not a template",
      "Product experiences that help buyers decide faster",
      "Inventory and orders that stay in sync across every channel",
    ],
    image: "/images/industries/e-commerce-and-retail.webp",
    solutions: [
      "Custom storefronts and headless commerce builds that scale past what templates allow",
      "Immersive product experiences - configurators, AR previews - that help buyers decide faster",
      "Omnichannel inventory and order systems that keep online and in-store stock in sync",
    ],
  },
  {
    title: "Sports & Fitness",
    copy: "Apps and platforms for gyms, fitness, training, and sports communities.",
    challenge:
      "Gyms, studios, and sports communities often manage memberships, class schedules, and performance data across tools that don't talk to each other, which makes it hard to see what's actually keeping members engaged versus what's quietly driving them to cancel.",
    outcomes: [
      "Membership and scheduling in one place instead of three tools",
      "Community and training features built for how athletes actually train",
      "Performance data members and coaches can actually use",
    ],
    image: "/images/industries/sports-and-fitness.webp",
    solutions: [
      "Training, route, and community platforms built for athletes and the clubs around them",
      "Membership, booking, and class-scheduling systems for gyms and studios",
      "Performance tracking tools that turn activity data into something members actually use",
    ],
  },
  {
    title: "Food Delivery & Grocery",
    copy: "Apps and platforms for food delivery, grocery and quick commerce.",
    challenge:
      "Delivery and quick-commerce businesses compete on speed and accuracy, but both depend on real-time inventory and realistic delivery windows - two things that are hard to guarantee when stock levels and driver availability are changing by the minute.",
    outcomes: [
      "Ordering flows built around real-world delivery logistics",
      "Inventory accuracy that holds up even as stock moves fast",
      "Delivery windows that are realistic, not just optimistic",
    ],
    image: "/images/industries/food-delivery-and-grocery.webp",
    solutions: [
      "Ordering and delivery platforms built for real-world logistics, not just a checkout flow",
      "Quick-commerce inventory systems that keep availability accurate as stock moves fast",
      "Driver and dispatch tools that keep delivery windows realistic and on time",
    ],
  },
  {
    title: "Real Estate & Property",
    copy: "Digital solutions for property marketplaces, brokers, and property management.",
    challenge:
      "Property platforms have to serve very different audiences at once - buyers browsing listings, brokers managing deals, and property managers handling maintenance requests - and most generic CRMs or listing tools only do one of those three well.",
    outcomes: [
      "Listing and search experiences built around how buyers actually browse",
      "Broker CRMs that keep leads, listings, and deals in one view",
      "Maintenance and tenant communication that doesn't rely on phone calls",
    ],
    image: "/images/industries/real-estate-and-property.webp",
    solutions: [
      "Property marketplaces and listing platforms built around how buyers actually search",
      "Broker and agency CRMs that keep leads, listings, and deals in one place",
      "Property management portals for landlords, tenants, and maintenance requests",
    ],
  },
  {
    title: "Fintech & Financial Services",
    copy: "Secure solutions for banking, payments, lending, and wealth management.",
    challenge:
      "Financial products carry a different bar than most software - every workflow has to hold up under compliance requirements, and every integration touches money, which raises the cost of getting it wrong. That combination is why fintech builds tend to need more rigor than a typical product, not just more features.",
    outcomes: [
      "Payment and lending workflows built to your actual compliance requirements",
      "Dashboards that turn transaction data into decisions, not just reports",
      "Banking and payment integrations built with security as a first requirement, not an afterthought",
    ],
    image: "/images/industries/fintech-and-financial-services.webp",
    solutions: [
      "Secure, compliant platforms for payments, lending, and digital banking workflows",
      "Dashboards that turn transaction and account data into something a team can act on",
      "Integrations with banking rails and payment providers, built to your compliance requirements",
    ],
  },
  {
    title: "Healthcare & Wellness",
    copy: "Clinics, practices, gyms, wellness centers, and healthcare service providers.",
    challenge:
      "Clinics and wellness providers need software that fits around real clinical and administrative workflows, not the other way around, while still protecting patient data to the standard healthcare requires. Generic scheduling or CRM tools rarely hold up to both requirements at once.",
    outcomes: [
      "Clinic and patient-care tools built around real clinical workflows",
      "Telehealth and intake flows that cut administrative load, not add to it",
      "Patient data handled to the standard healthcare actually requires",
    ],
    image: "/images/industries/healthcare-and-wellness.webp",
    solutions: [
      "Patient care and clinic management platforms built around real clinical workflows",
      "Telehealth and intake systems that cut administrative load for staff",
      "Secure records and scheduling tools that keep patient data compliant and accessible",
    ],
  },
  {
    title: "Pet Care & Veterinary",
    copy: "Digital tools for veterinary clinics and pet care businesses.",
    challenge:
      "Veterinary clinics and pet care businesses run on relationships as much as appointments - owners expect reminders, clear records, and easy booking, while staff need patient history on hand during every visit. Generic scheduling tools rarely capture either side of that well.",
    outcomes: [
      "Patient records and appointment history in one place for staff",
      "Reminders and follow-ups that cut down on no-shows",
      "Booking flows simple enough for pet owners to use without a call",
    ],
    image: "/images/industries/pet-care-and-veterinary.webp",
    solutions: [
      "Appointment and patient-record systems built for veterinary clinics and pet care businesses",
      "Client communication tools - reminders, records, follow-ups - that cut no-shows",
      "Booking platforms for grooming, boarding, and other pet care services",
    ],
  },
];

export const whyUs = [
  { title: "Results-Driven Approach", copy: "We focus on outcomes that matter: leads, sales, and measurable growth.", icon: "target" },
  { title: "End-to-End Solutions", copy: "From strategy & development to marketing and support, we have got you covered.", icon: "rocket" },
  { title: "Proven Expertise", copy: "Years of experience across industries with a track record of successful projects.", icon: "badge" },
  { title: "Technology Agnostic", copy: "We choose the right tools, platforms, and stacks based on your business needs.", icon: "layers" },
  { title: "AI & Automation Driven", copy: "We actively use AI, automation and modern workflows to improve efficiency, and speed.", icon: "cpu" },
  { title: "Responsive Collaboration", copy: "Clear communication, fast feedback, & hands-on support throughout the engagement.", icon: "chat" },
];

export const whyUsMetrics = [
  { value: "12+", label: "Industries served with insight-led execution", tag: "Data-Backed Strategies" },
  { value: "4", label: "Strategy. Design. Technology. Growth.", tag: "Core Verticals" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "10+", label: "Markets Navigated" },
  { value: "24/7", label: "Future-Ready Execution" },
];

export const team = [
  // Order = the grid on /game-changers, 3 per row.
  // Row 1
  { name: "Adeel Aslam", role: "Founder & CEO", image: "/images/team/adeel-aslam.webp", bio: "Leads vision and strategy for everything we build." },
  { name: "Shahzad Ali", role: "Co-Founder & CFO", image: "/images/team/shahzad-ali.webp", bio: "Keeps operations running smoothly and the business on solid ground." },
  { name: "Muhammad Akram", role: "Co-Founder & COO", image: "/images/team/muhammad-akram.webp", linkedin: "https://www.linkedin.com/in/muhammadakram12", bio: "Leads strategy and operations behind every successful project." },
  // Row 2
  { name: "Laiba Zafar", role: "Social Media Coordinator", image: "/images/team/laiba-zafar.webp", bio: "Shapes our voice and presence across every platform." },
  { name: "Saad Sultan", role: "Lead CRM & Automation Engineer", image: "/images/team/saad-sultan.webp", bio: "Builds the CRM and automation systems that keep everything connected." },
  { name: "Adnan Farooq", role: "Account Manager", image: "/images/team/adnan-farooq.webp", bio: "Keeps the books balanced and operations running without friction." },
  // Row 3
  { name: "Abdul Ahad", role: "Head of Performance Marketing", image: "/images/team/abdul-ahad.webp", bio: "Runs the paid campaigns that keep qualified leads coming in." },
  { name: "Sumaira Hussain", role: "HR & Operations Executive", image: "/images/team/sumaira-hussain.webp", bio: "Keeps HR operations running smoothly for the whole team." },
  { name: "Abdullah Sadiq", role: "Outbound Growth Specialist", image: "/images/team/abdullah-sadiq.webp", bio: "Opens doors and builds relationships that turn into partnerships." },
  // Row 4
  { name: "Zaid Bin Arif", role: "Business Analyst", image: "/images/team/zaid-bin-arif.webp", bio: "Connects with prospects and turns conversations into deals." },
  { name: "Hamza Khan", role: "Graphic & Motion Designer", image: "/images/team/hamza-khan.webp", bio: "Turns ideas into clean, thoughtful visuals." },
  { name: "Fizza Shahzad", role: "Creative & Brand Lead", image: "/images/team/fizza-shahzad.webp", bio: "Creates content that gets people talking." },
  // Row 5
  { name: "Musahb Ali", role: "Business Development Associate", image: "/images/team/musahb-ali.webp", bio: "Turns raw data into clear, actionable strategy." },
  { name: "Hamza Durrani", role: "Business Development Manager", image: "/images/team/hamza-durrani.webp", bio: "Drives new business and keeps the pipeline moving." },
  { name: "Mariam Badalyan", role: "Regional Growth Partner - Georgia", image: "/images/team/mariam-badalyan.webp", bio: "Grows Penaxis's presence and partnerships in Georgia." },
  // Row 6
  { name: "Asad Saleem Farooq", role: "Regional Growth Partner - North America", image: "/images/team/asad-saleem-farooq.webp", bio: "Grows Penaxis's presence and partnerships across North America." },
  { name: "Sopio Pipia", role: "Regional Growth Partner - Germany", image: "/images/team/sopio-pipia.webp", linkedin: "https://www.linkedin.com/in/sopio-pipia", bio: "Builds partnerships and growth opportunities across every market." },
  { name: "Umer Faraz", role: "Regional Growth Partner - Portugal", image: "/images/team/umer-faraz.webp", bio: "Drives regional sales strategy and keeps the pipeline moving forward." },
  // Row 7
  { name: "Ali Raza", role: "Sales Development Representative", image: "/images/team/ali-raza.webp", bio: "Builds relationships that grow into long-term partnerships." },
  { name: "Ahmad Raza", role: "CMS and Web Solutions Expert", image: "/images/team/ahmad-raza.webp", bio: "Builds and maintains CMS-powered websites and web solutions for clients." },
  { name: "Hamza Shabbir", role: "Business Development Representative", image: "/images/team/hamza-shabbir.webp", bio: "Opens conversations that turn into new business." },
  // Row 8
  { name: "Mariam Derbaidze", role: "Business Development Representative - Germany", image: "/images/team/mariam-derbaidze.webp", bio: "Opens conversations that turn into new business in Germany." },
  { name: "Muhammad Saad Salman", role: "CMS Developer", image: "/images/team/muhammad-saad-salman.webp", bio: "Builds and maintains the CMS-powered sites and platforms our clients run on." },
  { name: "Muzzam Zafar", role: "Junior Graphic Designer", image: "/images/team/muzzam-zafar.webp", bio: "Designs clean, on-brand visuals for our clients and campaigns." },
];

export const contact = {
  phone: "+92-317-4731492",
  email: "support@penaxis.com",
  linkedin: "/company/penaxis",
  website: "www.penaxis.com",
  address: "2nd floor, 3-P, DHA Rahbar, Lahore, Pakistan, 54000",
};

// Case studies: generated from the case study repository document (69
// anonymised drafts). See lib/caseStudies.ts.
export { caseStudies } from "./caseStudies";

// Jordan office closed. Pakistan and Dubai both use the real, confirmed
// office addresses.

export const caseStudyGradients = [
  "linear-gradient(150deg, #734FA0, #2a1d43)",
  "linear-gradient(150deg, #FC6607, #a83e00)",
  "linear-gradient(150deg, #FC6607, #7c8f1c)",
  "linear-gradient(150deg, #8a6fc4, #222222)",
];

// Insights — Penaxis's own editorial content (not client case studies).
// Ordered newest first; the homepage teaser shows insights.slice(0, 3).
export const insights = [
  {
    slug: "5-day-mvp-sprint-startup-validation",
    category: "AI & MVP Development",
    title: "How to Validate a Startup Idea With a 5-Day MVP Sprint",
    excerpt:
      "Most founders don't need six months and a six-figure budget to find out if an idea works. Here's how a tightly scoped MVP sprint gets you a real answer in days, not quarters.",
    image: "/images/insights/5-day-mvp-sprint-startup-validation.webp",
    date: "2026-11-18",
    readTime: "6 min read",
    body: [
      { type: "p", text: "The most expensive mistake a founder can make isn't building the wrong product - it's spending too long finding out. Every extra week spent polishing a feature nobody has validated is a week not spent learning whether the idea works at all." },
      { type: "h3", text: "Scope the smallest version that answers the real question" },
      { type: "p", text: "A real MVP isn't a stripped-down version of the full product - it's the smallest thing you can put in front of a user that tests your riskiest assumption. Before any design or code work starts, we ask one question with the client: what's the single belief that, if wrong, kills this idea? Everything else gets cut until that question is the only thing left to answer." },
      { type: "p", text: "That discipline is what makes a five-day timeline realistic. It's not about working faster on the same scope - it's about refusing to build anything that doesn't move the validation forward." },
      { type: "h3", text: "What actually fits in five days" },
      { type: "p", text: "In practice, that's usually one core user flow, a real (not mocked) data model behind it, and just enough interface polish that a user's reaction reflects the idea and not the rough edges. We lean on AI-assisted development to compress the parts of the build that are mechanical - scaffolding, boilerplate, integrations - so the team's time goes into the handful of decisions that actually matter." },
      { type: "p", text: "It's also why this works best as a sprint, not a drawn-out engagement: a small, focused team moving continuously for five days ships more coherent software than a larger team context-switching across a month." },
      { type: "p", text: "If you're sitting on an idea and trying to decide whether it deserves real investment, the fastest way to find out is usually to build the smallest version of it - not to keep debating it in a deck." },
    ],
  },
  {
    slug: "bespoke-vs-off-the-shelf-software",
    category: "Digital Transformation",
    title: "Bespoke Software vs. Off-the-Shelf Tools: How to Choose",
    excerpt:
      "Off-the-shelf tools get you moving fast, but they can start working against you the moment your process doesn't fit their defaults. Here's a practical way to decide which path makes sense.",
    image: "/images/insights/bespoke-vs-off-the-shelf-software.webp",
    date: "2026-11-11",
    readTime: "7 min read",
    body: [
      { type: "p", text: "Almost every business starts with off-the-shelf software, and for good reason - it's cheap, it's fast to set up, and it covers the basics well. The decision to build something custom usually isn't about wanting bespoke software for its own sake. It's about the point where the tool you have starts shaping your process instead of supporting it." },
      { type: "h3", text: "The signs it's time to look at a custom build" },
      { type: "p", text: "The pattern we see most often across industries: a team has built a web of spreadsheets, automations, and workarounds just to make an off-the-shelf tool do something close to what the business actually needs. Each workaround looks small on its own, but together they become a second, unofficial system that someone has to maintain by hand - and that nobody fully understands." },
      { type: "p", text: "Other common signals: paying for seats or modules you don't use just to get the one feature you do need, hitting a hard ceiling on customization, or finding that your core workflow is the exception the software wasn't built for." },
      { type: "h3", text: "Bespoke isn't automatically the right answer" },
      { type: "p", text: "Custom software is an investment, and it only pays off when the process being built is actually core to how the business creates value. If the workflow in question is generic - invoicing, basic scheduling, standard support tickets - an off-the-shelf tool will almost always be the more sensible choice, custom or not." },
      { type: "p", text: "The honest version of this conversation, which is the one we have with every client before scoping anything, starts with mapping the real workflow end to end and being clear about which parts are genuinely differentiated and which parts are just operations. That's what decides the build, not a preference for custom software in general." },
    ],
  },
  {
    slug: "lessons-from-shipping-50-plus-products",
    category: "Engineering",
    title: "What We've Learned Shipping 50+ Products: Lessons From Our Engineering Team",
    excerpt:
      "Patterns repeat across client work more than you'd expect. Here are the habits that consistently separate projects that ship on time from the ones that drift.",
    image: "/images/insights/lessons-from-shipping-50-plus-products.webp",
    date: "2026-11-04",
    readTime: "6 min read",
    body: [
      { type: "p", text: "After enough projects, the specific industry or feature set starts to matter less than you'd think when it comes to predicting whether a build stays on track. The patterns that separate a smooth delivery from a drifting one are remarkably consistent, and most of them have nothing to do with how good the engineers are." },
      { type: "h3", text: "Scope creep is a communication failure, not a client problem" },
      { type: "p", text: "Every project that's drifted that we've been part of has one thing in common: a decision got made in a conversation that never made it back into the written scope. Not because anyone was being difficult - because it felt too small to formalize at the time. The fix isn't stricter contracts, it's writing decisions down the same day they're made, in plain language the client actually reads." },
      { type: "h3", text: "The best engineers ask about business goals before touching the editor" },
      { type: "p", text: "A feature built to the literal spec and a feature built to the actual goal behind the spec can look identical in a planning doc and be completely different in practice. The habit we push hardest on internally is for engineers to understand why a feature matters before they start building it - because that's what lets them flag a better, cheaper, or faster approach before the work is already done." },
      { type: "p", text: "None of this is complicated advice. It's just consistently hard to do under deadline pressure, which is exactly why so few teams actually do it well." },
    ],
  },
  {
    slug: "case-studies-into-pipeline-content-that-sells",
    category: "Growth",
    title: "Turning Case Studies Into Pipeline: A Practical Guide",
    excerpt:
      "A case study that only lives on your website isn't doing its job. Here's how to structure, publish, and reuse your proof of work so it actually generates conversations.",
    image: "/images/insights/case-studies-into-pipeline-content-that-sells.webp",
    date: "2026-10-28",
    readTime: "5 min read",
    body: [
      { type: "p", text: "Most case studies are written once, published, and then forgotten - a single page that occasionally gets a visit from someone who was already close to buying. That's a huge amount of real proof sitting idle. A case study's actual job is to do the convincing for you in every channel where a prospect might encounter it, not just the one page it lives on." },
      { type: "h3", text: "Write it backwards from the objection it needs to overcome" },
      { type: "p", text: "The strongest case studies aren't written chronologically. They're written starting from the specific doubt a prospect has - can this team handle our industry's compliance requirements, can they move fast enough, will this actually integrate with what we already have - and then structured to answer that doubt directly, with the project as the evidence." },
      { type: "h3", text: "One case study, five pieces of content" },
      { type: "p", text: "A well-built case study should be able to become a sales deck slide, a LinkedIn post from the founder, an answer in a discovery call, a line in a proposal, and a page on the site - without rewriting it each time. That reuse is what actually moves it from \"nice portfolio piece\" to pipeline-generating asset." },
      { type: "p", text: "If you're sitting on strong delivered work that hasn't been turned into a case study yet, that's usually the highest-leverage content gap to close first - it's proof you already have, just not yet in a form that sells." },
    ],
  },
  {
    slug: "how-engineering-teams-stay-current",
    category: "Engineering",
    title: "How Software Teams Stay Up to Date Without Chasing Every Trend",
    excerpt:
      "New frameworks and AI tools show up every month. Here's the filter we use internally to decide what's actually worth adopting, and what's just noise.",
    image: "/images/insights/how-engineering-teams-stay-current.webp",
    date: "2026-10-21",
    readTime: "6 min read",
    body: [
      { type: "p", text: "The pace of new tools and frameworks in software right now makes it easy to feel like you're always behind. The teams that actually stay current aren't the ones trying every new release - they're the ones with a clear filter for what's worth their attention and what isn't." },
      { type: "h3", text: "Adopt for a real problem, not for the resume line" },
      { type: "p", text: "Our rule internally is simple: a new tool earns a place on a client project when it solves a problem we're actually hitting, not because it's trending. That keeps the stack boring in the right places - the parts that need to be stable - and current where it actually moves delivery forward, like AI-assisted coding, which has measurably cut the time it takes us to turn a validated idea into a working build." },
      { type: "h3", text: "Build in time to evaluate, separate from client work" },
      { type: "p", text: "The teams that fall behind are usually the ones with zero slack to explore anything - every hour is billed to a client deliverable, so nothing new ever gets a fair evaluation. We protect a small, recurring block of time explicitly for the team to try new tools against real (but non-critical) problems, so that by the time something is genuinely useful, we already know how it behaves." },
      { type: "p", text: "Staying current isn't about knowing the most tools. It's about having already done the filtering by the time a client needs an answer." },
    ],
  },
  {
    slug: "crm-migration-checklist",
    category: "Digital Transformation",
    title: "CRM Migration Checklist: Moving Off Spreadsheets Without Losing Data",
    excerpt:
      "Spreadsheet CRMs break down quietly, long before anyone notices. This is the checklist we run with clients before, during, and after a migration.",
    image: "/images/insights/crm-migration-checklist.webp",
    date: "2026-10-14",
    readTime: "7 min read",
    body: [
      { type: "p", text: "A spreadsheet CRM doesn't fail loudly. It fails quietly - a lead falls through a tab nobody checks, two reps work the same contact without knowing it, a note from a call three months ago never makes it into the record. By the time the business feels the pain clearly enough to act, there's usually a surprising amount of data riding on a system nobody fully trusts anymore." },
      { type: "h3", text: "Before: audit what you actually have" },
      { type: "p", text: "The step most migrations skip is a proper audit of the existing data - duplicate contacts, inconsistent field names across different team members' copies, notes buried in free-text fields that need to become structured data. Skipping this step is how a clean new CRM ends up just as messy as the old one, six months later." },
      { type: "h3", text: "During: migrate in stages, not all at once" },
      { type: "p", text: "We run migrations in stages: contacts and companies first, verified against the original source, then deal history, then automations and integrations last - once the team has already started trusting the new system with live data. A single big-bang cutover is where most of the horror stories come from." },
      { type: "h3", text: "After: give the team a reason to actually use it" },
      { type: "p", text: "A migration only succeeds if the team adopts the new system, and adoption usually comes down to whether it's actually faster for their daily work than the old habit was - not whether it has more features. That's the part worth spending the most design time on, and it's the part that gets rushed most often." },
    ],
  },
];

// Real, confirmed client/partner logos shown in the "Featured in" marquee
// (components/HorizontalGallery.tsx and components/FeaturedLogos.tsx).
export const pressLogos = [
  { src: "/images/press/meerab-properties.webp", alt: "Meerab Properties" },
  { src: "/images/press/meerab.webp", alt: "Meerab" },
  { src: "/images/press/devmindz.png", alt: "DevMindz" },
  { src: "/images/press/bidmore.webp", alt: "BidMore" },
  { src: "/images/press/seka.webp", alt: "Seka" },
  { src: "/images/press/qovex-studio.webp", alt: "Qovex Studio" },
  { src: "/images/press/the-plate-agent.webp", alt: "The Plate Agent" },
  { src: "/images/press/orbital.webp", alt: "Orbital Installation Technologies" },
  { src: "/images/press/oktabytes.webp", alt: "OktaBytes" },
  { src: "/images/press/nas-enterprises.webp", alt: "NAS Enterprises" },
  { src: "/images/press/hyatt-regency.webp", alt: "Hyatt Regency" },
  { src: "/images/press/ahmed-dairy-farm.webp", alt: "Ahmed Dairy Farm" },
  { src: "/images/press/aleafiate-health-clinics.webp", alt: "Aleafiate Health Clinics" },
  { src: "/images/press/pharmacrop.webp", alt: "PharmaCrop" },
];

export const offices = [
  {
    country: "Pakistan",
    city: "Lahore",
    address: "2nd floor, 3-P, DHA Rahbar, Lahore, Pakistan, 54000",
    blurb: "Our head office - strategy, delivery, and engineering all under one roof.",
    theme: "violet",
  },
  {
    country: "UAE",
    city: "Dubai",
    address: "Leaders Building - Office No. 1 - 409 Sheikh Zayed Rd - Al Qouz First - Al Quoz - Dubai - United Arab Emirates",
    blurb: "Our regional hub for client partnerships across the Gulf.",
    theme: "ember",
  },
];

// Careers — real current openings, condensed from the postings the team
// runs on LinkedIn (salary figures intentionally left out; candidates state
// their own expectations when applying instead). The longer `about`,
// `responsibilities`, `success` and `offer` fields are drafts written from
// those postings and the site's own content (no invented pay or perks) -
// review and edit before going live.
export const careers = [
  {
    slug: "graphic-motion-designer",
    title: "Graphic & Motion Designer",
    department: "Creative",
    location: "DHA Rahbar, Lahore",
    type: "Full-time, on-site",
    experience: "3+ years",
    summary: "A creative, detail-oriented designer who can bring strong visual ideas to life through both graphic design and motion.",
    about: [
      "You'll be the visual voice behind Penaxis and the brands we build for. From social campaigns and pitch decks to product launches and short-form video, you'll turn ideas into polished static and motion work that looks as good on a phone screen as it does on a billboard.",
      "You'll work closely with our creative, marketing and growth teams, taking briefs from first concept through to final delivery, and you'll have room to experiment with AI-powered creative tools to move faster without lowering the bar.",
    ],
    responsibilities: [
      "Design social media creatives, ad sets, presentations and brand assets for Penaxis and client accounts",
      "Produce motion graphics and short-form video - reels, product explainers, animated ads and launch content",
      "Turn rough briefs into clear visual concepts, then refine them through feedback rounds",
      "Keep brand systems consistent across every channel and format",
      "Use AI-powered creative tools where they speed up ideation and production",
      "Manage your own timelines across several projects at once and hand over clean, organised files",
    ],
    success: "In your first few months you'll have taken ownership of our day-to-day design and motion output, built a library of on-brand templates the team can reuse, and shipped campaign work for Penaxis and client brands that clearly lifts how they look online.",
    offer: [
      "Real creative ownership across Penaxis and client brands in 12+ industries",
      "Room to work with AI-powered creative tools as part of your everyday workflow",
      "A small, hands-on team in our DHA Rahbar, Lahore office",
      "Close collaboration with strategy, marketing, engineering and growth",
    ],
    requirements: [
      "At least 3 years of professional design experience",
      "Proficiency in Adobe Illustrator, Photoshop, and After Effects - confident with both static and motion design, not just one",
      "AI-savvy is a plus: experience with Higgsfield, Claude Design, or similar AI-powered creative tools",
      "Immediate joiners preferred",
    ],
  },
  {
    slug: "seo-performance-marketing-lead",
    title: "SEO & Performance Marketing Lead",
    department: "Marketing",
    location: "DHA Rahbar, Lahore",
    type: "Full-time, on-site - Mon-Fri, 10 AM-7 PM",
    experience: "4+ years",
    summary: "An experienced, results-driven lead to take complete ownership of our organic growth and paid advertising strategy - for Penaxis and our international clients.",
    about: [
      "You'll own how Penaxis and our international clients get found and grow online. That means setting the organic and paid strategy, running it hands-on, and reporting on what it delivers in leads and revenue, not just traffic.",
      "Search is changing fast, so you'll lead our work on AI-search visibility (AEO and GEO) alongside classic technical, on-page, off-page and local SEO, and you'll run Google Ads and Meta Ads campaigns built around lead generation.",
    ],
    responsibilities: [
      "Build and run the SEO strategy end to end: keyword research, on-page, off-page, technical and local SEO",
      "Lead AI-search optimisation (AEO/GEO) so Penaxis and client brands show up in AI-generated answers",
      "Plan, launch and optimise Google Ads and Meta Ads campaigns focused on qualified leads",
      "Shape SEO-driven content strategy with the content and design team",
      "Set up and maintain tracking in Search Console, GA4 and Tag Manager",
      "Report clearly on results (CPL, CPA, ROAS, rankings, conversions) and turn the data into next steps",
    ],
    success: "In your first few months you'll have audited and stabilised our own SEO and ad accounts, set up reliable tracking and reporting, and launched improvements for client accounts that show measurable gains in rankings, qualified leads and cost per acquisition.",
    offer: [
      "Full ownership of organic and paid growth for Penaxis and international clients",
      "Work across a wide mix of industries and markets",
      "A small, senior-minded team in our DHA Rahbar, Lahore office (Mon-Fri, 10 AM-7 PM)",
      "Close collaboration with design, content, engineering and sales",
    ],
    requirements: [
      "Advanced SEO: keyword research, on-page/off-page/technical SEO, link building, competitor analysis",
      "AEO, GEO, and AI-search optimization, plus local SEO (Google Business Profile, citations, local landing pages)",
      "Hands-on Google Ads and Meta Ads experience - strategy, execution, optimization, lead generation",
      "SEO-driven content strategy and strong reporting skills (Search Console, GA4, Tag Manager)",
      "Prior experience at a software development company or digital marketing agency preferred",
    ],
    note: "Portfolio and verifiable proof of results are required - SEO case studies, ad campaign performance (CPL/CPA/ROAS), or before-and-after reports (client-sensitive data can be anonymized). When applying, please also share your expected monthly salary and notice period / earliest joining date.",
  },
  {
    slug: "full-stack-software-engineer",
    title: "Full-Stack Software Engineer",
    department: "Engineering",
    location: "DHA Rahbar, Lahore",
    type: "Full-time, on-site - Mon-Fri, 10 AM-7 PM",
    experience: "3+ years",
    summary: "A self-driven engineer with strong fundamentals in Next.js, React, TypeScript, and Python, comfortable using AI-assisted development tools to ship production work.",
    about: [
      "You'll build and ship production software for Penaxis clients: web platforms, dashboards, portals, MVPs and integrations across a range of industries. You'll work across the stack, from the interface in Next.js and React to APIs, data and deployment.",
      "We use AI coding agents as part of how we deliver, so you'll move quickly, but we care just as much about fundamentals: clean architecture, secure authentication, sensible data models and software that holds up in production.",
    ],
    responsibilities: [
      "Build features end to end with Next.js, React, TypeScript and Python",
      "Design and implement REST APIs, authentication and database schemas (PostgreSQL/MySQL)",
      "Use AI coding agents (e.g. Claude Code, Codex, Cursor) to speed up delivery while reviewing everything they produce",
      "Own deployments and production troubleshooting on Vercel, AWS, DigitalOcean and Docker-based setups",
      "Integrate third-party services, CMS platforms and LLM APIs where projects need them",
      "Work directly with project managers, designers and clients to scope and ship work",
    ],
    success: "In your first few months you'll have shipped production features on live client projects, owned at least one deployment end to end, and become someone the team relies on to turn a loosely defined requirement into working, well-structured software.",
    offer: [
      "Production work on real client products across 12+ industries",
      "AI-assisted development built into how the team works",
      "A small, hands-on engineering team in our DHA Rahbar, Lahore office (Mon-Fri, 10 AM-7 PM)",
      "Ownership from scoping to deployment, not just tickets",
    ],
    requirements: [
      "3+ years building production applications with Next.js, React, TypeScript, and Python",
      "Solid backend experience - REST APIs, authentication, database architecture (PostgreSQL/MySQL)",
      "Hands-on with AI coding agents (e.g. Claude Code, Codex, Cursor) while keeping strong engineering fundamentals",
      "Comfortable owning deployment and production troubleshooting (Vercel, AWS, DigitalOcean, Docker, CI/CD)",
      "Good to have: WordPress/Shopify/headless CMS experience, LLM API integrations (OpenAI, Anthropic)",
    ],
  },
  {
    slug: "business-development-associate",
    title: "Business Development Associate (BDA)",
    department: "Growth",
    location: "DHA Rahbar, Lahore",
    type: "Full-time, on-site - Monday-Friday",
    experience: "0-2 years",
    summary: "An energetic, confident BDA to drive our international outbound sales - cold calling, LinkedIn outreach, and lead generation for B2B clients across the US, UK, and Australia.",
    about: [
      "You'll be on the front line of how Penaxis wins new business, starting conversations with B2B companies across the US, UK and Australia and turning them into qualified opportunities for our team.",
      "Most of your day will be outbound: international cold calls, LinkedIn outreach and organised follow-up. It's a great fit for a confident communicator who wants to build a sales career quickly, whether you're a fresh graduate or have a couple of years' experience.",
    ],
    responsibilities: [
      "Make daily international cold calls to B2B prospects and handle early objections with confidence",
      "Run LinkedIn outreach and prospecting (Sales Navigator or similar)",
      "Research target companies and decision-makers to build quality lead lists",
      "Follow up consistently and keep every conversation logged and organised",
      "Book qualified meetings and hand them over with clear notes to the sales team",
      "Share what you hear from the market so our messaging keeps improving",
    ],
    success: "In your first few months you'll have built a steady daily outreach rhythm, learned to pitch Penaxis's services clearly, and started booking qualified meetings with international prospects every week.",
    offer: [
      "A fast start in international B2B sales, with markets across the US, UK and Australia",
      "Hands-on learning alongside an experienced growth team",
      "A small, energetic team in our DHA Rahbar, Lahore office (Mon-Fri)",
      "Exposure to how a modern AI, software and growth agency wins work",
    ],
    requirements: [
      "Comfortable with daily international cold calling and confident handling early objections",
      "LinkedIn outreach and prospecting (Sales Navigator or similar) with organized, consistent follow-up",
      "Strong written and spoken English",
      "Fresh graduates with strong communication skills welcome - up to 2 years' relevant experience preferred",
      "Good to have: prior cold-calling experience, CRM tools (Zoho, Apollo, Instantly)",
    ],
  },
];

// Client testimonials (real, from the clients named). Used by the /home-v2
// testimonial card and the About page testimonials section.
export const testimonials = [
  {
    quote:
      "Penaxis has been a great extension of our team. They've supported us with software development when we needed extra resources, and have also been helping us improve our marketing and reach new markets.",
    name: "Rohail Malih",
    role: "CTO, Oktabytes",
    title: "CTO",
    company: "OktaBytes",
    logo: "/images/press/oktabytes.webp",
    image: "/images/team/malih.webp",
  },
  {
    quote:
      "Penaxis helped us make our outreach more focused and approach new markets with a clearer strategy. Their team helped us position our sports goods better and connect with the right potential buyers.",
    name: "Zohaib Khalid",
    role: "CEO, NAS Enterprises",
    title: "CEO",
    company: "NAS Enterprises",
    logo: "/images/press/nas-enterprises.webp",
    image: "/images/team/zohaib-khalid.webp",
  },
  {
    quote:
      "What I liked about working with Penaxis was that they understood the business first, rather than just jumping into building a website. They helped us create a digital presence that feels premium, credible and much more aligned with The Plate Agent as a brand.",
    name: "Amarjit",
    role: "Founder, The Plate Agent",
    title: "Founder",
    company: "The Plate Agent",
    logo: "/images/press/the-plate-agent.webp",
    image: "/images/team/amar-jeet.webp",
  },
];
