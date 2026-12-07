import type { SVGProps } from "react";

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.6v1.7h.05c.5-.95 1.75-1.95 3.6-1.95 3.85 0 4.55 2.5 4.55 5.75V21h-4v-5.5c0-1.3-.02-3-1.85-3-1.85 0-2.15 1.4-2.15 2.9V21H9z" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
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
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MailIcon(props: SVGProps<SVGSVGElement>) {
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
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3 6.5 9 6.5 9-6.5" />
    </svg>
  );
}

export const SOCIALS = [
  {
    label: "LinkedIn",
    short: "LinkedIn",
    icon: LinkedInIcon,
    href: "https://www.linkedin.com/in/thanakorn-jamnongprakhon-5517a9393",
    target: "_blank",
  },
  {
    label: "@mj.wyvx",
    short: "Instagram",
    icon: InstagramIcon,
    href: "https://www.instagram.com/mj.wyvx/",
    target: "_blank",
  },
  {
    label: "macvrtyuj@gmail.com",
    short: "Email",
    icon: MailIcon,
    href: "mailto:macvrtyuj@gmail.com",
    target: undefined,
  },
];

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.16em] uppercase">
      {SOCIALS.map(({ label, short, icon: Icon, href, target }) => (
        <li key={label}>
          <a
            href={href}
            target={target}
            rel={target ? "noopener noreferrer" : undefined}
            title={label}
            className="group flex items-center gap-2 text-paper/70 transition-colors duration-300 hover:text-paper"
          >
            <Icon className="h-3.5 w-3.5" />
            <span className="border-b border-transparent group-hover:border-paper">
              {short}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
