"use client";

import { useEffect, useRef, useState } from "react";

const THEME_STORAGE_KEY = "adam-portfolio-theme";

export default function ThemeToggle() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.dataset.theme !== "light");
    };

    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      root.dataset.theme = nextTheme;
    } else {
      const button = buttonRef.current ?? event.currentTarget;
      const rect = button.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const overlay = document.createElement("span");
      overlay.className = "ink-theme-overlay";
      overlay.style.setProperty("--ink-origin-x", `${x}px`);
      overlay.style.setProperty("--ink-origin-y", `${y}px`);
      overlay.style.setProperty("--ink-target", nextTheme === "light" ? "#f6f4ef" : "#0b0b0f");
      document.body.appendChild(overlay);

      root.classList.add("theme-fade");
      root.dataset.theme = nextTheme;
      void overlay.offsetWidth;
      overlay.classList.add("is-active");

      window.setTimeout(() => {
        root.classList.remove("theme-fade");
        overlay.remove();
      }, 720);
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // The visual theme still works when storage is unavailable.
    }
  };

  return (
    <button
      ref={buttonRef}
      className="theme-toggle"
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} appearance`}
      aria-pressed={isDark}
      title={`Switch to ${isDark ? "light" : "dark"} appearance`}
    >
      <svg
        className="theme-flask-icon"
        viewBox="0 0 24 24"
        width="18"
        height="18"
        aria-hidden="true"
      >
        <path
          d="M9 3h6M10 3v5.2l-5.1 8.7A2.1 2.1 0 0 0 6.7 20h10.6a2.1 2.1 0 0 0 1.8-3.1L14 8.2V3"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.55"
        />
        <path
          d="M7.1 15.2h9.8l1.3 2.2a1 1 0 0 1-.9 1.5H6.7a1 1 0 0 1-.9-1.5l1.3-2.2Z"
          fill="currentColor"
          opacity=".72"
        />
      </svg>
    </button>
  );
}
