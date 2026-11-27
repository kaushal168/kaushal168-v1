"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  projects,
  type ProjectFilter,
} from "@/data/projects";

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");

  const counts = useMemo(() => {
    const map: Record<ProjectFilter, number> = {
      All: projects.length,
      "AI / Agents": 0,
      Backend: 0,
      "Full-Stack": 0,
      Mobile: 0,
    };

    for (const project of projects) {
      for (const category of project.categories) {
        map[category] += 1;
      }
    }

    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [activeFilter]);

  return (
    <section className="max-w-5xl mx-auto p-4 md:p-8 py-20 font-heading">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground tracking-tight">
          Projects
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
          Building intelligent, low-latency systems to solve real-world problems across AI, real-time processing, and scalable platforms.
        </p>
      </div>

      {/* Domain Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-2 mb-12"
        role="group"
        aria-label="Filter projects by domain"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = activeFilter === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveFilter(category)}
              aria-pressed={isActive}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer border ${
                isActive
                  ? "text-accent-foreground border-accent"
                  : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-accent/40"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-accent -z-0"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                <span>{category}</span>
                <span
                  className={`text-xs font-mono ${
                    isActive
                      ? "text-accent-foreground/80"
                      : "text-muted-foreground/70"
                  }`}
                >
                  {counts[category]}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="flex flex-col border-t border-border">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
              >
                <a
                  href={project.link !== "#" ? project.link : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col md:flex-row md:items-center py-10 border-b border-border hover:border-accent transition-colors duration-500 cursor-pointer gap-8 md:gap-12"
                >
                  <div className={`w-full md:flex-1 flex flex-col order-1 ${isEven ? "md:order-1" : "md:order-2"}`}>
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 transition-transform duration-500 group-hover:translate-x-2 group-hover:text-accent">
                      {project.title}
                    </h3>

                    <div className="flex flex-wrap gap-2 transition-transform duration-500 group-hover:translate-x-2 items-center">
                      {project.tags.map((tag, tagIndex) => (
                        <div key={tag} className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-muted-foreground tracking-widest uppercase">
                            {tag}
                          </span>
                          {tagIndex < project.tags.length - 1 && (
                            <span className="text-muted-foreground/40 text-xs font-bold">•</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={`w-full md:flex-1 order-2 ${isEven ? "md:order-2" : "md:order-1"}`}>
                    <p className="text-muted-foreground font-body leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                      {project.description}
                    </p>
                  </div>

                  <div className="order-3 flex-shrink-0 w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground transition-all duration-500 group-hover:bg-accent group-hover:text-white group-hover:border-accent group-hover:-translate-y-1 group-hover:translate-x-1 mt-2 md:mt-0 self-end md:self-center">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </a>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}