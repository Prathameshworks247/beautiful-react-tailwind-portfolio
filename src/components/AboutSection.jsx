const wins = [
  { place: "1st", title: "Inter-IIIT National Hackathon 2026", detail: "Winner among 22 IIITs" },
  { place: "#88", title: "Amazon ML Challenge 2025", detail: "Max rank (Day 2), top 0.35% of 84,000+ teams" },
  { place: "1st", title: "CODA 2024", detail: "Clash of Data Analysts, winner among 60+ teams" },
];

export const AboutSection = () => {
  return (
    <section id="about" className="px-6 py-24">
      <h2 className="section-title">Wins & Education</h2>

      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        {wins.map((win) => (
          <article key={win.title} className="brutal p-6">
            <p className="font-display text-7xl leading-none text-accent">{win.place}</p>
            <h3 className="mt-4 font-bold">{win.title}</h3>
            <p className="mt-1 text-sm">{win.detail}</p>
          </article>
        ))}
      </div>

      <p className="mx-auto mt-14 max-w-2xl border-l-4 border-accent pl-5 leading-relaxed">
        <strong>B.Tech in Data Science & AI</strong>, minor in Quantum Computing, at{" "}
        <strong>IIIT Dharwad</strong>. Graduating June 2027.
      </p>
    </section>
  );
};
