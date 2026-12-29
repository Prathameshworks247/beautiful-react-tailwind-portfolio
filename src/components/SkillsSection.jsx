const skills = {
  Languages: ["Python", "Go", "C", "C++", "TypeScript", "JavaScript", "SQL"],
  Backend: ["FastAPI", "Node.js", "Express", "REST", "WebSockets", "Protocol Buffers", "Microservices", "pytest", "WebRTC", "LiveKit"],
  Frontend: ["React", "Next.js"],
  "AI & ML": ["PyTorch", "scikit-learn", "RAG", "LangChain", "FAISS", "Tool Calling", "Computer Vision", "ONNX Runtime", "Speech (STT/TTS)"],
  "Data & Messaging": ["PostgreSQL", "Redis", "MongoDB", "RabbitMQ", "Celery"],
  "Cloud & DevOps": ["AWS", "Docker", "Linux", "CI/CD", "Prometheus", "Grafana"],
  Systems: ["Distributed Systems", "System Design", "Operating Systems", "Networks", "Embedded C", "RTOS"],
};

export const SkillsSection = () => {
  return (
    <section id="skills" className="border-y-3 border-foreground bg-card px-6 py-24">
      <h2 className="section-title">Skills</h2>

      <dl className="mx-auto max-w-4xl border-t-3 border-foreground">
        {Object.entries(skills).map(([group, names]) => (
          <div
            key={group}
            className="grid gap-3 border-b-3 border-foreground py-5 md:grid-cols-[14rem_1fr]"
          >
            <dt className="font-display text-2xl uppercase">{group}</dt>
            <dd className="flex flex-wrap gap-2">
              {names.map((name) => (
                <span key={name} className="border-2 border-foreground px-3 py-1 text-sm">
                  {name}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
