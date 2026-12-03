import Starfield from "@/components/starfield";
import useAnchorScroll from "@/hooks/useAnchorScroll";
import { Mobile_APP, PROJECTS } from "@/pages/constant";

const ORBITS = [
  { label: "Web", size: "118%", duration: "38s", delay: "0s" },
  { label: "Mobile", size: "146%", duration: "56s", delay: "-20s" },
  { label: "Backend", size: "176%", duration: "80s", delay: "-48s" },
];

const Eclipse = () => (
  <div className="relative aspect-square w-full" aria-hidden="true">
    {/* orbits with satellites */}
    {ORBITS.map((orbit) => (
      <div
        key={orbit.label}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: orbit.size, height: orbit.size }}
      >
        <div className="absolute inset-0 rounded-full border border-dashed border-bone/[.09]" />
        <div
          className="absolute inset-0 animate-spin"
          style={{ animationDuration: orbit.duration, animationDelay: orbit.delay }}
        >
          <div className="absolute left-1/2 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-bone shadow-[0_0_14px_rgba(236,232,223,.9)]" />
          </div>
        </div>
      </div>
    ))}
    <div className="eclipse absolute inset-0">
      <div className="eclipse__flare animate-corona" />
      <div className="eclipse__corona animate-corona" />
      <div className="eclipse__rim animate-spin-slow" />
      <div className="eclipse__body" />
    </div>
  </div>
);

const HeroSection = () => {
  const scrollTo = useAnchorScroll();

  return (
    <section id="hero" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <Starfield className="absolute inset-0 h-full w-full" />
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-void to-transparent" />

      {/* Planet */}
      <div className="pointer-events-none absolute right-[-30vw] top-[18%] w-[88vw] animate-fade-in [animation-delay:300ms] sm:right-[-14vw] sm:w-[62vw] lg:right-[4vw] lg:top-1/2 lg:w-[34vw] lg:-translate-y-[46%]">
        <Eclipse />
      </div>

      <div className="container relative z-10 flex flex-1 flex-col justify-end pb-10 pt-32 md:justify-center md:pb-16">
        <p className="hud mb-8 flex animate-fade-in items-center gap-3 text-bone/55">
          <span className="text-flare">//</span> Full-stack mobile & web engineer
          <span className="hidden h-px w-16 bg-bone/20 sm:block" />
          <span className="hidden sm:inline">Nigeria · Remote</span>
        </p>

        <h1 className="text-[17vw] font-semibold leading-[0.84] tracking-[-0.055em] text-bone sm:text-[13vw] lg:text-[10.5vw] xl:text-[150px]">
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="block animate-title">Chinaza</span>
          </span>
          <span className="block overflow-hidden pb-[0.1em] pl-[0.6em]">
            <span className="block animate-title font-serif font-normal italic tracking-[-0.02em] text-ember [animation-delay:120ms]">
              Okuefuna<span className="text-flare">.</span>
            </span>
          </span>
        </h1>

        <div className="mt-10 grid animate-fade-in gap-10 [animation-delay:400ms] md:grid-cols-[minmax(0,460px)_auto] md:items-end md:gap-16">
          <p className="max-w-md text-base leading-relaxed text-bone/65 sm:text-lg">
            I build products that feel{" "}
            <em className="font-serif text-xl italic text-bone sm:text-2xl">weightless</em> to use,
            from web platforms to mobile apps and the systems underneath, in React, React Native,
            Node.js and Laravel.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#work"
              onClick={(event) => scrollTo(event)}
              data-cursor="Go"
              className="group flex h-14 items-center gap-4 rounded-full bg-bone pl-7 pr-2 font-medium text-void transition-colors duration-300 hover:bg-flare"
            >
              Explore the work
              <span className="grid h-10 w-10 place-items-center rounded-full bg-void text-bone transition-transform duration-500 group-hover:rotate-45">
                ↓
              </span>
            </a>
            <a
              href="#contact"
              onClick={(event) => scrollTo(event)}
              className="flex h-14 items-center rounded-full border border-bone/20 px-7 font-medium text-bone transition-colors duration-300 hover:border-bone/60"
            >
              Open a channel
            </a>
          </div>
        </div>

        <div className="mt-16 grid animate-fade-in grid-cols-3 gap-4 border-t border-bone/10 pt-6 [animation-delay:600ms] md:mt-20">
          {[
            ["20+", "Products shipped"],
            [String(PROJECTS.length).padStart(2, "0"), "Live web platforms"],
            [String(Mobile_APP.length).padStart(2, "0"), "Mobile apps shipped"],
          ].map(([value, label]) => (
            <div key={label}>
              <div className="text-2xl font-semibold tracking-tight text-bone sm:text-4xl">{value}</div>
              <div className="hud mt-2 !text-[10px] text-bone/45 sm:!text-[11px]">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
