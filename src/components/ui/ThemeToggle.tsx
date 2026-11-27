"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { toggleThemeWithSlide } from "@/lib/theme-transition";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { resolvedTheme, setTheme } = useTheme();

  if (!mounted) return <div className="w-[42px] h-[42px] rounded-lg bg-muted border border-border animate-pulse shadow-sm" />;

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => toggleThemeWithSlide(resolvedTheme, setTheme)}
      className="p-2.5 rounded-lg bg-muted text-muted-foreground hover:text-accent hover:bg-muted/80 transition-all border border-border shadow-sm focus:outline-none focus:ring-2 focus:ring-accent/50 cursor-pointer"
      aria-label="Toggle Dark Mode"
    >
      {resolvedTheme === "dark" ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </motion.button>
  );
}