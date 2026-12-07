const ENGLISH = {
  eyebrow: "Open to opportunities",
  title: "Let’s strengthen what matters.",
  body: "I’m open to cooperative education placements and collaboration opportunities in SOC Analyst, Blue Team, and penetration testing roles. If your team is looking for someone curious, disciplined, and ready to grow through real-world security work, I’d be glad to connect.",
  closing:
    "Security is never finished — it grows stronger with every alert investigated, every lesson learned, and every action taken.",
};

const THAI = {
  eyebrow: "เปิดรับโอกาสร่วมงาน",
  title: "มาร่วมกันทำให้สิ่งสำคัญปลอดภัยยิ่งขึ้น",
  body: "ผมเปิดรับโอกาสฝึกงานสหกิจศึกษาและการร่วมงานในสาย SOC Analyst, Blue Team และ Penetration Testing หากทีมของคุณกำลังมองหาคนที่พร้อมเรียนรู้ มีวินัย และต้องการเติบโตผ่านงานด้านความปลอดภัยจริง ผมยินดีอย่างยิ่งที่จะได้พูดคุยกันครับ",
  closing:
    "ความปลอดภัยไม่มีวันเสร็จสมบูรณ์ แต่มันแข็งแกร่งขึ้นจากทุก Alert ที่ตรวจสอบ ทุกบทเรียนที่ได้รับ และทุกการลงมือป้องกัน",
};

function ContactCopy({
  content,
  thai = false,
}: {
  content: typeof ENGLISH;
  thai?: boolean;
}) {
  return (
    <div className={thai ? "font-thai" : undefined}>
      <h2
        className={`max-w-5xl text-ink ${
          thai
            ? "text-4xl leading-[1.15] font-light sm:text-5xl lg:text-6xl"
            : "font-display text-[clamp(3.25rem,8.5vw,7.5rem)] leading-[0.92] tracking-[-0.025em]"
        }`}
      >
        {content.title}
      </h2>

      <p className="mt-10 max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">
        {content.body}
      </p>

      <p className="mt-10 max-w-2xl border-l-2 border-ink pl-5 text-sm leading-relaxed text-ink/60 italic sm:text-base">
        &ldquo;{content.closing}&rdquo;
      </p>
    </div>
  );
}

export default function ContactCTA() {
  return (
    <div className="text-ink">
      <div className="flex items-end justify-between gap-6 font-mono text-[10px] tracking-[0.2em] text-ink/60 uppercase sm:text-[11px]">
        <span>
          §05 <span className="mx-2 text-ink/30">—</span> Contact
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden className="h-1.5 w-1.5 bg-ink [animation:blink_1.2s_steps(1)_infinite]" />
          {ENGLISH.eyebrow}
        </span>
      </div>
      <div
        aria-hidden
        className="mt-3 h-2.5 [background:linear-gradient(var(--ink),var(--ink))_left_bottom/100%_1px_no-repeat,repeating-linear-gradient(90deg,var(--ink)_0_1px,transparent_1px_12px)_left_bottom/100%_4px_no-repeat] opacity-40"
      />

      <div className="group relative mt-14 grid cursor-default select-none">
        <div className="col-start-1 row-start-1 transition-opacity duration-500 ease-out group-hover:opacity-0">
          <ContactCopy content={ENGLISH} />
        </div>
        <div className="pointer-events-none col-start-1 row-start-1 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100">
          <ContactCopy content={THAI} thai />
        </div>
      </div>

      <div className="mt-14 flex flex-wrap gap-3 font-mono text-[11px] tracking-[0.16em] uppercase">
        <a
          href="mailto:macvrtyuj@gmail.com"
          className="border border-ink bg-ink px-6 py-4 text-paper transition-colors duration-300 hover:bg-transparent hover:text-ink"
        >
          Start a conversation ↗
        </a>
        <a
          href="https://www.linkedin.com/in/thanakorn-jamnongprakhon-5517a9393"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-ink/40 px-6 py-4 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
        >
          Connect on LinkedIn ↗
        </a>
      </div>
    </div>
  );
}
