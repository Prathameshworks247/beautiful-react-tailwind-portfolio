// Newest first, dated by when each GitHub repo was created.
const projects = [
  {
    title: "Kutumb",
    date: "Dec 2026",
    description:
      "Family group calls where everyone hears everyone else in their own language, in a clone of the speaker's voice. 12 Indian languages, any to any, about 2 seconds from end of speech to translated audio.",
    image: "kutumb",
    alt: "Kutumb call screen with Marathi, Tamil and English language bubbles",
    tags: ["Next.js", "LiveKit Agents", "Sarvam AI", "three.js", "Supabase"],
    repo: "Kutumb",
    live: "https://kutumb-mu.vercel.app",
  },
  {
    title: "TileGEMM",
    date: "Oct 2026",
    description:
      "Naive and shared-memory tiled CUDA kernels for matrix multiplication. At N=2048 on a Tesla T4, tiling runs 1.9x faster than naive and 70x faster than the CPU baseline, with cuBLAS as the ceiling.",
    image: "tilegemm",
    alt: "TileGEMM benchmark comparing naive, tiled and cuBLAS times",
    tags: ["CUDA", "C++", "cuBLAS"],
    repo: "TileGEMM",
  },
  {
    title: "WireWeight",
    date: "Sep 2026",
    description:
      "A live driver tracker built twice behind one swappable codec: JSON and Protocol Buffers. Protobuf cut payloads by 67% (52 vs 159 B) and median relay latency by 24% on a congested link.",
    image: "wireweight",
    alt: "WireWeight benchmark output comparing JSON and Protobuf size and speed",
    tags: ["Node.js", "WebSockets", "Protocol Buffers"],
    repo: "WireWeight",
  },
  {
    title: "Vaultix",
    date: "Jul 2026",
    description:
      "Event-driven payment gateway with idempotent APIs, an append-only event log and Celery chains for fraud checks, receipts and refunds. Backoff retries, row-level locking and HMAC-signed webhooks.",
    image: "vaultix",
    alt: "Vaultix API documentation listing merchant, payment and refund endpoints",
    tags: ["FastAPI", "PostgreSQL", "RabbitMQ", "Celery", "Docker"],
    repo: "Vaultix",
    live: "https://vaultix-api-0q43.onrender.com/docs",
  },
  {
    title: "Engram",
    date: "Jul 2026",
    description:
      "Redis-compatible data store in Go, standard library only, with a hand-written RESP2 codec. MULTI/EXEC with WATCH, leader-follower replication, blocking reads, and RDB/AOF durability.",
    image: "engram",
    alt: "redis-cli session running commands against Engram and its replica",
    tags: ["Go", "RESP", "Concurrency", "Replication"],
    repo: "Engram",
  },
  {
    title: "ChessMorph",
    date: "Apr 2026",
    description:
      "Explore a Beta-VAE's 16-dimensional latent space of chess pieces with sliders, presets and smooth A to B morphing, served in real time by FastAPI and ONNX Runtime.",
    image: "chessmorph",
    alt: "ChessMorph sliders next to a generated knight",
    tags: ["PyTorch", "ONNX Runtime", "FastAPI", "Next.js"],
    repo: "ChessMorph",
    live: "https://chess-morph-vae.vercel.app",
  },
  {
    title: "Velocity-OCR",
    date: "Feb 2026",
    description:
      "Layout-aware OCR that detects text, tables, figures and formulas, then routes each to its own handler and returns structured JSON. 57.8 pages/min on an NVIDIA H200.",
    image: "velocity-ocr",
    alt: "Scanned document with detected text and title regions outlined",
    tags: ["YOLOv10", "EasyOCR", "PyMuPDF", "FastAPI"],
    repo: "Velocity-OCR",
  },
  {
    title: "MedAI",
    date: "Jan 2026",
    description:
      "Healthcare platform with doctor and patient portals: AI-assisted diagnosis, live consultation transcription and a 12-language voice chatbot. Winner, Inter-IIIT Hackathon 2026.",
    image: "medai",
    alt: "MedAI patient portal dashboard with sample data",
    tags: ["React", "FastAPI", "Med42", "Gemini", "FAISS"],
    repo: "MedAI",
    live: "https://youtu.be/gegsV-c9iEo",
    liveLabel: "Video",
  },
  {
    title: "Mooddit",
    date: "Nov 2025",
    description:
      "Reddit sentiment intelligence: RoBERTa sentiment analysis, time-series trend forecasting, and a RAG pipeline that grounds Gemini answers in real discussions.",
    image: "mooddit",
    alt: "Mooddit home page with a topic search box",
    tags: ["RoBERTa", "RAG", "FastAPI", "React"],
    repo: "Mooddit",
    live: "https://mooddit.vercel.app/",
  },
  {
    title: "Agility",
    date: "Aug 2025",
    description:
      "Code review that runs as you code in VS Code, using AST-based chunking and FAISS retrieval to ground LLM suggestions, and shows the results live on a sprint board.",
    image: "agility",
    alt: "Agility landing page: Review as you code. Visibility on the board.",
    tags: ["VS Code", "Next.js", "FastAPI", "LangChain", "FAISS"],
    repo: "AGILITY",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="px-6 py-24">
      <h2 className="section-title">Projects</h2>

      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="brutal flex flex-col transition-transform hover:-translate-1"
          >
            <img
              src={`/projects/${project.image}.jpg`}
              alt={project.alt}
              loading="lazy"
              className="aspect-[16/10] w-full border-b-3 border-foreground object-cover object-top"
            />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-4xl uppercase">{project.title}</h3>
                <span className="shrink-0 text-sm">{project.date}</span>
              </div>
              <p className="mb-5 mt-2 text-sm leading-relaxed">{project.description}</p>
              <ul className="mb-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="border-2 border-foreground px-2 py-1 text-xs">
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex gap-6">
                <a
                  href={`https://github.com/Prathameshworks247/${project.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on GitHub`}
                  className="brutal-link"
                >
                  GitHub
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.liveLabel ?? "Visit"} ${project.title}`}
                    className="brutal-link"
                  >
                    {project.liveLabel ?? "Visit"} →
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
