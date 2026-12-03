import { useEffect, useRef, useState } from "react";
import classNames from "classnames";
import SectionLabel from "@/components/section-label";
import { Mobile_APP, PROJECTS } from "@/pages/constant";

type Project = (typeof PROJECTS)[number];
type MobileApp = (typeof Mobile_APP)[number] & { android?: string };

const FEATURED_COUNT = 3;
const pad = (n: number) => String(n).padStart(2, "0");
const hasCode = (code?: string) => Boolean(code && code !== "#");
const hostOf = (url?: string) => {
  try {
    return url ? new URL(url).host.replace(/^www\./, "") : "";
  } catch {
    return "";
  }
};

/* ---------------- Featured: sticky stacked cards ---------------- */

const FeaturedCard = ({ project, idx }: { project: Project; idx: number }) => (
  <article
    className="stack-card mb-10 md:mb-16 lg:sticky"
    style={{ top: `calc(96px + ${idx * 28}px)` }}
  >
    <div className="grid overflow-hidden rounded-[28px] border border-bone/10 bg-ink shadow-[0_-30px_80px_-20px_rgba(0,0,0,.9)] lg:grid-cols-[.85fr_1.15fr]">
      <div className="relative flex flex-col justify-between gap-10 p-6 sm:p-10">
        <div className="hud flex items-center justify-between text-bone/40">
          <span>
            Mission <span className="text-flare">M-{pad(idx + 1)}</span>
          </span>
          <span>{project.date}</span>
        </div>
        <div>
          <h3 className="text-4xl font-medium leading-[0.95] tracking-[-0.04em] text-bone sm:text-5xl">
            {project.name}
          </h3>
          <p className="mt-6 max-w-md leading-relaxed text-bone/60">{project.desc}</p>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap gap-2">
            {project.stacks.slice(0, 6).map((stack) => (
              <span key={stack} className="hud rounded-full border border-bone/10 px-3 py-1.5 !text-[10px] text-bone/60">
                {stack}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="group flex h-12 items-center gap-3 rounded-full bg-bone pl-6 pr-1.5 text-sm font-medium text-void transition-colors hover:bg-flare"
              >
                Visit {hostOf(project.live)}
                <span className="grid h-9 w-9 place-items-center rounded-full bg-void text-bone transition-transform duration-500 group-hover:rotate-45">
                  ↗
                </span>
              </a>
            ) : null}
            {hasCode(project.code) ? (
              <a
                href={project.code}
                target="_blank"
                rel="noreferrer"
                className="hud flex h-12 items-center rounded-full border border-bone/15 px-5 text-bone/80 transition-colors hover:border-bone/50"
              >
                Source ↗
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <a
        href={project.live || "#"}
        target="_blank"
        rel="noreferrer"
        data-cursor="Visit"
        className="group relative block bg-void/60 p-3 sm:p-6 lg:p-8"
      >
        <div className="overflow-hidden rounded-xl border border-bone/10 bg-void shadow-2xl">
          <div className="flex items-center gap-2 border-b border-bone/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-bone/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-bone/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-bone/15" />
            <span className="hud ml-3 truncate !text-[10px] !tracking-[0.1em] text-bone/40">{hostOf(project.live)}</span>
          </div>
          <div className="aspect-[16/10] overflow-hidden">
            <img
              src={project.image}
              alt={`${project.name} homepage`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.04]"
            />
          </div>
        </div>
      </a>
    </div>
  </article>
);

/* ---------------- Archive: list with cursor-following preview ---------------- */

const Archive = ({ projects, offset }: { projects: Project[]; offset: number }) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
    };
    const loop = () => {
      pos.x += (target.x - pos.x) * 0.12;
      pos.y += (target.y - pos.y) * 0.12;
      const tilt = Math.max(-8, Math.min(8, (target.x - pos.x) * 0.06));
      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${pos.x + 32}px, ${pos.y - 120}px, 0) rotate(${tilt}deg)`;
      }
      frame = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="relative" onPointerLeave={() => setHovered(null)}>
      {/* floating preview (desktop) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={classNames(
          "pointer-events-none fixed left-0 top-0 z-30 hidden w-[360px] overflow-hidden rounded-xl border border-bone/15 shadow-2xl transition-opacity duration-300 lg:block",
          hovered === null ? "opacity-0" : "opacity-100"
        )}
      >
        <div className="relative aspect-[16/10]">
          {projects.map((project, idx) => (
            <img
              key={project.name}
              src={project.image}
              alt=""
              loading="lazy"
              className={classNames(
                "absolute inset-0 h-full w-full object-cover object-top transition-all duration-500",
                hovered === idx ? "scale-100 opacity-100" : "scale-110 opacity-0"
              )}
            />
          ))}
        </div>
      </div>

      <ul className="border-t border-bone/10">
        {projects.map((project, idx) => (
          <li key={project.name} onPointerEnter={() => setHovered(idx)}>
            <a
              href={project.live || project.code || "#"}
              target="_blank"
              rel="noreferrer"
              data-cursor="Visit"
              className={classNames(
                "group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-4 border-b border-bone/10 py-6 transition-colors duration-300 md:grid-cols-[60px_1.4fr_1fr_70px_40px] md:py-8",
                hovered !== null && hovered !== idx ? "text-bone/30" : "text-bone"
              )}
            >
              <span className="hud text-bone/40">{pad(offset + idx + 1)}</span>
              <span className="text-2xl font-medium tracking-[-0.03em] transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] group-hover:translate-x-3 sm:text-3xl md:text-4xl">
                {project.name}
              </span>
              <span className="hud hidden truncate text-bone/40 md:block">{project.stacks.slice(0, 3).join(" · ")}</span>
              <span className="hud text-right text-bone/40">{project.date}</span>
              <span className="hidden text-right text-xl text-flare opacity-0 transition-all duration-300 group-hover:opacity-100 md:block">
                ↗
              </span>
              {/* inline thumbnail on touch screens */}
              <img
                src={project.image}
                alt=""
                loading="lazy"
                className="col-span-3 aspect-[16/9] w-full rounded-lg border border-bone/10 object-cover object-top lg:hidden"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

/* ---------------- Mobile apps ---------------- */

const MobileCard = ({ app, idx }: { app: MobileApp; idx: number }) => (
  <article className="group flex flex-col overflow-hidden rounded-[24px] border border-bone/10 bg-ink transition-colors duration-500 hover:border-bone/25">
    <a href={app.live} target="_blank" rel="noreferrer" data-cursor="Open" className="block overflow-hidden bg-void">
      <img
        src={app.image}
        alt={`${app.name} preview`}
        loading="lazy"
        className="aspect-[2/1] w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-105"
      />
    </a>
    <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
      <div className="hud flex justify-between text-bone/40">
        <span>
          App <span className="text-flare">A-{pad(idx + 1)}</span>
        </span>
        <span>{app.date}</span>
      </div>
      <h3 className="text-2xl font-medium tracking-[-0.03em] text-bone sm:text-3xl">{app.name}</h3>
      <p className="leading-relaxed text-bone/55">{app.desc}</p>
      <div className="mt-auto flex flex-wrap gap-2 pt-2">
        {app.live ? (
          <a href={app.live} target="_blank" rel="noreferrer" className="hud rounded-full bg-bone px-4 py-2.5 text-void transition-colors hover:bg-flare">
            {app.live.includes("apps.apple") ? "App Store ↗" : app.live.includes("play.google") ? "Google Play ↗" : "Preview ↗"}
          </a>
        ) : null}
        {app.android && app.android !== app.live ? (
          <a href={app.android} target="_blank" rel="noreferrer" className="hud rounded-full border border-bone/15 px-4 py-2.5 text-bone/80 transition-colors hover:border-bone/50">
            Google Play ↗
          </a>
        ) : null}
        {hasCode(app.code) ? (
          <a href={app.code} target="_blank" rel="noreferrer" className="hud rounded-full border border-bone/15 px-4 py-2.5 text-bone/80 transition-colors hover:border-bone/50">
            Source ↗
          </a>
        ) : null}
      </div>
    </div>
  </article>
);

/* ---------------- Section ---------------- */

const ProjectsSection = () => {
  const featured = PROJECTS.slice(0, FEATURED_COUNT);
  const archive = PROJECTS.slice(FEATURED_COUNT);

  return (
    <section id="work" className="relative pt-32 md:pt-48">
      <div className="container">
        <SectionLabel index="02" title="Mission log" caption={`${PROJECTS.length + Mobile_APP.length} launches`} />

        <div className="mt-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="text-6xl font-medium leading-[0.9] tracking-[-0.05em] text-bone sm:text-8xl">
            Selected
            <br />
            <span className="font-serif font-normal italic text-ember">launches</span>
          </h2>
          <p className="max-w-sm leading-relaxed text-bone/55">
            Products I have built and shipped, from first commit to live traffic. The latest three up
            close, the rest in the archive below.
          </p>
        </div>

        <div className="mt-20">
          {featured.map((project, idx) => (
            <FeaturedCard key={project.name} project={project} idx={idx} />
          ))}
        </div>

        <div className="mt-24 md:mt-32">
          <div className="hud mb-8 flex items-center justify-between text-bone/50">
            <span>
              <span className="text-flare">↳</span> Web archive
            </span>
            <span>{pad(archive.length)} entries</span>
          </div>
          <Archive projects={archive} offset={FEATURED_COUNT} />
        </div>

        <div className="mt-32">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h3 className="text-5xl font-medium leading-[0.95] tracking-[-0.05em] text-bone sm:text-7xl">
              In your <span className="font-serif font-normal italic text-ember">pocket</span>
            </h3>
            <span className="hud text-bone/50">{pad(Mobile_APP.length)} mobile apps · iOS & Android</span>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {(Mobile_APP as MobileApp[]).map((app, idx) => (
              <MobileCard key={app.name} app={app} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
