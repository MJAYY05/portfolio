"use client";

import { useEffect, useState, type MouseEvent } from "react";

type NavLink = {
  href: string;
  short: string;
  full: string;
  heroView?: "about";
};

const NAV_LINKS: NavLink[] = [
  { href: "#about", short: "About", full: "About Me", heroView: "about" },
  { href: "#skills", short: "Skills", full: "Skills & Certificates" },
  { href: "#project", short: "Project", full: "Project" },
  { href: "#activity", short: "Activity", full: "Activity" },
];

const bangkokTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Bangkok",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function BangkokClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(bangkokTime.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums" suppressHydrationWarning>
      BKK {time ?? "--:--:--"}
    </span>
  );
}

export default function Navbar() {
  const openHeroView = (
    event: MouseEvent<HTMLAnchorElement>,
    view: "profile" | "about",
  ) => {
    event.preventDefault();
    window.dispatchEvent(
      new CustomEvent("portfolio:hero-view", { detail: view }),
    );
    document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="site-navbar fixed inset-x-0 top-0 z-50 border-b border-paper/12 bg-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex h-12 max-w-[1500px] items-stretch justify-between px-3 font-mono text-[10px] tracking-[0.16em] uppercase sm:px-6 sm:text-[11px]">
        <a
          href="#top"
          onClick={(event) => openHeroView(event, "profile")}
          className="flex items-center gap-3 pr-4 text-paper hover:text-mute"
        >
          <span className="flex h-6 w-6 items-center justify-center bg-paper text-[10px] font-semibold tracking-normal text-ink">
            TJ
          </span>
          <span className="hidden md:inline">Thanakorn J.</span>
        </a>

        <ul className="flex items-stretch">
          {NAV_LINKS.map((link, i) => (
            <li key={link.href} className="flex">
              <a
                href={link.href}
                onClick={
                  link.heroView
                    ? (event) => openHeroView(event, "about")
                    : undefined
                }
                className="flex items-center gap-1.5 border-l border-paper/12 px-2.5 text-paper/60 hover:bg-paper hover:text-ink sm:px-4"
              >
                <span className="hidden text-paper/30 sm:inline">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="sm:hidden">{link.short}</span>
                <span className="hidden sm:inline">{link.full}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 border-l border-paper/12 pl-4 text-mute lg:flex">
          <span
            aria-hidden
            className="h-1.5 w-1.5 bg-paper [animation:blink_1.2s_steps(1)_infinite]"
          />
          <BangkokClock />
        </div>
      </nav>
    </header>
  );
}
