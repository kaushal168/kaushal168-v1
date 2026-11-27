import { flushSync } from "react-dom";

let transitionSeq = 0;

/**
 * Switches between light and dark themes using the View Transitions API
 * for a right-to-left page slide wipe when supported and motion is allowed.
 */
export function toggleThemeWithSlide(
  currentTheme: string | undefined,
  setTheme: (theme: string) => void
) {
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const doc = document as Document & {
    startViewTransition?: (callback: () => void) => {
      ready: Promise<void>;
      finished: Promise<void>;
    };
  };

  if (!doc.startViewTransition || prefersReducedMotion) {
    setTheme(nextTheme);
    return;
  }

  const seq = ++transitionSeq;
  const root = document.documentElement;
  root.classList.add("theme-transitioning");
  root.setAttribute("data-theme-transition", "rtl");

  const transition = doc.startViewTransition(() => {
    // Update the root class and colorScheme synchronously so the browser
    // snapshots the final theme state immediately without waiting on effects.
    root.classList.toggle("dark", nextTheme === "dark");
    root.style.colorScheme = nextTheme;
    flushSync(() => {
      setTheme(nextTheme);
    });
  });

  transition.finished.finally(() => {
    if (seq === transitionSeq) {
      root.classList.remove("theme-transitioning");
      root.removeAttribute("data-theme-transition");
    }
  });
}
