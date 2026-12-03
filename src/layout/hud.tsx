import { useEffect, useState } from "react";
import useClock from "@/hooks/useClock";

/** Fixed mission-control readouts in the bottom corners (desktop only). */
const Hud = () => {
  const time = useClock();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 hidden items-end justify-between px-10 pb-6 text-bone/45 lg:flex">
      <div className="hud flex items-center gap-3">
        <span className="h-1.5 w-1.5 rounded-full bg-flare shadow-[0_0_12px_#ff5a1f]" />
        <span>WAT {time}</span>
      </div>
      <div className="hud flex items-center gap-4">
        <span>Descent</span>
        <span className="relative block h-px w-24 bg-bone/15">
          <span
            className="absolute inset-y-0 left-0 bg-flare"
            style={{ width: `${progress}%` }}
          />
        </span>
        <span className="w-10 text-right tabular-nums">{String(progress).padStart(3, "0")}%</span>
      </div>
    </div>
  );
};

export default Hud;
