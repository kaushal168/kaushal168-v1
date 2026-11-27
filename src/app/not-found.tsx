import Link from "next/link";
import { ArrowLeft, BookOpen, FolderGit2, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto py-24 px-4 font-heading">
      <div className="rounded-3xl bg-card border border-border p-8 md:p-12 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted border border-border text-xs font-mono text-accent mb-6">
          <span>ERROR 404</span>
          <span className="text-muted-foreground">•</span>
          <span className="text-muted-foreground">ROUTE_NOT_FOUND</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-card-foreground mb-4">
          Page not found.
        </h1>
        <p className="text-muted-foreground text-base md:text-lg font-body leading-relaxed mb-8 max-w-xl">
          The route you requested doesn&apos;t exist or may have moved. Jump back to one of the main sections below, or press{" "}
          <kbd className="px-1.5 py-0.5 rounded bg-muted border border-border text-xs font-mono text-foreground">
            ⌘K
          </kbd>{" "}
          to navigate anywhere.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link
            href="/"
            className="group rounded-2xl bg-foreground text-background p-4 flex items-center justify-between font-semibold text-sm hover:bg-foreground/90 transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <Home className="w-4 h-4" />
              Go Home
            </span>
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/projects"
            className="rounded-2xl bg-muted border border-border text-foreground p-4 flex items-center gap-2 font-semibold text-sm hover:border-accent/50 hover:text-accent transition-colors"
          >
            <FolderGit2 className="w-4 h-4" />
            Projects
          </Link>

          <Link
            href="/blog"
            className="rounded-2xl bg-muted border border-border text-foreground p-4 flex items-center gap-2 font-semibold text-sm hover:border-accent/50 hover:text-accent transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            Writings
          </Link>
        </div>
      </div>
    </section>
  );
}
