import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 0,
    title: "Vaultix – Event-Driven Payment Gateway",
    description:
      "Asynchronous payment gateway with idempotent APIs, an append-only event log, and Celery task chains routing fraud checks, receipts, and refunds across RabbitMQ queues. Exponential-backoff retries, row-level locking against double refunds, HMAC-signed webhooks, and Celery Beat reconciliation.",
    image: null,
    tags: ["FastAPI", "PostgreSQL", "RabbitMQ", "Celery", "Docker", "pytest"],
    demoUrl: "https://vaultix-api-0q43.onrender.com/docs",
    githubUrl: "https://github.com/Prathameshworks247/Vaultix",
  },
  {
    id: 1,
    title: "Engram – Redis-Compatible Data Store in Go",
    description:
      "Redis-compatible server in Go (standard library only) with a hand-written RESP2 codec and goroutine-per-connection concurrency. MULTI/EXEC with WATCH, leader-follower replication (PSYNC, ACK offsets), blocking reads, and RDB/AOF durability.",
    image: null,
    tags: ["Go", "RESP", "Concurrency", "Replication"],
    demoUrl: null,
    githubUrl: "https://github.com/Prathameshworks247/Engram",
  },
  {
    id: 2,
    title: "WireWeight – JSON vs Protocol Buffers",
    description:
      "Real-time driver-tracking service built twice behind one swappable codec. Protobuf cut payloads by 67% (52 vs 159 B), encoded/decoded ~1.9x faster, and lowered median relay latency by 24% on a congested link.",
    image: null,
    tags: ["Node.js", "WebSockets", "Protocol Buffers", "Benchmarking"],
    demoUrl: null,
    githubUrl: "https://github.com/Prathameshworks247/WireWeight",
  },
  {
    id: 3,
    title: "MedAI – Inter-IIIT Hackathon 2026 Winner",
    description:
      "AI healthcare platform with doctor and patient portals: Med42-based diagnosis generation, a 12-language voice chatbot (Sarvam STT/TTS), medical transcription, and LSTM health-metric forecasting. 1st place among 22 IIITs.",
    image: null,
    tags: ["React", "FastAPI", "Med42", "Gemini", "Sarvam AI", "LSTM"],
    demoUrl: null,
    githubUrl: "https://github.com/Prathameshworks247/MedAI",
  },
  {
    id: 4,
    title: "TileGEMM – CUDA Matrix Multiplication",
    description:
      "Naive and shared-memory tiled CUDA kernels for matrix multiplication, timed with CUDA events from 512 to 2048 and benchmarked against a CPU baseline and cuBLAS.",
    image: null,
    tags: ["CUDA", "C++", "GPU", "cuBLAS"],
    demoUrl: null,
    githubUrl: "https://github.com/Prathameshworks247/TileGEMM",
  },
  {
    id: 5,
    title: "ChessMorph – Latent Space Chess Piece Explorer",
    description:
      "Interactive VAE-powered app to explore a learned latent space of chess piece shapes, with 16 adjustable sliders, presets, and smooth morphing between pieces.",
    image: "/projects/project4.png",
    tags: ["Python", "VAE", "PyTorch", "React", "Vercel"],
    demoUrl: "https://chess-morph-vae.vercel.app",
    githubUrl: "https://github.com/Prathameshworks247/ChessMorph",
  },
  {
    id: 6,
    title: "AGILITY – AI Code Review Platform",
    description:
      "VS Code–integrated code review pipeline using AST-based semantic chunking and a FAISS RAG workflow to ground LLM review suggestions, shown live on a sprint board.",
    image: "/projects/project1.png",
    tags: ["VS Code", "Next.js", "FastAPI", "RAG", "LangChain", "FAISS"],
    demoUrl: "https://agility-five.vercel.app",
    githubUrl: "https://github.com/Prathameshworks247/AGILITY",
  },
  {
    id: 7,
    title: "MOODIT – Reddit Sentiment Intelligence",
    description:
      "Sentiment analysis with RoBERTa and time-series forecasting to predict trends, plus a RAG pipeline grounding Gemini Q&A on embedded Reddit discussions.",
    image: "/projects/project3.png",
    tags: ["FastAPI", "React", "RoBERTa", "RAG", "Gemini API"],
    demoUrl: "https://mooddit.vercel.app/",
    githubUrl: "https://github.com/Prathameshworks247/Mooddit",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Recent work: backend and systems projects built from scratch, plus a
          few AI apps.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              {project.image && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              )}

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      {project.demoUrl && <ExternalLink size={20} />}
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/Prathameshworks247"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
