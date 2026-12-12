"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  const featured = projects.filter((project) => project.featured);

  return (
    <section className="max-w-6xl mx-auto p-4 md:p-8 py-12 font-heading">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Featured Work
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            Selected systems across full-stack platforms, ML serving, and autonomous AI pipelines.
          </p>
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline shrink-0 group"
        >
          View all {projects.length} projects
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {featured.map((project, index) => {
          const href = project.liveUrl || project.githubUrl || "/projects";

          return (
            <motion.a
              key={project.id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group rounded-3xl bg-card border border-border p-6 flex flex-col justify-between shadow-sm hover:shadow-lg hover:border-accent/50 transition-all duration-300"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-lg font-bold text-card-foreground group-hover:text-accent transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <span className="shrink-0 w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <p className="text-sm text-muted-foreground font-body leading-relaxed line-clamp-3 mb-5">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-muted text-muted-foreground border border-border"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
