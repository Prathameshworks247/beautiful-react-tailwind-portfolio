import { AI_RESUME, SWE_RESUME } from "@/lib/links";

const ribbon =
  "absolute w-96 rotate-45 py-2 text-center font-display text-xl uppercase tracking-wide transition-colors hover:bg-foreground hover:text-background";

export const ResumeRibbons = () => {
  return (
    <div className="pointer-events-none absolute right-0 top-0 z-10 hidden size-72 overflow-hidden md:block">
      <a
        href={SWE_RESUME}
        target="_blank"
        rel="noopener noreferrer"
        className={`${ribbon} pointer-events-auto -right-28 top-14 bg-accent text-background`}
      >
        SWE Resume
      </a>
      <a
        href={AI_RESUME}
        target="_blank"
        rel="noopener noreferrer"
        className={`${ribbon} pointer-events-auto -right-20 top-22 bg-highlight text-[#0a0a0a]`}
      >
        AI Resume
      </a>
    </div>
  );
};
