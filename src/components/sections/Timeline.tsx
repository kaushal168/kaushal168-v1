"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Bot, Server, GraduationCap, Users, Code, Trophy } from "lucide-react";
import { useRef } from "react";

const timelineData = [
  {
    id: 1,
    year: "2026 — Autonomous Systems & Agentic Engineering",
    title: "Shipping Production-Safe Code with Agent Harnesses",
    description: [
      "Built a disciplined multi-agent engineering workflow using GitHub Copilot agent harnesses and structured prompting to drive end-to-end feature delivery, legacy refactoring, and automated testing 40% faster.",
      "Designed strict verification guardrails so every line of agent-authored code ships production-safe, maintaining zero production defects while autonomous workflows remediate code vulnerabilities and LLM security findings.",
      "Completed advanced certifications in Generative AI with LLMs (DeepLearning.AI & AWS) and Model Context Protocol: Advanced Topics (Anthropic Education)."
    ],
    tags: ["Agent Harnesses", "GitHub Copilot", "Prompt Engineering", "MCP", "DevSecOps"],
    icon: <Bot className="w-5 h-5" />,
  },
  {
    id: 2,
    year: "August 2024 to Present — Backend Engineering & Release Leadership",
    title: "Software Engineer (Previously Program Associate) - Wells Fargo",
    description: [
      "Modernizing the Commercial Cards and ACH systems into containerized, resilient Java 21 and Spring Boot 4 microservices on OpenShift, consistently shipping production-safe code across high-stakes payment workflows.",
      "Architected low-latency event streaming with Apache Kafka and IBM MQ to decouple legacy mainframes, guaranteeing zero message loss and eventual consistency at high volume.",
      "Eliminated manual system updates with fault-tolerant Kubernetes batch job pipelines orchestrated via Autosys (99.9% success rate), and owned zero-downtime production deployments across cross-functional teams."
    ],
    tags: ["Java 21", "Spring Boot 4", "Apache Kafka", "IBM MQ", "OpenShift", "Kubernetes"],
    icon: <Server className="w-5 h-5" />,
  },
  {
    id: 3,
    year: "May 2024 — Academic Milestone",
    title: "Graduated. B.Tech in Computer Science",
    description: [
      "National Institute of Technology (NIT), Durgapur (CGPA: 8.65)."
    ],
    tags: ["Computer Science", "Engineering"],
    icon: <GraduationCap className="w-5 h-5" />,
  },
  {
    id: 4,
    year: "May 2023 to April 2024 — Campus Leadership",
    title: "President of Literary Circle & Vice President of QuizInc",
    description: [
      "Spearheaded TEDx and the university's largest literary festival, leading a cross-functional team of 50+ members.",
      "Directed content strategy and logistics for 10+ competitive quizzing events and large-scale university events."
    ],
    tags: ["Leadership", "Event Management", "Strategy"],
    icon: <Users className="w-5 h-5" />,
  },
  {
    id: 5,
    year: "May 2023 to July 2023 — First Industry Experience",
    title: "Intern Analyst — Wells Fargo",
    description: [
      "Engineered a Long Short-Term Memory (LSTM) neural network in Python to automate customer liquidity forecasting.",
      "Delivered 95% predictive accuracy on production data across millions of records, reducing manual ETL effort by 40%."
    ],
    tags: ["Python", "LSTM", "Machine Learning", "ETL"],
    icon: <Code className="w-5 h-5" />,
  },
  {
    id: 6,
    year: "2020 — Foundations & Competitive Programming",
    title: "The Engineering Genesis",
    description: [
      "Began my undergraduate journey with a rigorous focus on first-principles software design, algorithms, data structures, and low-level architecture.",
      "Started competitive programming and actively participated in contests on platforms like CodeChef, Codeforces and Leetcode to build strong algorithmic foundations."
    ],
    tags: ["Competitive Programming", "Data Structures", "Algorithms", "C++", "Python"],
    icon: <Trophy className="w-5 h-5" />,
  },
];

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 80%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001
  });

  const lineHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="max-w-4xl mx-auto p-4 md:p-8 py-20 scroll-mt-24 font-heading">
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-4 text-foreground flex items-center gap-2">
          The Journey
        </h2>
        <p className="text-muted-foreground text-lg">
          A timeline of my professional milestones and technical growth.
        </p>
      </div>

      <div ref={containerRef} className="relative ml-4 md:ml-6 pb-4">
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-border/50" />
        
        <motion.div 
          className="absolute left-0 top-0 w-[2px] bg-accent dark:shadow-[0_0_10px_var(--color-accent)]"
          style={{ height: lineHeight, transformOrigin: "top" }}
        />

        {timelineData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="mb-12 ml-10 md:ml-12 relative group"
          >
            <span className="absolute -left-[51px] md:-left-[59px] flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 z-10 
              bg-white border-slate-200 text-slate-400 group-hover:bg-accent group-hover:text-white group-hover:border-accent
              dark:bg-background dark:border-border dark:text-muted-foreground dark:group-hover:bg-background dark:group-hover:border-accent dark:group-hover:text-accent dark:group-hover:shadow-[0_0_15px_var(--color-accent)]"
            >
              {item.icon}
            </span>

            <div className="relative flex flex-col gap-2 p-6 md:p-8 rounded-2xl border transition-all duration-500 overflow-hidden
              bg-white border-slate-100 shadow-sm hover:shadow-xl hover:border-accent/30 group-hover:-translate-y-1
              dark:bg-card/40 dark:backdrop-blur-md dark:border-border/50 dark:shadow-lg dark:hover:bg-card/60 dark:hover:border-accent/50 dark:group-hover:-translate-y-0"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none dark:from-accent/10" />

              <div className="relative z-10">
                <span className="text-xs font-bold text-accent tracking-wider uppercase">
                  {item.year}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-card-foreground mt-1">
                  {item.title}
                </h3>
                
                <div className="mt-3 flex flex-col gap-3">
                  {item.description.map((sentence, i) => (
                    <p key={i} className="text-slate-600 dark:text-muted-foreground leading-relaxed font-body transition-colors">
                      {sentence}
                    </p>
                  ))}
                </div>

                {item.tags && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag, i) => (
                      <span 
                        key={i} 
                        className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-100 text-slate-600 dark:bg-accent/10 dark:text-accent border border-slate-200 dark:border-accent/20 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}