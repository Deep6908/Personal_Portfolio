// Keep project claims and their evidence together. Missing content stays out of production.
export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  technologies: readonly string[];
  source?: string;
  demo?: string;
  demoLabel?: string;
  evidence?: string;
}

export interface FeaturedProject extends Project {
  purpose: string;
  details: readonly string[];
  image: { src: string; alt: string; caption: string };
}

export const profile = {
  name: "Deeptangshu Paul",
  currentEmployer: "IndusInd Bank",
  previousEmployer: "MAQ Software",
  resume: "/Deeptangshu_Paul_Resume.pdf",
  github: "https://github.com/Deep6908",
  email: "pauldeeptangshu981@gmail.com",
  linkedin: "https://linkedin.com/in/deeptangshu-p",
  leetcode: "https://leetcode.com/u/Deeptanshu6908/",
  availability: "Open to full-time engineering roles",
};

// Employment titles, chronology, education, and recognition checked against the
// replacement résumé on 2026-11-19. Omit internal counts and proprietary workflows.
export const experience = [
  {
    id: "experience-indusind",
    employer: "IndusInd Bank",
    role: "Software Engineer, Internal Audit",
    kind: "Full-time",
    start: "2026-07",
    startLabel: "Jul 2026",
    end: null,
    endLabel: "Present",
    details: [
      "Develop Python and SQL workflows for audit reporting and data automation.",
      "Build reporting interfaces with React and Python, backed by Databricks.",
    ],
    technologies: "Python · SQL · Databricks · React",
  },
  {
    id: "experience-maq",
    employer: "MAQ Software",
    role: "Associate Software Engineer",
    kind: "Internship",
    start: "2026-01",
    startLabel: "Jan 2026",
    end: "2026-05",
    endLabel: "May 2026",
    details: [
      "Developed REST APIs and microservices, deployed through Azure DevOps CI/CD on Linux.",
      "Built PySpark and SQL ETL pipelines on Databricks; investigated query and pipeline failures.",
    ],
    technologies: "REST APIs · PySpark · SQL · Databricks · Azure DevOps",
  },
] as const;

export const capabilities = [
  { name: "Systems programming", description: "C++17, POSIX sockets, and edge-triggered epoll in an HTTP/1.1 server.", href: "#http-server-heading", evidence: "HTTP/1.1 Server" },
  { name: "AI evaluation", description: "Paired comparisons, deterministic regression gates, and trace-linked reports.", href: "#vaanibench-heading", evidence: "VaaniBench" },
  { name: "Application engineering", description: "PDF processing, protected document routes, and PostgreSQL persistence.", href: "#sommaire-heading", evidence: "Sommaire AI" },
  { name: "Data engineering", description: "Professional work with PySpark and SQL ETL pipelines on Databricks.", href: "#experience-maq", evidence: "MAQ Software" },
] as const;

export const vaanibench = {
  id: "vaanibench",
  name: "VaaniBench",
  category: "AI evaluation",
  purpose: "Did a configuration change make responses worse?",
  description: "A conversational AI evaluation and observability MVP. Compares configurations on fixed synthetic conversations, with English, Hindi, and code-switched fixtures.",
  details: ["Paired A/B comparisons and deterministic regression gates.", "Trace-linked reports using OpenTelemetry. Public demo uses mock responses."],
  technologies: ["Python", "Pydantic", "pytest", "OpenTelemetry"],
  source: "https://github.com/Deep6908/VaaniBench-AI",
  demo: "https://vaanibench-ai.onrender.com/",
  demoLabel: "Public mock demo",
  image: { src: "/projects/vaanibench-demo.jpg", alt: "VaaniBench's actual public evaluation studio, showing mock comparison configuration and an empty comparison panel before a run.", caption: "Actual interface / public mock demo" },
  evidence: "Public VaaniBench-AI README and deployed public demo inspected. Synthetic language fixtures are convenience cases, not a representative multilingual benchmark. No production-readiness or model-quality claims.",
} satisfies FeaturedProject;

export const sommaire = {
  id: "sommaire",
  name: "Sommaire AI",
  category: "AI application",
  purpose: "Turn a long PDF into something you can work with.",
  description: "A PDF summarization application with a structured reading view, saved summaries, and Markdown export. The public example shows an operating-systems document summarized into key insights.",
  details: ["LangChain PDF extraction and AI-generated structured summaries.", "Protected document routes and PostgreSQL persistence."],
  technologies: ["Next.js", "TypeScript", "LangChain", "PostgreSQL"],
  source: "https://github.com/Deep6908/Sommaire-AI-PDF-Summarizer-SaaS-Application",
  demo: "https://sommaireai-pdf-summarizer.vercel.app/",
  image: { src: "/projects/sommaire-public-example.jpg", alt: "Sommaire's actual public example summary viewer with a Quick Overview of an operating-systems document.", caption: "Actual interface / public example summary" },
  evidence: "Public repository description, sommaire/README.md, package metadata, and deployed public sample inspected. No authenticated upload, payment, or model-output quality test was performed.",
} satisfies FeaturedProject;

export const otherProjects: readonly Project[] = [
  {
    id: "http-server",
    name: "HTTP/1.1 Server",
    category: "Systems / Backend",
    description: "A multithreaded HTTP server written in C++17 using raw POSIX sockets and edge-triggered epoll. An exploration of what happens beneath a web framework.",
    technologies: ["C++17", "POSIX sockets", "epoll"],
    source: "https://github.com/Deep6908/HTTP-1.1-Web-Server",
    evidence: "Implementation summary verified against the public repository. Benchmark claims intentionally omitted pending reproducible evidence.",
  },
  {
    id: "groovy-bugs",
    name: "Groovy Bugs",
    category: "Full-stack / Commerce",
    description: "An e-commerce application with custom design previews, WhatsApp checkout, and role-based administration.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    source: "https://github.com/Deep6908/Groovy-Bugs-Ecommerce-website",
    demo: "https://groovy-bugs-on73.vercel.app/",
    evidence: "Descriptions and links retained from existing repository content; numerical outcome claims removed.",
  },
  {
    id: "gemini-chatbot",
    name: "Gemini Image Chatbot",
    category: "Applied AI / Experiment",
    description: "An image-analysis chatbot exploring the Gemini API, with a sense of Indian cultural humor.",
    technologies: ["TypeScript", "Gemini API", "React"],
    source: "https://github.com/Deep6908/Gemini-Image-Chatbot",
    evidence: "Description and stack retained from existing repository content.",
  },
];
