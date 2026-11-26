"use client";

import { useEffect, useRef, useState } from "react";

const THEME_STORAGE_KEY = "adam-portfolio-theme";
const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

type Theme = "light" | "dark";

let inkFilterSequence = 0;

function persistTheme(theme: Theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // The visual theme still works when storage is unavailable.
  }
}

function createInkOverlay(x: number, y: number, target: Theme) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const radius =
    Math.max(
      Math.hypot(x, y),
      Math.hypot(width - x, y),
      Math.hypot(x, height - y),
      Math.hypot(width - x, height - y),
    ) + 96;
  const filterId = `ink-bleed-filter-${++inkFilterSequence}`;
  const overlay = document.createElementNS(SVG_NAMESPACE, "svg");
  overlay.setAttribute("viewBox", `0 0 ${width} ${height}`);
  overlay.setAttribute("preserveAspectRatio", "none");
  overlay.setAttribute("aria-hidden", "true");
  overlay.classList.add("ink-theme-overlay");
  overlay.style.setProperty("--ink-target", target === "light" ? "#f6f4ef" : "#0b0b0f");
  overlay.style.setProperty("--ink-radius", `${radius}px`);

  const definitions = document.createElementNS(SVG_NAMESPACE, "defs");
  const filter = document.createElementNS(SVG_NAMESPACE, "filter");
  filter.id = filterId;
  filter.setAttribute("filterUnits", "userSpaceOnUse");
  filter.setAttribute("primitiveUnits", "userSpaceOnUse");
  filter.setAttribute("x", "-80");
  filter.setAttribute("y", "-80");
  filter.setAttribute("width", `${width + 160}`);
  filter.setAttribute("height", `${height + 160}`);

  const broadNoise = document.createElementNS(SVG_NAMESPACE, "feTurbulence");
  broadNoise.setAttribute("type", "fractalNoise");
  broadNoise.setAttribute("baseFrequency", "0.014 0.021");
  broadNoise.setAttribute("numOctaves", "3");
  broadNoise.setAttribute("seed", String(inkFilterSequence));
  broadNoise.setAttribute("result", "broadNoise");

  const broadSpread = document.createElementNS(SVG_NAMESPACE, "feDisplacementMap");
  broadSpread.setAttribute("in", "SourceGraphic");
  broadSpread.setAttribute("in2", "broadNoise");
  broadSpread.setAttribute("scale", "68");
  broadSpread.setAttribute("xChannelSelector", "R");
  broadSpread.setAttribute("yChannelSelector", "G");
  broadSpread.setAttribute("result", "inkEdge");

  const feather = document.createElementNS(SVG_NAMESPACE, "feGaussianBlur");
  feather.setAttribute("in", "inkEdge");
  feather.setAttribute("stdDeviation", "1.4");

  filter.append(broadNoise, broadSpread, feather);
  definitions.appendChild(filter);

  const ink = document.createElementNS(SVG_NAMESPACE, "circle");
  ink.setAttribute("cx", `${x}`);
  ink.setAttribute("cy", `${y}`);
  ink.setAttribute("filter", `url(#${filterId})`);

  overlay.append(definitions, ink);
  return overlay;
}

export default function ThemeToggle() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const pendingThemeRef = useRef<Theme | null>(null);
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

    return () => {
      observer.disconnect();
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      pendingThemeRef.current = null;
      document.querySelector(".ink-theme-overlay")?.remove();
    };
  }, []);

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const currentTheme: Theme = root.dataset.theme === "light" ? "light" : "dark";
    const nextTheme: Theme = currentTheme === "light" ? "dark" : "light";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const activeOverlay = document.querySelector<SVGSVGElement>(".ink-theme-overlay");

    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    if (activeOverlay) {
      pendingThemeRef.current = null;
      activeOverlay.remove();
      return;
    }

    if (reduceMotion) {
      root.dataset.theme = nextTheme;
      persistTheme(nextTheme);
      return;
    }

    const button = buttonRef.current ?? event.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const overlay = createInkOverlay(x, y, nextTheme);
    const ink = overlay.querySelector("circle");
    if (!ink) throw new Error("Ink overlay circle is missing");
    document.body.appendChild(overlay);

    pendingThemeRef.current = nextTheme;
    void overlay.getBoundingClientRect();
    overlay.classList.add("is-active");

    const finishTransition = () => {
      if (!overlay.isConnected || pendingThemeRef.current !== nextTheme) return;
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      transitionTimerRef.current = null;
      pendingThemeRef.current = null;
      root.dataset.theme = nextTheme;
      persistTheme(nextTheme);
      overlay.remove();
    };

    ink.addEventListener("transitionend", (transitionEvent) => {
      if (transitionEvent.propertyName === "r") finishTransition();
    });
    transitionTimerRef.current = window.setTimeout(finishTransition, 1700);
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
