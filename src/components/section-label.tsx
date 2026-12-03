/** Mono section header: "01 — Transmission ———— caption" */
const SectionLabel = ({ index, title, caption }: { index: string; title: string; caption?: string }) => (
  <div className="hud flex items-center gap-4 text-bone/50">
    <span className="text-flare">{index}</span>
    <span className="text-bone">{title}</span>
    <span className="h-px flex-1 bg-bone/10" />
    {caption ? <span className="hidden sm:inline">{caption}</span> : null}
  </div>
);

export default SectionLabel;
