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
    title: "CineFind — Multi-Region OTT Stream Finder",
    description: "Full-stack streaming availability engine for Letterboxd lists, watchlists, and diaries. Features high-throughput batch reconciliation with TMDB/JustWatch, composite regional caching with Turso SQLite at the edge, cross-tab synchronization, and Upstash Redis rate-limiting.",
    tags: ["Next.js", "TypeScript", "Turso (SQLite)", "Upstash Redis", "Cheerio"],
    categories: ["Full-Stack", "Backend"],
    link: "https://cinefind-ott.vercel.app/"
  },
  {
    id: "job-hunter-ai",
    title: "Autonomous AI Job Search Automation Pipeline",
    description: "Serverless CI/CD pipeline built with GitHub Actions to autonomously scrape job boards and evaluate semantic role alignment using LLMs. Dynamically compiles tailored LaTeX resumes via headless Tectonic and delivers ATS-optimized PDFs via secure SMTP.",
    tags: ["Python", "GitHub Actions", "LaTeX", "SMTP"],
    categories: ["AI / Agents"],
    link: "https://github.com/kaushal168/job-hunter-ai"
  },
  {
    id: "market-sentiment-llm",
    title: "Stock Analyst AI Microservice",
    description: "Serverless AI microservice built with Google ADK to transform raw financial news into structured, actionable JSON. Delivers reliable, real-time entity extraction, ticker resolution, and market sentiment analysis to power algorithmic trading pipelines.",
    tags: ["Python", "Google ADK", "Gemini 2.5", "Cloud Run"],
    categories: ["AI / Agents", "Backend"],
    link: "https://github.com/kaushal168/market-sentiment-llm"
  },
  {
    id: "obstacle-detection",
    title: "Real-Time Obstacle Detection",
    description: "An affordable real-time assistive application for the visually impaired. Processes complex spatial data using ARCore to provide low-latency voice feedback loops for near-instantaneous obstacle warnings.",
    tags: ["Kotlin", "Google ARCore", "Android"],
    categories: ["Mobile"],
    link: "https://github.com/kaushal168/Obstacle-Detection"
  },
  {
    id: "scalable-blog",
    title: "High-Concurrency Blog Platform",
    description: "Architected a scalable full-stack platform featuring secure, high-performance RESTful APIs. Implemented robust JWT authentication and Role-Based Access Control (RBAC) architecture.",
    tags: ["React.js", "Node.js", "Express"],
    categories: ["Full-Stack", "Backend"],
    link: "https://github.com/lcnitdgp/darkestwhite2022"
  },
  {
    id: "spend-optimizer-bot",
    title: "Credit Card Spend Optimizer",
    description: "Backend engine and Telegram bot to calculate optimal reward strategies across merchants. Implemented a robust multi-user wallet system with SQLAlchemy, real-time voucher stacking, and a Telegram Mini App UI for seamless route optimization.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Telegram API"],
    categories: ["Backend"],
    link: "https://github.com/kaushal168/Telegram-Spend-Optimizer-Bot"
  }
];
