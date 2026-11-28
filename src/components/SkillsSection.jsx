import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  { name: "Python", category: "languages" },
  { name: "Go", category: "languages" },
  { name: "C / C++", category: "languages" },
  { name: "JavaScript / TypeScript", category: "languages" },
  { name: "SQL", category: "languages" },
  { name: "FastAPI", category: "backend" },
  { name: "Node.js / Express", category: "backend" },
  { name: "REST APIs / WebSockets", category: "backend" },
  { name: "Protocol Buffers", category: "backend" },
  { name: "Microservices / Concurrency", category: "backend" },
  { name: "pytest", category: "backend" },
  { name: "PostgreSQL", category: "data" },
  { name: "Redis", category: "data" },
  { name: "MongoDB", category: "data" },
  { name: "RabbitMQ / Celery", category: "data" },
  { name: "AWS", category: "devops" },
  { name: "Docker / Linux", category: "devops" },
  { name: "CI/CD / Git", category: "devops" },
  { name: "Prometheus / Grafana", category: "devops" },
  { name: "Distributed Systems / System Design", category: "systems" },
  { name: "Operating Systems / Networks", category: "systems" },
  { name: "Embedded C / RTOS", category: "systems" },
  { name: "RAG / LangChain / FAISS", category: "ai" },
  { name: "PyTorch / scikit-learn", category: "ai" },
];

const categories = ["all", "languages", "backend", "data", "devops", "systems", "ai"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary"> Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {filteredSkills.map((skill, key) => (
            <span
              key={key}
              className={cn(
                "inline-flex items-center px-5 py-2.5 rounded-full text-sm font-medium",
                "border border-primary/30 bg-card/80 backdrop-blur-sm",
                "hover:border-primary hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/20",
                "transition-all duration-300 hover:scale-105",
                "cursor-default"
              )}
              >
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
