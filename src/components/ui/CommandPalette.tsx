"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Home,
  Moon,
  Search,
  Sun,
  User,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/data/config";
import { toggleThemeWithSlide } from "@/lib/theme-transition";

interface CommandItem {
  id: string;
  label: string;
  group: "Navigation" | "Actions" | "Connect";
  keywords: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  const closePalette = () => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const handleOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleOpenEvent);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API blocked — open mailto in a new tab as fallback
      // without navigating away (avoids closing the palette mid-interaction)
      window.open(`mailto:${siteConfig.email}`, "_blank", "noopener,noreferrer");
    }
  };

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "home",
        label: "Home",
        group: "Navigation",
        keywords: "home start landing",
        icon: <Home className="w-4 h-4" />,
        onSelect: () => {
          router.push("/");
          closePalette();
        },
      },
      {
        id: "about",
        label: "About",
        group: "Navigation",
        keywords: "about bio intro hero",
        icon: <User className="w-4 h-4" />,
        onSelect: () => {
          router.push("/#about");
          closePalette();
        },
      },
      {
        id: "experience",
        label: "Experience Timeline",
        group: "Navigation",
        keywords: "experience timeline career wells fargo nit",
        icon: <Briefcase className="w-4 h-4" />,
        onSelect: () => {
          router.push("/#experience");
          closePalette();
        },
      },
      {
        id: "projects",
        label: "Projects",
        group: "Navigation",
        keywords: "projects portfolio work cinefind",
        icon: <FolderGit2 className="w-4 h-4" />,
        onSelect: () => {
          router.push("/projects");
          closePalette();
        },
      },
      {
        id: "blog",
        label: "Writings / Blog",
        group: "Navigation",
        keywords: "blog articles writings sanity",
        icon: <BookOpen className="w-4 h-4" />,
        onSelect: () => {
          router.push("/blog");
          closePalette();
        },
      },
      {
        id: "theme",
        label:
          resolvedTheme === "dark"
            ? "Switch to Light Mode"
            : "Switch to Dark Mode",
        group: "Actions",
        keywords: "theme dark light mode appearance toggle",
        icon:
          resolvedTheme === "dark" ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          ),
        onSelect: () => {
          closePalette();
          setTimeout(() => {
            toggleThemeWithSlide(resolvedTheme, setTheme);
          }, 50);
        },
      },
      {
        id: "copy-email",
        label: copiedEmail
          ? `Copied ${siteConfig.email}`
          : `Copy Email (${siteConfig.email})`,
        group: "Actions",
        keywords: "email copy contact mail",
        icon: copiedEmail ? (
          <Check className="w-4 h-4 text-emerald-500" />
        ) : (
          <Copy className="w-4 h-4" />
        ),
        onSelect: () => {
          void copyEmail();
        },
      },
      {
        id: "resume",
        label: "Open Resume (PDF)",
        group: "Connect",
        keywords: "resume cv pdf download",
        icon: <FileText className="w-4 h-4" />,
        onSelect: () => {
          window.open("/resume.pdf", "_blank", "noopener,noreferrer");
          closePalette();
        },
      },
      ...siteConfig.socials.map((social) => ({
        id: `social-${social.name.toLowerCase()}`,
        label: social.name,
        group: "Connect" as const,
        keywords: `${social.name.toLowerCase()} social link profile`,
        icon: <ExternalLink className="w-4 h-4" />,
        onSelect: () => {
          window.open(social.url, "_blank", "noopener,noreferrer");
          closePalette();
        },
      })),
    ],
    [copiedEmail, resolvedTheme, router, setTheme]
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeActiveIndex =
    filteredItems.length > 0 ? Math.min(activeIndex, filteredItems.length - 1) : 0;

  useEffect(() => {
    if (!open) return;
    itemRefs.current[safeActiveIndex]?.scrollIntoView({ block: "nearest" });
  }, [open, safeActiveIndex]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filteredItems.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      filteredItems[safeActiveIndex]?.onSelect();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={closePalette}
          className="fixed inset-0 z-[100] bg-background/70 backdrop-blur-sm flex items-start justify-center pt-[16vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-border bg-card text-card-foreground shadow-2xl overflow-hidden font-heading"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border">
              <Search className="w-4 h-4 text-muted-foreground shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command or search..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[11px] font-mono text-muted-foreground bg-muted border border-border rounded">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filteredItems.length === 0 ? (
                <div className="py-10 text-center text-sm text-muted-foreground">
                  No matching commands found.
                </div>
              ) : (
                filteredItems.map((item, idx) => {
                  const isActive = idx === safeActiveIndex;
                  const showGroupHeader =
                    idx === 0 || filteredItems[idx - 1].group !== item.group;

                  return (
                    <div key={item.id}>
                      {showGroupHeader && (
                        <div className="px-3 pt-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {item.group}
                        </div>
                      )}
                      <button
                        ref={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.onSelect}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left transition-colors cursor-pointer ${
                          isActive
                            ? "bg-accent/10 text-accent"
                            : "text-foreground hover:bg-muted"
                        }`}
                      >
                        <span className="shrink-0">{item.icon}</span>
                        <span className="font-medium truncate">{item.label}</span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
