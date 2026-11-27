"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { siteConfig } from "@/data/config";

export function EmailSide() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 1 }}
      className="fixed bottom-0 right-10 z-50 hidden lg:flex flex-col items-center gap-4 after:content-[''] after:w-[1px] after:h-24 after:bg-muted-foreground"
    >
      <div className="relative flex items-center justify-center">
        {copied && (
          <span className="absolute -left-16 px-2 py-0.5 rounded-md bg-accent text-accent-foreground text-[11px] font-medium shadow-sm whitespace-nowrap">
            Copied!
          </span>
        )}
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy email address"
          title="Copy email address"
          className="p-1.5 rounded-md text-muted-foreground hover:text-accent transition-colors cursor-pointer"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-500" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      <a
        href={`mailto:${siteConfig.email}`}
        className="text-sm font-body tracking-[0.2em] text-muted-foreground hover:text-accent hover:-translate-y-1 transition-all"
        style={{ writingMode: "vertical-rl" }} // CSS trick for vertical text
      >
        {siteConfig.email}
      </a>
    </motion.div>
  );
}