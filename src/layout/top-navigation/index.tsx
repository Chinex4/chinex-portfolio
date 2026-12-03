import classNames from "classnames";
import Logo from "@/components/logo";
import useAnchorScroll from "@/hooks/useAnchorScroll";
import { RESUME_URL, SOCIAL_LINKS } from "@/pages/constant";
import useTopNavigation from "./hooks/useTopNavigation";

const NAV_ITEMS = [
  { path: "#about", name: "About", index: "01" },
  { path: "#work", name: "Work", index: "02" },
  { path: "#contact", name: "Contact", index: "03" },
];

const TopNavigation = () => {
  const { hidden, scrolled, active, menu, setMenu } = useTopNavigation();
  const scrollTo = useAnchorScroll();

  return (
    <>
      <header
        className={classNames(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(.19,1,.22,1)]",
          hidden ? "-translate-y-full" : "translate-y-0",
          scrolled && !menu ? "border-b border-bone/[.06] bg-void/70 backdrop-blur-xl" : "border-b border-transparent"
        )}
      >
        <div className="container flex h-20 items-center justify-between">
          <Logo onClick={(event) => scrollTo(event, () => setMenu(false))} />

          <nav className="hidden items-center gap-10 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(event) => scrollTo(event)}
                className={classNames(
                  "group hud flex items-center gap-2 transition-colors duration-300 hover:text-bone",
                  active === item.path.slice(1) ? "text-bone" : "text-bone/50"
                )}
              >
                <span
                  className={classNames(
                    "transition-colors",
                    active === item.path.slice(1) ? "text-flare" : "text-bone/30 group-hover:text-flare"
                  )}
                >
                  [{item.index}]
                </span>
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <span className="hud hidden items-center gap-2 text-bone/50 lg:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to work
            </span>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              data-cursor="Open"
              className="hud hidden h-10 items-center rounded-full border border-bone/20 px-5 text-bone transition-colors duration-300 hover:border-flare hover:bg-flare hover:text-void sm:flex"
            >
              Résumé ↗
            </a>
            <button
              type="button"
              onClick={() => setMenu(!menu)}
              aria-label="Toggle navigation menu"
              aria-expanded={menu}
              className="hud relative z-[60] flex h-10 items-center gap-3 rounded-full border border-bone/20 px-4 text-bone md:hidden"
            >
              <span>{menu ? "Close" : "Menu"}</span>
              <span className="flex w-4 flex-col gap-[5px]">
                <span className={classNames("h-px w-full bg-bone transition-transform duration-300", menu && "translate-y-[3px] rotate-45")} />
                <span className={classNames("h-px w-full bg-bone transition-transform duration-300", menu && "-translate-y-[3px] -rotate-45")} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={classNames(
          "fixed inset-0 z-[45] flex flex-col justify-between bg-void px-5 pb-10 pt-28 transition-[clip-path] duration-700 ease-[cubic-bezier(.19,1,.22,1)] md:hidden",
          menu ? "[clip-path:circle(150%_at_100%_0)]" : "pointer-events-none [clip-path:circle(0%_at_100%_0)]"
        )}
        aria-hidden={!menu}
      >
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <nav className="relative flex flex-col gap-2" aria-label="Mobile">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.path}
              href={item.path}
              tabIndex={menu ? 0 : -1}
              onClick={(event) => scrollTo(event, () => setMenu(false))}
              className="flex items-baseline gap-4 border-b border-bone/10 py-4"
              style={{ transitionDelay: menu ? `${150 + idx * 70}ms` : "0ms" }}
            >
              <span className="hud text-flare">{item.index}</span>
              <span className="font-serif text-6xl italic text-bone">{item.name}</span>
            </a>
          ))}
        </nav>
        <div className="relative flex items-center justify-between">
          <div className="flex gap-3">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.link}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                tabIndex={menu ? 0 : -1}
                aria-label={item.name}
                className="grid h-11 w-11 place-items-center rounded-full border border-bone/15 text-bone/80"
              >
                <item.icon width={18} height={18} />
              </a>
            ))}
          </div>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            tabIndex={menu ? 0 : -1}
            className="hud flex h-11 items-center rounded-full bg-flare px-5 text-void"
          >
            Résumé ↗
          </a>
        </div>
      </div>
    </>
  );
};

export default TopNavigation;
