"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { siteConfig } from "@/data/config";
import { ViewCounter } from "@/components/ui/ViewCounter";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <footer className="w-full py-8 text-center flex flex-col items-center justify-center border-t border-border mt-20">
      {/* Mobile Socials (Hidden on Desktop) */}
      <div className="flex lg:hidden items-center gap-6 mb-6">
        {siteConfig.socials.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            className="p-2 text-muted-foreground hover:text-accent transition-colors"
          >
            {social.icon}
          </a>
        ))}
      </div>

      {/* Mobile Email (Hidden on Desktop) */}
      <div className="lg:hidden flex items-center gap-2 mb-6">
        <a
          href={`mailto:${siteConfig.email}`}
          className="text-sm font-body text-muted-foreground hover:text-accent transition-colors"
        >
          {siteConfig.email}
        </a>
        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label="Copy email address"
          className="p-1.5 rounded-md text-muted-foreground hover:text-accent transition-colors cursor-pointer"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-500" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {/* Bottom Row: Copyright + View Counter */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <p className="text-xs text-muted-foreground font-body">
          Built with 🧡 by Kaushal Baid &copy; {new Date().getFullYear()}
        </p>
        
        <ViewCounter />
      </div>
    </footer>
  );
}