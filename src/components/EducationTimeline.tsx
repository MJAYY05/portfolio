const SCHOOLS = [
  { name: "Bangkok University", period: "2023 – Now", detail: "B.Sc. Computer Science", gpa: "3.54" },
  { name: "Chainatpittayakom School", period: "2017 – 2022", detail: "Secondary School", gpa: null },
];

export default function EducationTimeline() {
  return (
    <div>
      <p className="mb-6 flex items-center gap-4 font-mono text-[11px] tracking-[0.2em] text-mute uppercase">
        <span className="h-2 w-2 bg-paper" aria-hidden />
        Education
      </p>

      <ol className="border-t border-paper/12">
        {SCHOOLS.map((school, i) => (
          <li
            key={school.name}
            className="grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 border-b border-paper/12 py-6"
          >
            <span className="font-mono text-[11px] text-mute">
              {String(SCHOOLS.length - i).padStart(2, "0")}
            </span>
            <div>
              <p className="font-display text-3xl leading-tight text-paper">
                {school.name}
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.18em] text-mute uppercase">
                {school.period} · {school.detail}
              </p>
            </div>
            {school.gpa ? (
              <div className="text-right">
                <p className="font-display text-4xl leading-none">{school.gpa}</p>
                <p className="mt-1 font-mono text-[9px] tracking-[0.18em] text-mute uppercase">
                  Cum. GPA
                </p>
              </div>
            ) : (
              <span />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
