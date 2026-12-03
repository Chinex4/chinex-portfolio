import { TECH_STACKS_TOOLS } from "@/pages/constant";

const items = TECH_STACKS_TOOLS.flatMap((group) => group.collections);
const half = Math.ceil(items.length / 2);
const rows = [items.slice(0, half), items.slice(half).concat(items.slice(0, 3))];

/** Two counter-scrolling rows of the tech stack. */
const Marquee = () => (
  <div className="marquee-mask relative flex flex-col gap-4 overflow-hidden py-6" aria-label="Tech stack">
    {rows.map((row, rowIdx) => (
      <div
        key={rowIdx}
        className={`flex w-max ${rowIdx === 0 ? "animate-marquee" : "animate-marquee-reverse"} hover:[animation-play-state:paused]`}
      >
        {[...row, ...row].map((item, idx) => (
          <span
            key={`${item.name}-${idx}`}
            aria-hidden={idx >= row.length}
            className="flex items-center gap-4 px-6 text-3xl font-medium tracking-tight text-bone/80 sm:text-5xl"
          >
            <span className={idx % 3 === 1 ? "font-serif italic text-ember" : ""}>{item.name}</span>
            <span className="ml-6 text-flare">✦</span>
          </span>
        ))}
      </div>
    ))}
  </div>
);

export default Marquee;
