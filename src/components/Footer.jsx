import { EMAIL, socials } from "@/lib/links";

export const Footer = () => {
  return (
    <footer id="contact" className="border-t-3 border-foreground px-6 py-20 text-center">
      <h2 className="font-display text-6xl uppercase md:text-8xl">Got something to build?</h2>
      <a href={EMAIL} className="brutal-button mt-8">
        Let&apos;s talk →
      </a>
      <p className="mt-8 text-sm">
        prathameshworks247@gmail.com ·{" "}
        <a href="tel:+918767825953" className="underline hover:text-accent">
          +91 87678 25953
        </a>{" "}
        · Kolhapur, Maharashtra
      </p>
      <div className="mt-8 flex justify-center gap-6">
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
      </div>
      <p className="mt-12 text-xs">© {new Date().getFullYear()} Prathamesh Patil</p>
    </footer>
  );
};
