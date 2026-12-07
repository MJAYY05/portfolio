"use client";

import { useEffect, useRef, useState } from "react";

const SECTIONS = [
  { id: "hero", number: "01", label: "Home / About" },
  { id: "skills", number: "02", label: "Skills" },
  { id: "project", number: "03", label: "Projects" },
  { id: "activity", number: "04", label: "Activity" },
  { id: "contact", number: "05", label: "Contact" },
];

export default function PortfolioHUD() {
  const [activeSection, setActiveSection] = useState("hero");
  const progressRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLAnchorElement>(null);
  const crossXRef = useRef<HTMLDivElement>(null);
  const crossYRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let scrollFrame = 0;
    let pointerFrame = 0;
    let pointerX = -500;
    let pointerY = -500;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const updateScrollUI = () => {
      scrollFrame = 0;
      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        documentHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / documentHeight))
          : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleY(${progress})`;
      }

      if (scrollHintRef.current) {
        const isVisible = window.scrollY < 140;
        scrollHintRef.current.style.opacity = isVisible ? "1" : "0";
        scrollHintRef.current.style.transform = isVisible
          ? "translate(-50%, 0)"
          : "translate(-50%, 12px)";
        scrollHintRef.current.style.pointerEvents = isVisible ? "auto" : "none";
      }

      const viewportMarker = window.innerHeight * 0.52;
      let current = SECTIONS[0].id;
      for (const section of SECTIONS) {
        const element = document.getElementById(section.id);
        if (
          element &&
          element.getBoundingClientRect().top <= viewportMarker
        ) {
          current = section.id;
        }
      }

      // The final section can be shorter than the viewport plus footer.
      // Force the last route active near the page end so it never remains on 05.
      if (progress >= 0.985) {
        current = SECTIONS[SECTIONS.length - 1].id;
      }

      setActiveSection((previous) => (previous === current ? previous : current));
    };

    const requestScrollUpdate = () => {
      if (!scrollFrame) {
        scrollFrame = requestAnimationFrame(updateScrollUI);
      }
    };

    const crosshair = () =>
      [crossXRef.current, crossYRef.current, readoutRef.current];

    const updatePointer = () => {
      pointerFrame = 0;
      const [crossX, crossY, readout] = crosshair();
      if (crossX) crossX.style.transform = `translate3d(0, ${pointerY}px, 0)`;
      if (crossY) crossY.style.transform = `translate3d(${pointerX}px, 0, 0)`;
      if (readout) {
        readout.style.transform = `translate3d(${pointerX + 14}px, ${pointerY + 12}px, 0)`;
        readout.textContent = `X ${String(Math.round(pointerX)).padStart(4, "0")}  Y ${String(Math.round(pointerY + window.scrollY)).padStart(5, "0")}`;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType === "touch") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      const [crossX, crossY, readout] = crosshair();
      if (crossX) crossX.style.opacity = "0.07";
      if (crossY) crossY.style.opacity = "0.07";
      if (readout) readout.style.opacity = "1";
      if (!pointerFrame) pointerFrame = requestAnimationFrame(updatePointer);
    };

    const hidePointerGlow = () => {
      for (const element of crosshair()) {
        if (element) element.style.opacity = "0";
      }
    };

    updateScrollUI();
    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", hidePointerGlow);

    return () => {
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(pointerFrame);
      window.removeEventListener("scroll", requestScrollUpdate);
      window.removeEventListener("resize", requestScrollUpdate);
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        hidePointerGlow,
      );
    };
  }, []);

  return (
    <>
      <div ref={crossXRef} aria-hidden className="crosshair-x hidden md:block" />
      <div ref={crossYRef} aria-hidden className="crosshair-y hidden md:block" />
      <div ref={readoutRef} aria-hidden className="crosshair-readout hidden md:block" />

      <nav
        aria-label="Section progress"
        className="site-chrome fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 mix-blend-difference lg:block xl:right-6"
      >
        <p className="mb-5 text-right font-mono text-[9px] tracking-[0.24em] text-mute uppercase">
          Index
        </p>

        <div className="relative">
          <div
            aria-hidden
            className="absolute top-2 right-[5px] bottom-2 w-px bg-paper/12"
          />
          <div
            ref={progressRef}
            aria-hidden
            className="absolute top-2 right-[5px] bottom-2 w-px origin-top scale-y-0 bg-paper"
          />

          <ol className="relative flex flex-col gap-5">
            {SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className="group flex items-center justify-end gap-3"
                  >
                    <span
                      className={`translate-x-2 font-mono text-[10px] tracking-[0.18em] uppercase opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 ${
                        isActive ? "bg-paper px-1.5 py-0.5 text-ink" : "text-paper"
                      }`}
                    >
                      {section.number} / {section.label}
                    </span>
                    <span
                      className={`relative flex h-[11px] w-[11px] shrink-0 border transition-all duration-300 ${
                        isActive
                          ? "rotate-45 border-paper bg-paper"
                          : "border-paper/30 bg-ink group-hover:border-paper"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </nav>

      <a
        ref={scrollHintRef}
        href="#about"
        className="fixed bottom-6 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-3 font-mono text-[9px] tracking-[0.32em] text-mute uppercase transition-all duration-500 hover:text-paper sm:flex"
      >
        <span aria-hidden className="[animation:blink_1.2s_steps(1)_infinite]">↓</span>
        <span>Scroll</span>
      </a>
    </>
  );
}
