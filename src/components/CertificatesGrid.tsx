import Image from "next/image";
import ImageLightbox from "@/components/ImageLightbox";

function ZoomIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="11" y1="8" x2="11" y2="14" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  );
}

type Certificate = {
  image: string;
  width: number;
  height: number;
  title: string;
  issuer: string;
  date: string;
  meta?: string;
  accent?: "red" | "green" | "light";
  wide?: boolean;
  verifyUrl?: string;
  hidden?: boolean;
};

const CERTS: Certificate[] = [
  {
    image: "/certs/secplus.webp",
    width: 1600,
    height: 1236,
    title: "CompTIA Security+ ce (SY0-701)",
    issuer: "CompTIA",
    date: "Oct 25, 2026",
    meta: "Valid until Oct 25, 2029",
    accent: "light",
    verifyUrl:
      "https://www.credly.com/earner/earned/badge/941ca573-0902-48f2-ab1b-5c9dba3fdd6f",
  },
  {
    image: "/certs/crta.webp",
    width: 1600,
    height: 1140,
    title: "Certified Red Team Analyst (CRTA)",
    issuer: "CyberWarfare Labs",
    date: "Jul 26, 2026",
    meta: undefined as string | undefined,
    accent: "red",
    verifyUrl:
      "https://labs.cyberwarfare.live/credential/achievement/6a65c9bf8aed14e94c8f5af0",
  },
  {
    image: "/certs/cert1.webp",
    width: 1117,
    height: 793,
    title: "Penetration Test Specialist",
    issuer: "National Cyber Security Agency (NCSA)",
    date: "May 8, 2026",
    meta: "28-hour e-Learning course",
  },
  {
    image: "/certs/cert2.webp",
    width: 1050,
    height: 812,
    title: "Machine Learning for Natural Language Processing",
    issuer: "AWS Academy Graduate",
    date: "May 12, 2026",
    meta: "20 hours",
  },
  {
    image: "/certs/cert3.webp",
    width: 1036,
    height: 804,
    title: "Generative AI Foundations",
    issuer: "AWS Academy Graduate",
    date: "May 12, 2026",
    meta: "12 hours",
    hidden: true,
  },
  {
    image: "/certs/cert4.webp",
    width: 998,
    height: 725,
    title: "OCI 2025 Certified Generative AI Professional",
    issuer: "Oracle University",
    date: "Oct 22, 2025",
    meta: "Valid until Oct 22, 2027",
  },
  {
    image: "/certs/cert5.webp",
    width: 1226,
    height: 830,
    title: "Ethical Hacker",
    issuer: "NCSA × Cisco Networking Academy",
    date: "Jun 17, 2026",
    meta: undefined as string | undefined,
  },
];

const COMPETITION_CERTS: Certificate[] = [
  {
    image: "/certs/itctf_cer.jpg",
    width: 1600,
    height: 900,
    title: "IT RERU Cyber Hackathon 2026 #2",
    issuer: "Roi Et Rajabhat University",
    date: "Jul 31, 2026",
    meta: "Senior Level · Capture The Flag",
    wide: true,
  },
  {
    image: "/certs/htb.png",
    width: 1120,
    height: 790,
    title: "Cyber Apocalypse CTF 2026: The Salt Crown",
    issuer: "Hack The Box",
    date: "Jul 24–29, 2026",
    meta: "Team Rank 183 · 57,700 pts",
    accent: "green",
  },
  {
    image: "/certs/meettheyouth.webp",
    width: 1121,
    height: 792,
    title: "Meet The Youth Cyber Guardians & White Hat Thailand 2026",
    issuer: "Cyber Command, Royal Thai Armed Forces Headquarters",
    date: "Aug 23, 2026",
  },
  {
    image: "/certs/crcert.webp",
    width: 1121,
    height: 790,
    title: "Cyber Hero Chiang Rai CTF",
    issuer: "National Cyber Security Agency (NCSA) × THNCA",
    date: "Sep 12, 2026",
    meta: "Higher Education Level · Certificate of Participation",
  },
  {
    image: "/certs/ncsaxcisco.webp",
    width: 1600,
    height: 1131,
    title: "NCSA x CISCO CTF 2026",
    issuer: "National Cyber Security Agency (NCSA) × Cisco × THNCA",
    date: "Jun 27, 2026",
    meta: "Certificate of Participation",
  },
];

function CertCard({ cert, index }: { cert: Certificate; index: number }) {
  const featured = cert.accent === "light";

  return (
    <div
      className={`relative h-full ${featured ? "bg-paper text-ink" : "bg-ink text-paper"}`}
    >
      <ImageLightbox
        src={cert.image}
        alt={cert.title}
        width={cert.width}
        height={cert.height}
        triggerClassName="group flex h-full w-full flex-col text-left"
      >
        <div
          className={`relative m-3 overflow-hidden ${cert.wide ? "aspect-16/9" : "aspect-3/2"}`}
        >
          <Image
            src={cert.image}
            alt={cert.title}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <span className="absolute top-0 right-0 flex h-8 w-8 items-center justify-center bg-ink text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <ZoomIcon className="h-4 w-4" />
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-3 px-5 pt-2 pb-5">
          <div className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.18em] uppercase">
            <span className={featured ? "text-ink/55" : "text-mute"}>
              No. {String(index + 1).padStart(2, "0")}
            </span>
            {featured && (
              <span className="-rotate-3 border border-ink px-1.5 py-0.5 text-ink">
                Newly certified
              </span>
            )}
          </div>
          <h4 className="font-display text-2xl leading-tight">{cert.title}</h4>
          <p
            className={`font-mono text-[10px] tracking-[0.16em] uppercase ${featured ? "text-ink/60" : "text-mute"}`}
          >
            {cert.issuer}
          </p>
          <div
            className={`mt-auto flex items-center justify-between gap-3 border-t pt-3 font-mono text-[11px] ${
              featured ? "border-ink/15 text-ink/60" : "border-paper/12 text-mute"
            }`}
          >
            <span>{cert.date}</span>
            {cert.meta && <span className="text-right">{cert.meta}</span>}
          </div>
        </div>
      </ImageLightbox>

      {cert.verifyUrl && (
        <a
          href={cert.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`absolute top-3 left-3 z-10 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors duration-300 ${
            featured
              ? "bg-ink text-paper hover:bg-paper hover:text-ink hover:outline hover:outline-ink"
              : "bg-paper text-ink hover:bg-ink hover:text-paper hover:outline hover:outline-paper"
          }`}
        >
          Verify ↗
        </a>
      )}
    </div>
  );
}

function CertGrid({
  certs,
  offset = 0,
}: {
  certs: Certificate[];
  offset?: number;
}) {
  return (
    <div className="grid gap-px border border-paper/12 bg-paper/12 sm:grid-cols-2 lg:grid-cols-3">
      {certs.map((cert, i) => (
        <CertCard key={cert.image} cert={cert} index={offset + i} />
      ))}
    </div>
  );
}

export default function CertificatesGrid() {
  const certs = CERTS.filter((cert) => !cert.hidden);

  return (
    <div>
      <CertGrid certs={certs} />

      <div className="mt-24">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="font-display text-4xl leading-none sm:text-5xl">
            Competition <em className="text-mute">& Activity</em>
          </h3>
          <p className="font-mono text-[10px] tracking-[0.2em] text-mute uppercase">
            {String(COMPETITION_CERTS.length).padStart(2, "0")} Certificates
          </p>
        </div>

        <CertGrid certs={COMPETITION_CERTS} offset={certs.length} />
      </div>
    </div>
  );
}
