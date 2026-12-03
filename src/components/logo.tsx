import classNames from "classnames";
import type { MouseEvent } from "react";

type LogoProps = {
  className?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

const Logo = ({ className, onClick }: LogoProps) => {
  return (
    <a
      href="#hero"
      onClick={onClick}
      aria-label="Chinaza Okuefuna home"
      className={classNames("group inline-flex items-center gap-3 text-bone", className)}
    >
      <span className="relative grid h-10 w-10 place-items-center rounded-full border border-bone/15 transition-colors duration-500 group-hover:border-flare/70">
        <svg viewBox="0 0 44 44" className="h-7 w-7 transition-transform duration-700 group-hover:rotate-[360deg]" aria-hidden="true" fill="none">
          <path d="M27.8 12.4a11.7 11.7 0 1 0 0 19.2" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
          <path
            d="M17 13.5h10.7c5 0 8.3 3.7 8.3 8.5s-3.3 8.5-8.3 8.5H17"
            stroke="#ff5a1f"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="hidden leading-none sm:block">
        <span className="block text-sm font-semibold tracking-tight">Chinex</span>
        <span className="hud mt-1 block !text-[9px] text-bone/40">Engineer · NG</span>
      </span>
    </a>
  );
};

export default Logo;
