import { useEffect, useRef } from "react";

const experiences = [
  {
    company: "Boeing",
    role: "Software Engineering Apprentice",
    location: "Bengaluru",
    period: "June 2026 – Present",
    bullets: [
      "Researching ML-based predictive maintenance for avionics: a multi-channel sensor data pipeline feeding anomaly detection and failure prediction models",
      "Developed embedded C for an ARINC 653 self-test application on Deos RTOS, covering partition lifecycle, multi-process scheduling and ~100 test cases dispatched over UDP",
      "Built a UDP logging subsystem and LRU interface drivers under DO-178C practices",
    ],
  },
  {
    company: "Kleanify",
    role: "AI Automation Intern",
    location: "Remote",
    period: "Sep 2025 – Oct 2025",
    bullets: [
      "Built a CSV ingestion pipeline (n8n, FastAPI, Supabase) consolidating 3+ weekly data sources, with fuzzy matching and validation rules reaching 95%+ data quality",
      "Developed a React data-mapping UI that cut manual data preparation by 88% (4+ hours to 30 minutes per week)",
    ],
  },
  {
    company: "Hindustan Aeronautics Limited (HAL)",
    role: "Software Engineering Intern",
    location: "Bengaluru",
    period: "Summer 2025",
    bullets: [
      "Built a RAG-based Snag Rectification System (LangChain, FAISS) over 18,000+ maintenance records, achieving 90% retrieval accuracy",
      "Shipped a secure MERN interface with JWT-based role-based access control, reducing manual troubleshooting time by 60%",
    ],
  },
  {
    company: "IIIT Dharwad",
    role: "Undergraduate Research Fellow",
    location: "Dharwad",
    period: "Jan 2025 – Present",
    bullets: [
      "Developing a hybrid ResNet-50 + Vision Transformer + Quantum Neural Network model for cyclone intensity estimation from multispectral satellite imagery, benchmarked against CNN-only and ViT-only baselines",
    ],
  },
];

const SCROLL_PER_CARD = 400;

export const ExperienceSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const update = () =>
      section.style.setProperty(
        "--step",
        -section.getBoundingClientRect().top / SCROLL_PER_CARD
      );

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      style={{ "--track": `${experiences.length * SCROLL_PER_CARD}px` }}
      className="border-y-3 border-foreground bg-card stack:h-[calc(100vh+var(--track))]"
    >
      <div className="px-6 py-24 stack:sticky stack:top-0 stack:flex stack:h-screen stack:flex-col stack:justify-center stack:py-0">
        <h2 className="section-title">Work Experience</h2>

        {/* When stacked, all cards share one grid cell, so they are equally tall. */}
        <div className="mx-auto grid w-full max-w-4xl gap-10 stack:overflow-hidden stack:pb-16 stack:pr-2">
          {experiences.map((exp, i) => (
            <article
              key={exp.company}
              style={{ "--i": i }}
              className="brutal p-6 md:p-8 stack:stack-card stack:[grid-area:1/1]"
            >
              <div className="flex flex-col justify-between gap-1 md:flex-row md:items-baseline md:gap-6">
                <h3 className="font-display text-3xl uppercase">{exp.role}</h3>
                <p className="shrink-0 text-sm">{exp.period}</p>
              </div>
              <p className="mb-5 text-sm">
                <strong className="text-accent">{exp.company}</strong> · {exp.location}
              </p>
              <ul className="list-[square] space-y-2 pl-5 text-sm leading-relaxed marker:text-accent">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
