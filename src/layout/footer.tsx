import useAnchorScroll from "@/hooks/useAnchorScroll";
import { SOCIAL_LINKS } from "@/pages/constant";

const Footer = () => {
  const scrollTo = useAnchorScroll();

  return (
    <footer className="relative overflow-hidden border-t border-bone/10 pt-16">
      <div className="container flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="hud flex flex-col gap-2 text-bone/40">
          <span>© {new Date().getFullYear()} Chinaza Okuefuna</span>
          <span>Designed & engineered in Nigeria</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.link}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="hud text-bone/60 transition-colors hover:text-flare"
            >
              {item.name} ↗
            </a>
          ))}
          <a href="#hero" onClick={(event) => scrollTo(event)} className="hud text-bone transition-colors hover:text-flare">
            Back to orbit ↑
          </a>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="outline-text pointer-events-none mt-10 select-none whitespace-nowrap text-center font-sans text-[24vw] font-semibold leading-[0.78] tracking-[-0.06em]"
      >
        CHINEX
      </div>
    </footer>
  );
};

export default Footer;
