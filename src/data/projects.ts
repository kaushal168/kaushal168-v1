export type ProjectCategory = "AI / ML" | "Backend" | "Full-Stack" | "Mobile";

export const PROJECT_CATEGORIES = [
  "All",
  "AI / ML",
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
  featured?: boolean;
  liveUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    id: "cinefind",
    title: "CineFind: Multi-Region Letterboxd OTT Stream Finder",
    description:
      "Full-stack web application that resolves real-time OTT availability across 6 countries for Letterboxd lists, watchlists, and diaries. Features chunked parallel TMDB API enrichment, dual-watchlist intersection for group viewing, keyboard-driven Command Palette (⌘K), and a two-tier caching layer combining Upstash Redis rate-limiting with Turso SQLite at the edge.",
    tags: ["Next.js", "TypeScript", "Upstash Redis", "Turso SQLite", "Cheerio", "Tailwind CSS"],
    categories: ["Full-Stack", "Backend"],
    featured: true,
    liveUrl: "https://cinefind-ott.vercel.app/",
    githubUrl: "https://github.com/kaushal168/letterboxd-ott-stream-matcher",
  },
  {
    id: "liquidity-trend-predictor",
    title: "Liquidity Trend Predictor: LSTM + Temporal Attention",
    description:
      "Deep learning liquidity forecasting engine using an LSTM architecture with Temporal Attention and P10-P90 quantile risk bands. Packaged with ONNX Runtime inference serving, a FastAPI dashboard, and Docker for low-latency time-series forecasting.",
    tags: ["Python", "TensorFlow", "ONNX Runtime", "FastAPI", "Docker"],
    categories: ["AI / ML", "Backend"],
    featured: true,
    liveUrl: "https://liquidity-trend-predictor.onrender.com",
    githubUrl: "https://github.com/kaushal168/liquidity_trend_predictor",
  },
  {
    id: "job-hunter-ai",
    title: "Autonomous AI Job Search Automation Pipeline",
    description:
      "Automated, serverless CI/CD pipeline built with Python and GitHub Actions that scrapes LinkedIn job boards with stateful deduplication and evaluates role fit via Gemini structured outputs. Uses self-healing Tectonic LaTeX builds to compile tailored ATS-optimized PDFs and dispatches them via SMTP.",
    tags: ["Python", "Gemini", "FastAPI", "GitHub Actions", "LaTeX"],
    categories: ["AI / ML", "Backend"],
    featured: true,
    githubUrl: "https://github.com/kaushal168/job-hunter-ai",
  },
  {
    id: "orbit",
    title: "Orbit: Private Shared Bucket List & Goals Tracker",
    description:
      "Lively, private shared bucket list and timeline goals tracker built as a PWA for duos, hidden behind Alt+V and mobile long-press interactions. Powered by Next.js, Drizzle ORM, Turso SQLite, and Framer Motion.",
    tags: ["Next.js", "TypeScript", "Drizzle ORM", "Turso", "Framer Motion", "PWA"],
    categories: ["Full-Stack", "Mobile"],
    liveUrl: "https://manifestation-orbit.vercel.app/",
    githubUrl: "https://github.com/kaushal168/shared-friends-bucket-list-tracker",
  },
  {
    id: "market-sentiment-llm",
    title: "Stock Analyst AI Microservice",
    description:
      "Zero-to-n auto-scaling AI microservice on Google Cloud Run built with Google Agent Development Kit (ADK) to transform unstructured financial news into strictly validated Pydantic JSON schemas. Delivers real-time entity extraction, ticker resolution, polarity metrics, and confidence-scored trading signals for algorithmic investment pipelines.",
    tags: ["Python", "Google ADK", "Gemini 2.5", "Cloud Run"],
    categories: ["AI / ML", "Backend"],
    githubUrl: "https://github.com/kaushal168/market-sentiment-llm",
  },
  {
    id: "obstacle-detection",
    title: "Real-Time AR Obstacle Detection",
    description:
      "Real-time assistive Android application for the visually impaired combining ARCore Depth API, MediaPipe EfficientDet, TensorFlow Lite, and OpenGL ES. Computes 3D obstacle distance estimation on-device and triggers low-latency TTS voice proximity alerts.",
    tags: ["Java", "Kotlin", "ARCore", "MediaPipe", "TFLite", "OpenGL ES"],
    categories: ["Mobile", "AI / ML"],
    githubUrl: "https://github.com/kaushal168/Obstacle-Detection",
  },
  {
    id: "spend-optimizer-bot",
    title: "Credit Card Spend Optimizer",
    description:
      "Reward-optimization engine, Telegram bot, and Mini App UI built with FastAPI and PostgreSQL to calculate optimal credit card and real-time voucher-stacking strategies per merchant. Backed by a multi-user wallet system modeled with SQLAlchemy.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Telegram API"],
    categories: ["Backend", "Full-Stack"],
    githubUrl: "https://github.com/kaushal168/Telegram-Spend-Optimizer-Bot",
  },
];
