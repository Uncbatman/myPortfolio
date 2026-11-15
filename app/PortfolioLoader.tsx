'use client';

import { useEffect, useState } from "react";

export default function PortfolioLoader() {
  const [isLeaving, setIsLeaving] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const revealTimer = window.setTimeout(() => setIsLeaving(true), 2200);
    const removeTimer = window.setTimeout(() => setIsVisible(false), 2700);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`portfolio-loader${isLeaving ? " portfolio-loader-leaving" : ""}`}
      role="status"
      aria-label="Loading portfolio"
      aria-live="polite"
    >
      <div className="loader-mark" aria-hidden="true">
        <div className="wrapper">
          <div className="circle" />
          <div className="circle" />
          <div className="circle" />
          <div className="shadow" />
          <div className="shadow" />
          <div className="shadow" />
        </div>
      </div>
      <span className="loader-caption">ADAM MBORI <span aria-hidden="true">/</span> PORTFOLIO</span>
    </div>
  );
}
