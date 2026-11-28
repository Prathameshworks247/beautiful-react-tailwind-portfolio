import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Backend & Systems Software Engineer
            </h3>

            <p className="text-muted-foreground">
              I'm a Software Engineering Apprentice at Boeing, writing embedded C
              for ARINC 653 partitioned applications on Deos RTOS, and a B.Tech
              student in Data Science & AI (Minor in Quantum Computing) at IIIT
              Dharwad.
            </p>

            <p className="text-muted-foreground">
              I like building systems from the ground up: an event-driven payment
              gateway with FastAPI, RabbitMQ and Celery, a Redis-compatible
              server in pure Go, and benchmarks that measure what wire formats
              actually cost. I also build RAG pipelines and ML models.
            </p>

            <ul className="text-muted-foreground text-left list-disc pl-5 space-y-1">
              <li>
                <span className="text-foreground font-medium">Winner</span>,
                Inter-IIIT National Hackathon 2026 (1st among 22 IIITs)
              </li>
              <li>
                <span className="text-foreground font-medium">Max Rank 88</span>,
                Amazon ML Challenge 2025 (top 0.35% of 84,000+ teams)
              </li>
              <li>
                <span className="text-foreground font-medium">Winner</span>, CODA
                (Clash of Data Analysts) 2024 (1st among 60+ teams)
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>

              <a
                href="/Prathamesh_Patil_SWE_Resume.pdf"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Backend & Distributed Systems</h4>
                  <p className="text-muted-foreground">
                    FastAPI, Node.js and Go services; PostgreSQL, Redis,
                    RabbitMQ and Celery; idempotent APIs, retries, event logs,
                    and Docker/AWS deployments.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Systems & Embedded</h4>
                  <p className="text-muted-foreground">
                    Embedded C on Deos RTOS (ARINC 653, DO-178C), a Redis
                    clone in Go, CUDA kernels, and protocol-level work like
                    RESP and Protocol Buffers.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">AI & ML</h4>
                  <p className="text-muted-foreground">
                    RAG pipelines (LangChain, FAISS), PyTorch and scikit-learn
                    models, and hybrid ResNet + ViT + quantum research for
                    cyclone intensity estimation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
