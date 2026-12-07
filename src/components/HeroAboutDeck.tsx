"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type SVGProps } from "react";
import AboutText from "@/components/AboutText";
import BibleVerse from "@/components/BibleVerse";
import EducationTimeline from "@/components/EducationTimeline";
import NameHover from "@/components/NameHover";
import ProfileCarousel from "@/components/ProfileCarousel";
import SocialLinks from "@/components/SocialLinks";

type HeroView = "profile" | "about";

function ArrowIcon({
  direction,
  ...props
}: SVGProps<SVGSVGElement> & { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      {...props}
    >
      {direction === "right" ? (
        <path d="M4 12h15m-6-6 6 6-6 6" />
      ) : (
        <path d="M20 12H5m6-6-6 6 6 6" />
      )}
    </svg>
  );
}

const CERT_PREVIEWS = [
  "/certs/secplus.webp",
  "/certs/crta.webp",
  "/certs/htb.png",
  "/certs/cert1.webp",
  "/certs/cert4.webp",
  "/certs/meettheyouth.webp",
  "/certs/ncsaxcisco.webp",
];

const CERT_PREVIEW_INTERVAL_MS = 3000;

function CertPreviewCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % CERT_PREVIEWS.length);
    }, CERT_PREVIEW_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {CERT_PREVIEWS.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt="Certificate preview"
          fill
          priority
          loading="eager"
          sizes="(min-width: 1024px) 16rem, 45vw"
          className={`object-cover transition-opacity duration-700 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </>
  );
}

function SpecCell({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex min-h-36 flex-col justify-between gap-5 border-paper/12 p-5 ${className}`}
    >
      <p className="font-mono text-[10px] tracking-[0.2em] text-mute uppercase">
        {label}
      </p>
      {children}
    </div>
  );
}

const META = [
  "File № TJ-0803",
  "Clearance: Public",
  "Bangkok, TH",
];

