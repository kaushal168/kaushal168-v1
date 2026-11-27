"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * On every route change, if the URL contains a hash, smoothly scrolls the
 * matching element into view after the page has had time to render.
 *
 * This is needed because Next.js App Router does not auto-scroll to anchor
 * targets when navigating between routes (e.g. /projects → /#experience).
 * Same-page hash clicks work natively; this only fires for cross-route cases.
 */
export function HashScrollRestorer() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    const id = hash.slice(1); // strip the leading '#'

    // Allow the new page content to mount before attempting to scroll
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 120);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
