import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import Marquee from "@/components/marquee";
import SectionLabel from "@/components/section-label";

type Segment = string | { text: string; href: string } | { em: string };

// The statement, word by word. Links and italic accents stay intact.
const STATEMENT: Segment[] = [
  "I'm Chinaza, a full-stack engineer who turns rough ideas into products people trust: from a",
  { text: "live streaming platform", href: "https://xilolo.com/" },
  "to a",
  { text: "crypto exchange", href: "https://www.bitspotexchange.com/" },
  ", plus inventory systems and apps in your pocket. I care about the",
  { em: "details users feel" },
  "but never notice, and the architecture that keeps them fast.",
];

const CAPABILITIES = [
  {
    index: "A",
    title: "Web platforms",
    body: "Marketing sites to complex dashboards. Fast, accessible, and animated with intent.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
  },
  {
    index: "B",
    title: "Mobile apps",
    body: "Cross-platform iOS and Android apps, shipped to the stores, with payments, push and offline states.",
    tags: ["React Native", "Expo", "Redux", "REST"],
  },
  {
    index: "C",
    title: "Backend systems",
    body: "APIs, auth, queues and databases that hold up when real users arrive.",
    tags: ["Node.js", "Laravel", "PHP", "Firebase"],
  },
];

const AboutSection = () => {
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.to(el.querySelectorAll(".reveal-word"), {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const words = (text: string, className = "") =>
    text.split(" ").filter(Boolean).map((word, idx) => (
      <Fragment key={`${word}-${idx}`}>
        <span className={`reveal-word ${className}`}>{word}</span>{" "}
      </Fragment>
    ));

  return (
    <section id="about" className="relative pt-32 md:pt-48">
      <div className="container">
        <SectionLabel index="01" title="Transmission" caption="About" />

        <p
          ref={textRef}
          className="mt-14 max-w-6xl text-[8.6vw] font-medium leading-[1.06] tracking-[-0.035em] text-bone sm:text-5xl md:text-6xl lg:text-[4.6rem]"
        >
          {STATEMENT.map((segment, idx) => {
            if (typeof segment === "string") {
              // punctuation that follows a link hugs it: "exchange," not "exchange ,"
              const hug = /^[,.;:]/.test(segment) ? segment[0] : "";
              const rest = hug ? segment.slice(1) : segment;
              return (
                <Fragment key={idx}>
                  {hug ? <span className="reveal-word -ml-[0.25em]">{hug}</span> : null}
                  {hug ? " " : null}
                  {words(rest)}
                </Fragment>
              );
            }
            if ("em" in segment)
              return <Fragment key={idx}>{words(segment.em, "font-serif font-normal italic text-ember")}</Fragment>;
            return (
              <Fragment key={idx}>
                <a href={segment.href} target="_blank" rel="noreferrer" className="link !whitespace-normal" data-cursor="Visit">
                  {words(segment.text)}
                </a>{" "}
              </Fragment>
            );
          })}
        </p>

        <div className="mt-24 grid border-t border-bone/10 md:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.title}
              className="group relative border-b border-bone/10 py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"
            >
              <div className="hud flex items-center justify-between text-bone/40">
                <span>Module {cap.index}</span>
                <span className="text-flare opacity-0 transition-opacity duration-300 group-hover:opacity-100">● Active</span>
              </div>
              <h3 className="mt-8 text-3xl font-medium tracking-tight text-bone transition-transform duration-500 group-hover:translate-x-2">
                {cap.title}
              </h3>
              <p className="mt-4 max-w-sm leading-relaxed text-bone/55">{cap.body}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {cap.tags.map((tag) => (
                  <span key={tag} className="hud rounded-full border border-bone/10 px-3 py-1.5 !text-[10px] text-bone/60">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-24 border-y border-bone/10">
        <Marquee />
      </div>
    </section>
  );
};

export default AboutSection;
