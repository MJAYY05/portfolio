export default function NameHover() {
  return (
    <div className="group relative inline-grid cursor-default select-none">
      <h1 className="col-start-1 row-start-1 font-display text-[clamp(2.75rem,10vw,10rem)] leading-[0.86] tracking-[-0.03em] text-paper transition-opacity duration-500 ease-out group-hover:opacity-0">
        Thanakorn
        <br />
        <em className="text-paper/80">Jamnongprakhon</em>
      </h1>
      <p
        aria-hidden
        className="pointer-events-none col-start-1 row-start-1 font-thai text-[clamp(2.5rem,8.5vw,8.5rem)] leading-[1.02] font-light tracking-[-0.02em] text-paper opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
      >
        ธนกร
        <br />
        จำนงประโคน
      </p>
    </div>
  );
}
