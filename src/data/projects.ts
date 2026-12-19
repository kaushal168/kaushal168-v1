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
      "Full-stack app and hosted stateless MCP server resolving real-time OTT availability across 6 countries for Letterboxd watchlists, lists, and Watch Party overlaps. Combines chunked parallel TMDB enrichment, a ⌘K command palette, and two-tier Upstash Redis caching/rate-limiting with 15-day Turso SQLite persistence.",
    tags: ["Next.js", "TypeScript", "MCP", "Upstash Redis", "Turso SQLite", "Cheerio"],
    categories: ["Full-Stack", "Backend"],
    featured: true,
    liveUrl: "https://cinefind-ott.vercel.app/",
    githubUrl: "https://github.com/kaushal168/letterboxd-ott-stream-matcher",
  },
  {
    id: "liquidity-trend-predictor",
    title: "Liquidity Trend Predictor: PyTorch LSTM + Temporal Attention",
    description:
      "Multivariate PyTorch Attention-LSTM forecasting engine predicting 14-day liquidity trajectories and monotonic P10-P90 quantile risk bands. Validated via leakage-free 5-fold walk-forward backtesting (69.21% directional accuracy, +6.56% RMSE / +9.38% MAE lift vs. naive persistence, 0.00% quantile crossing) and served via FastAPI + ONNX Runtime (0.21ms p50 CPU latency, 6.03x speedup over PyTorch eager).",
    tags: ["Python", "PyTorch", "ONNX Runtime", "FastAPI", "Docker"],
    categories: ["AI / ML", "Backend"],
    featured: true,
    liveUrl: "https://liquidity-trend-predictor.onrender.com",
    githubUrl: "https://github.com/kaushal168/liquidity_trend_predictor",
  },
  {
    id: "market-sentiment-llm",
    title: "Market Sentiment & Ticker ADK Microservice",
    description:
      "Eval-driven financial news classification microservice built with Google ADK, Gemini 3.5 Flash-Lite, FastAPI, and Docker to enforce strict Pydantic v2 JSON schemas (sentiment, confidence, entities, tickers, and exchange disambiguation). Backed by a 60-sample golden eval harness (1.00 Macro F1, 100% schema adherence, 1.05s p95 latency, $0.37/1k calls), 429/5xx backoff retries, and a GitHub Actions CI regression gate.",
    tags: ["Python", "Google ADK", "Gemini 3.5", "FastAPI", "Pydantic", "Docker", "GitHub Actions"],
    categories: ["AI / ML", "Backend"],
    featured: true,
    liveUrl: "https://market-sentiment-llm.onrender.com",
    githubUrl: "https://github.com/kaushal168/market-sentiment-llm",
  },
  {
    id: "job-hunter-ai",
    title: "Autonomous AI Job Search Automation Pipeline",
    description:
      "Scheduled, serverless pipeline built with Python and GitHub Actions that ingests LinkedIn job board feeds with stateful deduplication and evaluates role fit via Gemini Pydantic structured outputs. Uses self-healing Tectonic LaTeX builds with a PyMuPDF 1-page cover letter guardrail to compile tailored ATS-optimized PDFs and dispatch them with run digests via SMTP.",
    tags: ["Python", "Gemini", "Pydantic", "GitHub Actions", "Tectonic", "LaTeX"],
    categories: ["AI / ML", "Backend"],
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
