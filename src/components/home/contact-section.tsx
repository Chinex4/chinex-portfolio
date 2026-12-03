import { useRef, useState } from "react";
import SectionLabel from "@/components/section-label";
import useClock from "@/hooks/useClock";
import { CALENDLY_URL, EMAIL, PHONE, SOCIAL_LINKS } from "@/pages/constant";

/** A round button that leans toward the pointer. */
const MagneticButton = () => {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  };

  return (
    <a
      ref={ref}
      href={CALENDLY_URL}
      target="_blank"
      rel="noreferrer"
      onPointerMove={onMove}
      onPointerLeave={() => ref.current && (ref.current.style.transform = "")}
      className="group relative grid h-44 w-44 shrink-0 place-items-center rounded-full bg-flare text-void transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] sm:h-56 sm:w-56"
    >
      <span className="absolute inset-0 rounded-full bg-bone transition-transform duration-700 ease-[cubic-bezier(.19,1,.22,1)] [transform:scale(0)] group-hover:[transform:scale(1)]" />
      <span className="relative text-center">
        <span className="block text-xl font-medium tracking-tight sm:text-2xl">Book a call</span>
        <span className="hud mt-1 block !text-[10px]">30 min · Calendly</span>
      </span>
    </a>
  );
};

const ContactSection = () => {
  const time = useClock();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden pb-24 pt-32 md:pb-32 md:pt-48">
      <div className="pointer-events-none absolute left-1/2 top-[55%] h-[60vw] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-flare/[.07] blur-[120px]" />
      <div className="container relative">
        <SectionLabel index="03" title="Open channel" caption="Contact" />

        <div className="mt-16 flex flex-col gap-14 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-[15vw] font-medium leading-[0.86] tracking-[-0.055em] text-bone sm:text-8xl lg:text-[8.5rem]">
            Got something
            <br />
            <span className="font-serif font-normal italic text-ember">worth launching?</span>
          </h2>
          <MagneticButton />
        </div>

        <div className="mt-24 grid gap-px overflow-hidden rounded-[24px] border border-bone/10 bg-bone/10 md:grid-cols-3">
          <div className="flex flex-col justify-between gap-8 bg-void p-6 sm:p-8">
            <span className="hud text-bone/40">Email</span>
            <div className="flex flex-col items-start gap-3">
              <a href={`mailto:${EMAIL}`} className="link break-all text-lg sm:text-xl">
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="hud text-bone/50 transition-colors hover:text-flare"
              >
                {copied ? "✓ Copied to clipboard" : "Copy address"}
              </button>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-8 bg-void p-6 sm:p-8">
            <span className="hud text-bone/40">Phone</span>
            <a href={PHONE.href} className="link self-start text-lg sm:text-xl">
              {PHONE.label}
            </a>
          </div>
          <div className="flex flex-col justify-between gap-8 bg-void p-6 sm:p-8">
            <span className="hud flex items-center justify-between text-bone/40">
              Local time <span className="tabular-nums text-bone/70">{time} WAT</span>
            </span>
            <div className="flex flex-wrap gap-3">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.link}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.name}
                  className="grid h-12 w-12 place-items-center rounded-full border border-bone/15 text-bone/80 transition-colors duration-300 hover:border-flare hover:bg-flare hover:text-void"
                >
                  <item.icon width={18} height={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
