import ActivityShowcase from "@/components/ActivityShowcase";
import CertificatesGrid from "@/components/CertificatesGrid";
import ContactCTA from "@/components/ContactCTA";
import HeroAboutDeck from "@/components/HeroAboutDeck";
import ProjectShowcase from "@/components/ProjectShowcase";
import SectionHeader from "@/components/SectionHeader";
import SkillsList from "@/components/SkillsList";
import TechnicalStack from "@/components/TechnicalStack";

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-28 mb-8 flex items-center gap-4 font-mono text-[11px] tracking-[0.2em] text-mute uppercase">
      <span className="h-2 w-2 bg-paper" aria-hidden />
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <main id="top" className="flex-1 text-paper">
      <HeroAboutDeck />

      <section
        id="skills"
        data-section="02"
        className="content-section scroll-mt-24 px-6 py-32 sm:px-10 lg:px-16"
      >
        <div data-reveal className="section-inner mx-auto max-w-6xl">
          <SectionHeader
            index="02"
            label="Capabilities"
            title="Skills &"
            italic="Certificates"
            meta="Field / Defensive · Offensive"
          />
          <SkillsList />

          <SubHeading>Technical Stack</SubHeading>
          <TechnicalStack />

          <SubHeading>Certificates — Verified Records</SubHeading>
          <CertificatesGrid />
        </div>
      </section>

      <section
        id="project"
        data-section="03"
        className="content-section scroll-mt-24 px-4 py-32 sm:px-8 lg:px-10 xl:px-12"
      >
        <div data-reveal className="section-inner mx-auto max-w-375">
          <SectionHeader
            index="03"
            label="Case Files"
            title="Selected"
            italic="Projects"
            meta="Use ← → to browse"
          />
          <ProjectShowcase />
        </div>
      </section>

      <section
        id="activity"
        data-section="04"
        className="content-section scroll-mt-24 px-6 py-32 sm:px-10 lg:px-16"
      >
        <div data-reveal className="section-inner mx-auto max-w-6xl">
          <SectionHeader
            index="04"
            label="Field Log"
            title="Activity"
            italic="& Events"
            meta="Chronological"
          />
          <ActivityShowcase />
        </div>
      </section>

      <section
        id="contact"
        data-section="05"
        className="content-section scroll-mt-24 bg-paper px-6 py-32 text-ink sm:px-10 lg:px-16"
      >
        <div data-reveal className="section-inner mx-auto max-w-6xl">
          <ContactCTA />
        </div>
      </section>
    </main>
  );
}
