export default function SectionHeader({
  index,
  label,
  title,
  italic,
  meta,
}: {
  index: string;
  label: string;
  title: string;
  italic?: string;
  meta?: string;
}) {
  return (
    <header className="mb-16 sm:mb-20">
      <div className="flex items-end justify-between gap-6 font-mono text-[10px] tracking-[0.2em] text-mute uppercase sm:text-[11px]">
        <span>
          §{index} <span className="mx-2 text-paper/30">—</span> {label}
        </span>
        {meta && <span className="text-right">{meta}</span>}
      </div>
      <div aria-hidden className="ruler mt-3" />
      <h2 className="mt-10 font-display text-[clamp(3.25rem,9vw,8rem)] leading-[0.88] tracking-[-0.025em] text-paper">
        <span className="section-title">
          {title}
          {italic && (
            <>
              {" "}
              <em className="text-mute">{italic}</em>
            </>
          )}
        </span>
      </h2>
    </header>
  );
}
