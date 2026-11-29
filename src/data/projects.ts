export type ProjectCategory = "AI / Agents" | "Backend" | "Full-Stack" | "Mobile";

export const PROJECT_CATEGORIES = [
  "All",
  "AI / Agents",
  "Backend",
  "Full-Stack",
  "Mobile",
] as const;

export type ProjectFilter = (typeof PROJECT_CATEGORIES)[number];

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  categories: ProjectCategory[];
  link: string;
}

export const projects: Project[] = [
  {
    id: "cinefind",
    title: "CineFind — Multi-Region Letterboxd OTT Stream Finder",
    description: "Full-stack web application that resolves real-time OTT availability across 6 countries for Letterboxd lists, watchlists, and diaries. Features chunked parallel TMDB API enrichment, dual-watchlist intersection for group viewing, keyboard-driven Command Palette (⌘K), and a two-tier caching layer combining Upstash Redis rate-limiting with Turso SQLite at the edge.",
    tags: ["Next.js", "TypeScript", "Upstash Redis", "Turso SQLite", "Cheerio", "Tailwind CSS"],
    categories: ["Full-Stack", "Backend"],
    link: "https://cinefind-ott.vercel.app/"
  },
  {
    id: "job-hunter-ai",
    title: "Autonomous AI Job Search Automation Pipeline",
    description: "Automated, serverless CI/CD pipeline built with Python and GitHub Actions that scrapes job boards with stateful deduplication and evaluates role fit via LLM structured outputs. Uses self-healing Tectonic LaTeX builds to compile ATS-optimized PDFs and dispatches them via SMTP, cutting daily application prep time by 80%.",
    tags: ["Python", "GitHub Actions", "AI", "Tectonic", "LaTeX"],
    categories: ["AI / Agents", "Backend"],
    link: "https://github.com/kaushal168/job-hunter-ai"
  },
  {
    id: "market-sentiment-llm",
    title: "Stock Analyst AI Microservice",
    description: "Zero-to-n auto-scaling AI microservice on Google Cloud Run built with Google Agent Development Kit (ADK) to transform unstructured financial news into strictly validated Pydantic JSON schemas. Delivers real-time entity extraction, ticker resolution, polarity metrics, and confidence-scored trading signals for algorithmic investment pipelines.",
    tags: ["Python", "Google ADK", "Gemini 2.5", "Cloud Run"],
    categories: ["AI / Agents", "Backend"],
    link: "https://github.com/kaushal168/market-sentiment-llm"
  },
  {
    id: "obstacle-detection",
    title: "Real-Time Obstacle Detection",
    description: "Real-time assistive Android application for the visually impaired built with Kotlin and Google ARCore. Processes 3D spatial depth data on-device to drive low-latency voice feedback loops for near-instantaneous warnings to avoid obstacles.",
    tags: ["Kotlin", "Google ARCore", "Android"],
    categories: ["Mobile"],
    link: "https://github.com/kaushal168/Obstacle-Detection"
  },
  {
    id: "spend-optimizer-bot",
    title: "Credit Card Spend Optimizer",
    description: "Reward-optimization engine, Telegram bot, and Mini App UI built with FastAPI and PostgreSQL to calculate optimal credit card and real-time voucher-stacking strategies per merchant. Backed by a multi-user wallet system modeled with SQLAlchemy.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Telegram API"],
    categories: ["Backend", "Full-Stack"],
    link: "https://github.com/kaushal168/Telegram-Spend-Optimizer-Bot"
  },
  {
    id: "scalable-blog",
    title: "High-Concurrency Blog Platform",
    description: "Architected a scalable full-stack publishing platform built for NIT Durgapur featuring secure, high-performance RESTful APIs. Implemented robust JWT authentication and Role-Based Access Control (RBAC) architecture.",
    tags: ["React.js", "Node.js", "Express", "JWT"],
    categories: ["Full-Stack", "Backend"],
    link: "https://github.com/lcnitdgp/darkestwhite2022"
  }
];
