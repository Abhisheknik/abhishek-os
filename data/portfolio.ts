export interface PersonalEntry {
  id: string;
  title: string;
  badge: string;
  meta: string;
  verse?: string;
  verseAuthor?: string;
  verseTranslation?: string;
  story: string;
  footerLeft: string;
  footerRight: string;
  accent: "amber" | "emerald" | "neutral";
}

export const portfolio = {
  profile: {
    name: "Abhishek Nikam",
    title: "Full Stack .NET Engineer",
    tagline: "C# / .NET 8 & 9 • Angular 19",
    location: "Pune, Maharashtra, India",
    email: "abhisheknikam2212@gmail.com",
    phone: "+91 9527246952",
    github: "https://github.com/Abhisheknik",
    linkedin: "https://www.linkedin.com/in/abhisheknikamdev",
    summary:
      "Full Stack Software Engineer with 2+ years of experience building and maintaining enterprise web applications, modernizing legacy systems, and integrating third-party platforms—paired with visual storytelling, sketching, and poetry.",
  },

  experience: [
    {
      company: "iMocha",
      role: "Associate Software Engineer",
      period: "Sep 2024 – Present",
      location: "Pune, India",
      highlights: [
        "Migrated core RESTful Web APIs from .NET Framework 4.5 to .NET 8 and legacy ASP.NET MVC admin modules to Angular 19 with full functional parity.",
        "Engineered a SQL Server Report Function Engine serving 20,000+ candidates and re-engineered the PDF Report Engine using Playwright.",
        "Built enterprise ATS/CRM integrations (Workday, SAP, Workable, Oracle ATS, Kombo, HubSpot) and monitored production health with Azure Application Insights.",
      ],
    },
    {
      company: "Alphansol Pvt. Ltd.",
      role: "Software Developer Intern",
      period: "Apr 2022 – Sep 2022",
      location: "Thane, India (Remote)",
      highlights: [
        "Developed a core module of the 365 Care healthcare web application using PHP, CodeIgniter, and MySQL.",
        "Implemented SEO strategies for clients including Imset, Bioxia, and Cleanroom Company.",
      ],
    },
  ],

  projects: [
    {
      id: "vigilhook",
      name: "VigilHook — Self-Healing Event Gateway",
      featured: true,
      badge: "OPEN SOURCE • 2026",
      subtitle: "Self-Healing Event Gateway & DLQ Console",
      metric: "",
      live: "https://vigilhook.vercel.app",
      github: "https://github.com/Abhisheknik/VigilHook",
      tags: [".NET 9", "C#", "System.Threading.Channels", "PostgreSQL", "AES-256", "Docker"],
      problem:
        "Upstream webhook schema drift silently breaks downstream consumers or leaks raw customer PII into persistence logs and AI inference pipelines.",
      solution:
        "Built an asynchronous event gateway and DLQ console on .NET 9 using bounded System.Threading.Channels (202 Accepted), in-memory Zero-PII masking ([REDACTED_EMAIL]), and an AES-256 Data Protection replay vault purged on delivery.",
      impact:
        "Verified AI-proposed schema mappings deterministically and compiled approved repairs into sub-millisecond (<1 ms) rules with zero recurring AI cost; deployed with Docker on Render, Neon, and Vercel.",
      description:
        "Self-healing webhook event gateway and DLQ console on .NET 9 with bounded System.Threading.Channels, Zero-PII masking, AES-256 replay vault, and <1 ms compiled repair rules.",
      details: [
        "Asynchronous event ingestion returning 202 Accepted via bounded System.Threading.Channels",
        "In-memory Zero-PII masking ([REDACTED_EMAIL]) before persistence or AI inference",
        "AES-256 Data Protection replay vault purged immediately upon delivery",
        "Deterministic verification compiling approved repairs into sub-millisecond (<1 ms) rules",
        "Dockerized deployment across Render, Neon PostgreSQL, and Vercel",
      ],
      architecture: [
        { step: "01 / INGEST & HMAC", desc: "Verifies HMAC-SHA256 on raw bytes" },
        { step: "02 / BOUNDED CHANNEL", desc: "202 Accepted with backpressure protection" },
        { step: "03 / ZERO-PII MASKING", desc: "Redacts [REDACTED_EMAIL] in memory" },
        { step: "04 / RULE ENGINE (<1 MS)", desc: "Deterministic compiled schema repair" },
        { step: "05 / POLLY FORWARD / DLQ", desc: "Delivers & purges AES-256 vault" },
      ],
      tech: {
        Backend: [".NET 9", "C#", "System.Threading.Channels"],
        Security: ["AES-256 Data Protection", "Zero-PII Masking"],
        Storage: ["PostgreSQL", "Docker"],
      },
    },
    {
      id: "imocha-enterprise",
      name: "Enterprise Platform Migration & Reporting at iMocha",
      featured: false,
      badge: "ENTERPRISE PRODUCTION • SEP 2024 – PRESENT",
      subtitle: "iMocha • Pune, India",
      metric: "20,000+ Candidates Served",
      live: "",
      github: "",
      tags: [".NET 8", "Angular 19", "SQL Server", "EF Core", "Playwright", "Azure DevOps"],
      problem:
        "Legacy .NET Framework 4.5 services, slow PDF generation, and monolithic ASP.NET MVC admin modules bottlenecked high-volume enterprise candidate workflows.",
      solution:
        "Migrated core RESTful Web APIs to .NET 8 and legacy MVC admin modules to Angular 19 with full functional parity. Built Workday, SAP, Workable, Oracle ATS, Kombo, and HubSpot CRM integrations, engineered a SQL Server Report Function Engine, and re-engineered the PDF Report Engine with Playwright.",
      impact:
        "Delivered real-time data aggregation and analytics for 20,000+ candidates, significantly cut PDF generation times, and streamlined subscription billing via HubSpot CRM.",
      description:
        "Enterprise modernization migrating .NET Framework 4.5 APIs to .NET 8 and ASP.NET MVC modules to Angular 19, alongside a 20,000+ candidate SQL Server Report Engine and Playwright PDF Engine.",
      details: [
        "Migrated core RESTful Web APIs from .NET Framework 4.5 to .NET 8",
        "Migrated legacy ASP.NET MVC admin modules to Angular 19 with full parity",
        "Engineered SQL Server Report Function Engine serving 20,000+ candidates",
        "Re-engineered PDF Report Engine using Playwright for faster rendering",
        "Built Workday, SAP, Workable, Oracle ATS, Kombo, and HubSpot CRM integrations",
      ],
      architecture: [
        { step: "ANGULAR 19 UI", desc: "Modernized admin & reporting modules" },
        { step: ".NET 8 WEB API", desc: "Migrated RESTful microservices" },
        { step: "SQL SERVER ENGINE", desc: "20,000+ candidate aggregations" },
        { step: "PLAYWRIGHT PDF", desc: "High-speed report rendering" },
      ],
      tech: {
        Backend: [".NET 8", "C#", "EF Core"],
        Frontend: ["Angular 19", "TypeScript"],
        Data: ["SQL Server", "Playwright", "Azure DevOps"],
      },
    },
    {
      id: "multi-agent-support",
      name: "Multi-Agent AI Customer Support Pipeline",
      featured: false,
      badge: "AI INFRASTRUCTURE • 2025",
      subtitle: "Intent Routing & Multi-LLM Gateway",
      metric: "",
      live: "https://super-ai-agent-i9zf.onrender.com/",
      github: "https://github.com/Abhisheknik",
      tags: [".NET Minimal API", "RAG", "SQLite", "SSE Streaming", "Gemini 2.5 Flash", "Groq"],
      problem:
        "Naive single-LLM customer support pipelines incur high token overhead and slow response times across routine and complex user queries.",
      solution:
        "Built a .NET Minimal API service with Intent Classifier and RAG Retriever agents backed by SQLite and SSE streaming, plus a multi-LLM router across Gemini 2.5 Flash, Groq, and Ollama.",
      impact:
        "Cut overall token consumption by 75% while delivering low-latency, real-time SSE token streaming in a live public demo.",
      description:
        "Real-time customer-support pipeline using Intent Classifier + RAG Retriever agents backed by SQLite and SSE streaming, achieving 75% token usage reduction.",
      details: [
        "Real-time Intent Classifier agent routes queries to the correct handler",
        "RAG Retriever agent with SQLite knowledge base for context retrieval",
        "Multi-LLM router across Google Gemini 2.5 Flash, Groq, and Ollama",
        "75% token usage reduction via smart routing and retry logic",
        ".NET Minimal API backend with real-time SSE token streaming",
      ],
      architecture: [
        { step: "USER INPUT", desc: "Natural language query" },
        { step: "INTENT CLASSIFIER", desc: "Routes to correct agent" },
        { step: "RAG RETRIEVER", desc: "SQLite knowledge retrieval" },
        { step: "MULTI-LLM ROUTER", desc: "Gemini 2.5 Flash / Groq / Ollama" },
        { step: "SSE STREAM", desc: "Real-time token delivery" },
      ],
      tech: {
        AI: ["Gemini 2.5 Flash", "Groq", "Ollama", "RAG"],
        Backend: [".NET Minimal API", "C#"],
        Storage: ["SQLite", "SSE Streaming"],
      },
    },
  ],

  skills: {
    Backend: [
      "C#",
      ".NET 8",
      ".NET 9",
      "ASP.NET Core Web API",
      ".NET Framework 4.5",
      "EF Core",
      "LINQ",
      "REST APIs",
      "Webhooks",
      "System.Threading.Channels",
    ],
    Frontend: [
      "Angular 19",
      "TypeScript",
      "JavaScript (ES6+)",
      "NgRx Signals",
      "RxJS",
      "HTML5",
      "CSS3",
    ],
    "Databases & Search": [
      "SQL Server",
      "T-SQL",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Elasticsearch",
      "Query Optimization",
      "Indexing",
    ],
    "Cloud, DevOps & Security": [
      "Azure DevOps",
      "Application Insights",
      "AWS",
      "Docker",
      "CI/CD",
      "Playwright",
      "AES-256 Data Protection",
    ],
    "Integrations & AI": [
      "Workday",
      "SAP",
      "Oracle ATS",
      "Workable",
      "HubSpot CRM",
      "OpenRouter",
      "Gemini",
      "Groq",
      "Ollama",
      "RAG",
      "Claude Code",
    ],
  },

  skillEvidence: {
    RAG: ["multi-agent-support"],
    "Gemini 2.5 Flash": ["multi-agent-support"],
    Groq: ["multi-agent-support"],
    Ollama: ["multi-agent-support"],
    "C#": ["vigilhook", "imocha-enterprise", "multi-agent-support"],
    ".NET 9": ["vigilhook"],
    ".NET 8": ["imocha-enterprise"],
    "Angular 19": ["imocha-enterprise"],
    "SQL Server": ["imocha-enterprise"],
    PostgreSQL: ["vigilhook"],
    Docker: ["vigilhook", "multi-agent-support"],
    Playwright: ["imocha-enterprise"],
    SQLite: ["multi-agent-support"],
  } as Record<string, string[]>,

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Gokhale Education Society's R. H. Sapat College of Engineering",
      location: "Nashik, India",
      period: "Aug 2022 – Jun 2024",
      honors: "First Class with Distinction",
      cgpa: "8.24 / 10",
    },
  ],

  certifications: [
    {
      name: "Microsoft Certified: Azure Fundamentals",
      issuer: "Microsoft",
      code: "AZ-900",
      badgeColor: "emerald",
      issued: "May 2026",
      credentialId: "23F27FAE3CF8D968",
    },
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      code: "AWS",
      badgeColor: "amber",
      issued: "Feb 2026",
      expires: "Feb 2029",
      credentialId: "c7f17b18854349908ed20cc3f2730709",
    },
    {
      name: "Claude Code in Action",
      issuer: "Anthropic",
      code: "ANTHROPIC",
      badgeColor: "neutral",
      issued: "Mar 2026",
      credentialId: "68az8nongxvn",
      skills: ["Artificial Intelligence (AI)", "Prompt Engineering"],
    },
  ],

  personalEntries: [
    {
      id: "framesbyabhii",
      title: "Sketching, Painting & framesbyabhii",
      badge: "VISUAL ART & STORYTELLING",
      meta: "@framesbyabhii",
      verse: "A whole minute of bliss! Is that not enough for the whole of a man’s life?",
      verseAuthor: "Fyodor Dostoevsky, White Nights",
      story:
        "Working with charcoal pencils and oil brushes teaches deliberate craft—there is no Ctrl+Z on paper. Through framesbyabhii, I combine hand-drawn studies with literary essays adapting Dostoevsky (Notes from Underground, White Nights) and Franz Kafka, alongside indie world-building prototypes like Senju Arc.",
      footerLeft: "Charcoal • Oil Painting • Senju Arc",
      footerRight: "Ongoing Studio",
      accent: "amber",
    },
    {
      id: "poetry-shayari",
      title: "Poetry & Shayari",
      badge: "LATE-NIGHT NOTEBOOK",
      meta: "HINDI, URDU & ENGLISH VERSES",
      verse:
        "Kaagaz pe likhe lafz aur code ki lakeerein,\nKhamoshi mein dono hi apne maayne dhoondhti hain.",
      verseTranslation:
        "Words written on paper and lines of code—both search for their own meaning in silence.",
      story:
        "Writing shayari and quiet verses late at night sharpens my sense of rhythm, brevity, and emotional clarity—distilling complex feelings into two lines the same way clean architecture distills complex logic into clear abstractions.",
      footerLeft: "Shayari • Poetry • Reflective Writing",
      footerRight: "Personal Archive",
      accent: "emerald",
    },
    {
      id: "music-walks",
      title: "Classical Music, Ghazals & Evening Walks",
      badge: "DAILY RITUAL",
      meta: "PUNE EVENING WALKS",
      story:
        "My music taste spans everything from Indian classical ragas and timeless ghazals to instrumental film scores. Stepping away from the desk for a 5 km evening walk in Pune with headphones on is where most of my toughest debugging breakthroughs and creative ideas quietly click into place.",
      footerLeft: "Indian Classical • Ghazals • 5km Walks",
      footerRight: "Daily Reset",
      accent: "neutral",
    },
    {
      id: "cinema-japan",
      title: "Cinema & Dream Destination: Japan",
      badge: "DREAM DESTINATION",
      meta: "TOKYO & KYOTO, JAPAN",
      story:
        "Inspired by Christopher Nolan’s non-linear storytelling (Interstellar, Tenet, Inception) and Japanese craftsmanship, my dream destination is Japan—drawn to the rare harmony between precision engineering, quiet minimalism, traditional ink art, and unforgettable atmosphere in Tokyo and Kyoto.",
      footerLeft: "Nolan Cinema • Minimalism • Japan",
      footerRight: "Horizon Goal",
      accent: "amber",
    },
  ] satisfies PersonalEntry[],

  hobbies: [
    { icon: "🎨", label: "framesbyabhii", detail: "Traditional charcoal & oil painting on paper/canvas, plus literary reels adapting Dostoevsky & Kafka." },
    { icon: "✍️", label: "Poetry & Shayari", detail: "Original Hindi, Urdu, and English verses written late at night." },
    { icon: "🎵", label: "Classical & Ghazals", detail: "Indian classical ragas, ghazals, and instrumental scores on 5 km evening walks in Pune." },
    { icon: "🇯🇵", label: "Cinema & Japan", detail: "System-thinking inspiration from Christopher Nolan films and dream destination: Tokyo & Kyoto, Japan." },
  ],
};

export type Project = (typeof portfolio.projects)[number];
export type Experience = (typeof portfolio.experience)[number];
export type Education = (typeof portfolio.education)[number];
export type Certification = (typeof portfolio.certifications)[number];
export type Hobby = (typeof portfolio.hobbies)[number];
