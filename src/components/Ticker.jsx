const TEXT = "Backend • Distributed Systems • Embedded C • AI Agents • RAG • ";

export const Ticker = () => {
  return (
    <div className="overflow-hidden border-b-3 border-foreground py-3">
      <p className="sr-only">Backend, distributed systems, embedded C, AI agents and RAG</p>
      <div
        aria-hidden="true"
        className="flex w-max animate-ticker whitespace-pre font-display text-3xl uppercase tracking-wide"
      >
        {/* Two identical halves, so shifting by 50% loops seamlessly. */}
        <span>{TEXT.repeat(4)}</span>
        <span>{TEXT.repeat(4)}</span>
      </div>
    </div>
  );
};