export default function HeroAboutDeck() {
  const [view, setView] = useState<HeroView>("profile");
  const touchStartX = useRef<number | null>(null);

  const changeView = (nextView: HeroView) => {
    setView(nextView);
    window.history.replaceState(
      null,
      "",
      nextView === "about" ? "#about" : "#top",
    );
  };

  useEffect(() => {
    if (window.location.hash === "#about") setView("about");

    const handleViewRequest = (event: Event) => {
      const requestedView = (event as CustomEvent<HeroView>).detail;
      if (requestedView === "profile" || requestedView === "about") {
        changeView(requestedView);
      }
    };

    window.addEventListener("portfolio:hero-view", handleViewRequest);
    return () =>
      window.removeEventListener("portfolio:hero-view", handleViewRequest);
  }, []);

  return (
    <section
      id="hero"
      data-section="01"
      aria-label="Profile and about me"
      onTouchStart={(event) => {
        touchStartX.current = event.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
        const distance = touchStartX.current - endX;
        touchStartX.current = null;
        if (Math.abs(distance) < 60) return;
        changeView(distance > 0 ? "about" : "profile");
      }}
      className="hero-section relative min-h-screen scroll-mt-24 overflow-hidden px-6 pt-24 pb-16 text-paper sm:px-10 lg:px-16"
    >
      <span id="about" className="absolute top-0" />

      <div className="hero-deck-viewport mx-auto w-full max-w-375 overflow-hidden">
        <div
          className={`hero-deck-track ${view === "about" ? "is-about" : ""}`}
        >
          {/* ── Profile ── */}
          <div
            aria-hidden={view !== "profile"}
            className={`hero-deck-panel flex min-h-[calc(100vh-10rem)] flex-col justify-center py-8 ${
              view === "profile" ? "is-active" : "is-inactive"
            }`}
          >
            <div
              data-enter="1"
              className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 font-mono text-[10px] tracking-[0.2em] text-mute uppercase sm:text-[11px]"
            >
              <div className="flex flex-wrap gap-x-6 gap-y-1">
                {META.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <span className="flex items-center gap-2 text-paper">
                <span aria-hidden className="h-1.5 w-1.5 bg-paper" />
                Status: Open to Co-op
              </span>
            </div>
            <div aria-hidden data-enter="1" className="ruler mt-3" />

            <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
              <div data-enter="2">
                <NameHover />
                <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/75 sm:text-xl">
                  Cybersecurity student working toward{" "}
                  <mark className="bg-paper px-1.5 text-ink">
                    SOC / Blue Team
                  </mark>{" "}
                  roles. Fourth-year Computer Science at Bangkok University.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <button
                    type="button"
                    onClick={() => changeView("about")}
                    aria-label="Open About Me and Education"
                    className="group flex items-center gap-3 border border-paper bg-paper px-5 py-3 font-mono text-[11px] tracking-[0.18em] text-ink uppercase transition-colors duration-300 hover:bg-transparent hover:text-paper"
                  >
                    Read full story
                    <ArrowIcon
                      direction="right"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                  <SocialLinks />
                </div>
              </div>

              <figure data-enter="3" className="w-full max-w-72 justify-self-start lg:w-72 lg:justify-self-end">
                <div className="reg relative aspect-4/5 w-full border border-paper/25">
                  <div className="absolute inset-0 overflow-hidden">
                    <ProfileCarousel />
                  </div>
                </div>
                <figcaption className="mt-3 flex justify-between font-mono text-[10px] tracking-[0.18em] text-mute uppercase">
                  <span>Fig. 01 — Subject</span>
                  <span>B. 2005</span>
                </figcaption>
              </figure>
            </div>

            <div
              data-enter="4"
              className="mt-14 grid grid-cols-2 border-y border-paper/12 lg:grid-cols-[0.8fr_0.8fr_1.3fr_1fr_1.6fr]"
            >
              <SpecCell label="Certificates" className="border-r">
                <p className="font-display text-6xl leading-none">10+</p>
              </SpecCell>
              <SpecCell label="Projects built" className="lg:border-r">
                <p className="font-display text-6xl leading-none">04</p>
              </SpecCell>

              <a
                href="#skills"
                className="group col-span-2 flex min-h-36 flex-col justify-between gap-5 border-t border-paper/12 p-5 transition-colors duration-300 hover:bg-paper hover:text-ink lg:col-span-1 lg:border-t-0 lg:border-r"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-mute uppercase group-hover:text-ink/60">
                    Featured credential
                  </p>
                  <span className="-rotate-6 border border-current px-1.5 py-0.5 font-mono text-[9px] tracking-[0.2em] uppercase">
                    Certified
                  </span>
                </div>
                <div>
                  <p className="flex items-end gap-2.5 font-display text-3xl leading-none">
                    {/* Wordmark is used as a mask so it takes the text colour (paper → ink on hover). */}
                    <span
                      role="img"
                      aria-label="CompTIA"
                      className="mb-[0.2em] inline-block aspect-554/123 h-[0.72em] shrink-0 bg-current"
                      style={{
                        maskImage: "url(/certs/comptia-logo.png)",
                        WebkitMaskImage: "url(/certs/comptia-logo.png)",
                        maskSize: "contain",
                        WebkitMaskSize: "contain",
                        maskRepeat: "no-repeat",
                        WebkitMaskRepeat: "no-repeat",
                      }}
                    />
                    <em>Security+</em>
                  </p>
                  <p className="mt-2 font-mono text-[10px] tracking-[0.18em] text-mute uppercase group-hover:text-ink/60">
                    SY0-701 · Oct 2026
                  </p>
                </div>
              </a>

              <a
                href="#skills"
                className="group relative col-span-1 min-h-36 overflow-hidden border-t border-r border-paper/12 lg:border-t-0"
              >
                <CertPreviewCarousel />
                <span className="absolute inset-x-0 bottom-0 bg-ink px-3 py-2 font-mono text-[10px] tracking-[0.18em] text-paper uppercase">
                  Archive ↗
                </span>
              </a>

              <div className="col-span-1 flex flex-col justify-center border-t border-paper/12 p-5 lg:border-t-0">
                <BibleVerse />
              </div>
            </div>
          </div>

          {/* ── About ── */}
          <div
            aria-hidden={view !== "about"}
            className={`hero-deck-panel flex min-h-[calc(100vh-10rem)] flex-col justify-center py-10 ${
              view === "about" ? "is-active" : "is-inactive"
            }`}
          >
            <div className="flex items-end justify-between gap-6 font-mono text-[10px] tracking-[0.2em] text-mute uppercase sm:text-[11px]">
              <span>
                §01 <span className="mx-2 text-paper/30">—</span> Story
              </span>
              <span className="hidden sm:inline">Hover text to read in Thai</span>
            </div>
            <div aria-hidden className="ruler mt-3" />

            <div className="mt-10 mb-14 flex flex-wrap items-end justify-between gap-8">
              <h2 className="font-display text-[clamp(3rem,7vw,6.5rem)] leading-[0.9] tracking-[-0.025em]">
                About me <em className="text-mute">& Education</em>
              </h2>
              <button
                type="button"
                onClick={() => changeView("profile")}
                className="group flex items-center gap-3 border border-paper/30 px-5 py-3 font-mono text-[11px] tracking-[0.18em] text-paper uppercase transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink"
              >
                <ArrowIcon
                  direction="left"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                />
                Profile
              </button>
            </div>

            <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
              <AboutText />
              <EducationTimeline />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
