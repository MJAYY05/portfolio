import { SOCIALS } from "@/components/SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-paper/12 bg-ink px-6 py-8 font-mono text-[10px] tracking-[0.18em] text-mute uppercase sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-375 flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Thanakorn Jamnongprakhon — All rights reserved</p>
        <ul className="flex items-center gap-5">
          {SOCIALS.map(({ label, short, href, target }) => (
            <li key={label}>
              <a
                href={href}
                target={target}
                rel={target ? "noopener noreferrer" : undefined}
                title={label}
                className="text-paper/70 transition-colors duration-300 hover:text-paper"
              >
                {short} ↗
              </a>
            </li>
          ))}
        </ul>
        <p>Thank you for visiting · EOF</p>
      </div>
    </footer>
  );
}
