export default function BibleVerse() {
  return (
    <div className="group grid cursor-default select-none">
      <p className="col-start-1 row-start-1 font-display text-xl leading-snug text-paper/85 italic transition-opacity duration-500 ease-out group-hover:opacity-0">
        &ldquo;No man, having put his hand to the plough, and looking
        back&rdquo;
        <span className="mt-2 block font-mono text-[10px] tracking-[0.18em] text-mute not-italic uppercase">
          Luke 9:62 · hover for Thai
        </span>
      </p>
      <p className="pointer-events-none col-start-1 row-start-1 font-thai text-base leading-relaxed text-paper/85 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100">
        ลูกา 9:62 — คนที่จับคันไถแล้วยังเหลียวหลัง ไม่เหมาะกับงาน
      </p>
    </div>
  );
}
