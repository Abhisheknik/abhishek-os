import type { PipelineStep } from "@/types";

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
    email: "abhisheknikam006n@gmail.com",
    github: "https://github.com/Abhisheknik",
    linkedin: "https://www.linkedin.com/in/abhisheknikamdev",
    summary:
      "Full Stack Software Engineer with 2+ years of experience building and maintaining enterprise web applications, modernizing legacy systems, and integrating third-party platforms, paired with visual storytelling, sketching, and poetry.",
  },

  experience: [
    {
      company: "iMocha",
      role: "Associate Software Engineer",
      period: "Sep 2024 – Present",
      location: "Pune, India",
      highlights: [
        "Legacy Modernization: Migrated core RESTful Web APIs from .NET Framework 4.5 to .NET 8 and legacy ASP.NET MVC admin modules to Angular 19 with full functional parity.",
        "High-Scale Reporting: Engineered a SQL Server Report Function Engine handling 20,000+ candidates with optimized T-SQL queries and indexing.",
        "PDF Engine Overhaul: Re-engineered the PDF Report Engine using Playwright, significantly cutting document generation latency for enterprise assessments.",
        "Enterprise Integrations: Built and maintained production API/webhook integrations with Workday, SAP, Workable, Oracle ATS, Kombo, and HubSpot CRM (subscription billing), monitored via Azure Application Insights.",
      ],
    },
    {
      company: "Probity",
      role: "Flutter Developer Intern",
      period: "Jan 2024 – Jun 2024",
      location: "Nashik, India (On-site)",
      highlights: [
        "Cross-Platform & API Testing: Built Flutter mobile features and conducted REST API testing across a 6-month on-site internship.",
        "Research & ML: Explored Generative Adversarial Networks (GANs) alongside mobile UI architecture.",
      ],
    },
    {
      company: "Hacktoberfest",
      role: "Open Source Contributor",
      period: "Oct 2023 – Nov 2023",
      location: "Remote",
      highlights: [
        "Open-Source Collaboration: Contributed to Node.js repositories, strengthening Git workflows, pull requests, and issue resolution.",
      ],
    },
    {
      company: "Microsoft",
      role: "Future Ready Talent Intern",
      period: "May 2022 – Dec 2022",
      location: "Remote",
      highlights: [
        "Cloud & AI Foundations: Completed Microsoft Learn modules and assessments across Azure, Cybersecurity, Artificial Intelligence, Unity, Bootstrap, and GitHub.",
      ],
    },
    {
      company: "Alphansol Private Limited",
      role: "Software Developer Intern",
      period: "Jun 2022 – Nov 2022",
      location: "Thane, India",
      highlights: [
        "365 Care Healthcare App: Developed core web application modules using PHP, CodeIgniter, and MySQL.",
        "ASP.NET & C# Modules: Enhanced web application functionality by building backend modules in ASP.NET and C#.",
      ],
    },
  ],

  projects: [
    {
      id: "vigilhook",
      name: "VigilHook",
      featured: true,
      badge: "OPEN SOURCE • 2026",
      subtitle: "Self-Healing Event Gateway & DLQ",
      highlightBadge: "202 Accepted",
      metric: "",
      metricsStrip: [
        "Zero-PII Memory Sanitizer",
        "<1ms Schema Repair",
        "Zero LLM Latency",
        "AES-256 Replay Vault",
      ],
      calloutStrip: "",
      live: "https://vigilhook.vercel.app",
      github: "https://github.com/Abhisheknik/VigilHook",
      tags: [
        "<1 ms Rule Latency",
        "Zero AI Runtime Cost",
        "AES-256 Encryption",
        "System.Threading.Channels",
        "PostgreSQL",
        ".NET 9",
      ],
      description:
        "A self-healing gateway that intercepts, sanitizes, and repairs broken API webhooks before they crash your app.",
      problem:
        "Upstream vendor APIs change their payload structure without warning, silently breaking downstream services, dropping customer data, or leaking private PII into system logs.",
      solution: "In-memory sanitization & bounded System.Threading.Channels queue.",
      impact:
        "Instead of letting broken webhooks fail or using slow, costly AI APIs in production, VigilHook quarantines drift, applies sub-millisecond repair rules, and delivers safe, validated payloads.",
      pipelineSteps: [
        { label: "1. INGEST", sublabel: "Incoming Webhook (Stripe, Shopify, Workday)" },
        { label: "2. SANITIZE", sublabel: "Zero-PII Masking (AES-256 in memory)" },
        { label: "3. DETECT & HEAL", sublabel: "Schema Drift Intercept" },
        { label: "4. REPAIR (<1ms)", sublabel: "Deterministic Rules (Zero LLM)" },
        { label: "5. DISPATCH", sublabel: "Delivered to App / Failed to DLQ" },
      ] satisfies PipelineStep[],
      details: [
        "In-memory Zero-PII sanitization & bounded System.Threading.Channels queue",
        "AES-256 Data Protection replay vault purged immediately upon delivery",
        "Deterministic rule compilation (<1 ms) with zero recurring LLM runtime costs",
      ],
      architecture: [
        { step: "Webhook Ingest", desc: "HMAC" },
        { step: "BoundedChannel Queue", desc: "202" },
        { step: "Zero-PII Masking", desc: "AES-256" },
        { step: "Deterministic Schema Engine", desc: "<1ms" },
        { step: "Polly Retry / DLQ", desc: "Purge" },
      ],
      tech: {
        Backend: [".NET 9", "C#", "System.Threading.Channels"],
        Security: ["AES-256", "Zero-PII Masking"],
        Storage: ["PostgreSQL", "Docker"],
      },
    },
    {
      id: "multi-agent-support",
      name: "Multi-Agent AI Customer Support Pipeline",
      featured: false,
      badge: "2025",
      subtitle: "",
      highlightBadge: "",
      metric: "",
      metricsStrip: [],
      calloutStrip:
        "75% Token Usage Reduction via smart semantic routing before LLM invocation • Built with .NET Minimal APIs, SQLite, and Server-Sent Events.",
      live: "https://super-ai-agent-i9zf.onrender.com/",
      github: "https://github.com/Abhisheknik",
      tags: ["C# .NET", "Gemini Flash", "SQLite", "SSE Streaming", "RAG Agent"],
      description:
        "An autonomous customer service router that classifies, retrieves, and answers queries via streaming.",
      problem:
        "Naive single-LLM pipelines incur high token overhead and slow response times.",
      solution:
        "Intent Classifier + RAG Retriever agents on .NET Minimal API with multi-LLM routing.",
      impact: "75% token reduction with real-time SSE streaming.",
      pipelineSteps: [
        { label: "User Message" },
        { label: "Intent Classifier" },
        { label: "RAG Knowledge Search", sublabel: "SQLite" },
        { label: "LLM Router", sublabel: "Gemini / Groq" },
        { label: "SSE Stream Response" },
      ] satisfies PipelineStep[],
      details: [
        "Intent Classifier agent routes queries to specialized handlers",
        "RAG Retriever backed by SQLite knowledge base",
        "Multi-LLM router across Gemini Flash, Groq, and Ollama with SSE streaming",
      ],
      architecture: [
        { step: "User Query", desc: "Input" },
        { step: "Intent Classifier Agent", desc: "Routing" },
        { step: "RAG Knowledge Base", desc: "SQLite" },
        { step: "Multi-LLM Router", desc: "Gemini / Groq / Ollama" },
        { step: "SSE Stream", desc: "Real-time" },
      ],
      tech: {
        AI: ["Gemini Flash", "Groq", "Ollama", "RAG"],
        Backend: [".NET Minimal APIs", "C#"],
        Storage: ["SQLite", "SSE", "Docker"],
      },
    },
    {
      id: "data-extraction",
      name: "Data Extraction Engine",
      featured: false,
      badge: "OCR PIPELINE",
      subtitle: "",
      highlightBadge: "",
      metric: "",
      metricsStrip: [],
      calloutStrip:
        "Processes complex intake documents into validated structured JSON in seconds, removing manual data entry backlog.",
      live: "",
      github: "",
      tags: ["Python", "Tesseract OCR", "Pandas", "Regex", "Streamlit", "Docker"],
      description:
        "Automating document ingestion and structured data capture from legacy medical forms.",
      problem: "Manual entry from scanned medical intake forms is slow and error-prone.",
      solution: "Tesseract OCR + Regex parsing + Pandas transformation with Streamlit UI.",
      impact: "Automated structured extraction and verification workflow.",
      pipelineSteps: [
        { label: "Upload Form" },
        { label: "Tesseract OCR" },
        { label: "Regex Extraction" },
        { label: "Pandas Transformation" },
        { label: "Streamlit Dashboard" },
      ] satisfies PipelineStep[],
      details: [
        "Automated document capture from medical intake PDFs and images",
        "Tesseract OCR and Regex-based structured field parsing",
        "Pandas data transformation with interactive Streamlit review dashboard",
      ],
      architecture: [
        { step: "Uploaded PDF/Image", desc: "Intake" },
        { step: "Tesseract OCR Capture", desc: "OCR" },
        { step: "Regex-Based Parsing", desc: "Parse" },
        { step: "Pandas Transformation", desc: "Transform" },
        { step: "Streamlit Review", desc: "Verify" },
      ],
      tech: {
        Core: ["Python", "Tesseract OCR", "Regex"],
        Data: ["Pandas", "Streamlit", "Docker"],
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
    "Gemini Flash": ["multi-agent-support"],
    Groq: ["multi-agent-support"],
    Ollama: ["multi-agent-support"],
    "C#": ["vigilhook", "multi-agent-support"],
    ".NET 9": ["vigilhook"],
    PostgreSQL: ["vigilhook"],
    Docker: ["vigilhook", "multi-agent-support", "data-extraction"],
    SQLite: ["multi-agent-support"],
    Python: ["data-extraction"],
  } as Record<string, string[]>,

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "R. H. Sapat College of Engineering",
      location: "Nashik, India",
      period: "Aug 2022 – Jun 2024",
      honors: "First Class with Distinction",
      cgpa: "8.24 / 10",
    },
  ],

  certifications: [
    {
      name: "Azure Fundamentals (AZ-900)",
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
        "Working with charcoal pencils and oil brushes teaches deliberate craft: there is no Ctrl+Z on paper. Through framesbyabhii, I combine hand-drawn studies with literary essays adapting Dostoevsky (Notes from Underground, White Nights) and Franz Kafka, alongside indie world-building prototypes like Senju Arc.",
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
        "Words written on paper and lines of code, both search for their own meaning in silence.",
      story:
        "Writing shayari and quiet verses late at night sharpens my sense of rhythm, brevity, and emotional clarity, distilling complex feelings into two lines the same way clean architecture distills complex logic into clear abstractions.",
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
        "Inspired by Christopher Nolan’s non-linear storytelling (Interstellar, Tenet, Inception) and Japanese craftsmanship, my dream destination is Japan, drawn to the rare harmony between precision engineering, quiet minimalism, traditional ink art, and unforgettable atmosphere in Tokyo and Kyoto.",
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
