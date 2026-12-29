import { AI_RESUME, EMAIL, SWE_RESUME, socials } from "@/lib/links";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:min-h-[85vh] md:grid-cols-[3fr_2fr]"
    >
      <div>
        <h1 className="font-display text-[clamp(4.5rem,11vw,9rem)] uppercase leading-[0.88]">
          Prathamesh
          <br />
          Patil
        </h1>

        <p className="mt-8 max-w-xl border-l-4 border-accent pl-5 leading-relaxed">
          Backend, systems and AI engineer who likes{" "}
          <span className="highlight">building from scratch</span>: from{" "}
          <strong>payment gateways</strong> and a <strong>Redis in Go</strong> to{" "}
          <strong>multilingual voice AI</strong>. Software Engineering Apprentice
          at <strong>Boeing</strong>.
        </p>

        <a href={EMAIL} className="brutal-button mt-8">
          Let&apos;s talk →
        </a>

        <div className="mt-8 flex flex-wrap gap-6">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-link"
            >
              {s.name}
            </a>
          ))}
          {/* The corner ribbons cover these on wider screens. */}
          <a href={SWE_RESUME} target="_blank" rel="noopener noreferrer" className="brutal-link md:hidden">
            SWE Resume
          </a>
          <a href={AI_RESUME} target="_blank" rel="noopener noreferrer" className="brutal-link md:hidden">
            AI Resume
          </a>
        </div>
      </div>

      <img
        src="/profile.png"
        alt="Prathamesh Patil"
        className="aspect-square w-full max-w-md border-4 border-foreground object-cover object-[50%_35%] grayscale transition duration-500 hover:grayscale-0"
      />
    </section>
  );
};
