"use client";

import { useEffect, useState } from "react";

function ArrowUpIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </svg>
  );
}

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.dispatchEvent(
      new CustomEvent("portfolio:hero-view", { detail: "profile" }),
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-4 left-4 z-50 flex h-11 items-center gap-2 border border-paper/25 bg-ink px-3.5 sm:bottom-6 sm:left-6 sm:h-12 sm:px-4 font-mono text-[10px] tracking-[0.18em] text-paper uppercase transition-all duration-300 ease-out hover:border-paper hover:bg-paper hover:text-ink ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUpIcon className="h-4 w-4" />
      <span className="hidden sm:inline">Top</span>
    </button>
  );
}
