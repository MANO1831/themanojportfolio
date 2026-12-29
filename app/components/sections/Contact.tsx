import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { SiBehance, SiGithub, SiX } from "@icons-pack/react-simple-icons";
import type { IconType } from "@icons-pack/react-simple-icons";
import Accent from "../Accent";

const socials: { label: string; icon?: IconType; mark?: string; href?: string }[] = [
  { label: "Behance", icon: SiBehance, href: "https://www.behance.net/manomano27" },
  { label: "LinkedIn", mark: "in", href: "https://www.linkedin.com/in/manoj-m-b5b27b228/" },
  { label: "X", icon: SiX, href: "https://x.com/sundarakuttan_8" },
  { label: "GitHub", icon: SiGithub, href: "https://github.com/MANO1831" },
];

export default function Contact() {
  return (
    <section id="contact" className="dotted mx-auto my-16 w-[min(94%,1180px)] rounded-3xl border border-line bg-card px-6 py-14 text-center sm:px-12 sm:py-20">
      <span className="inline-flex items-center gap-2 rounded-full border border-accent/60 px-3 py-1.5 font-mono text-[9px] tracking-wide text-accent">
        ● BOOKING NEW PROJECTS — NOV ’26
      </span>
      <h2 className="mt-7 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
        Let’s build <Accent>something good.</Accent>
      </h2>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=manomano1831@gmail.com"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-xs text-white transition-colors hover:bg-accent"
        >
          <Mail size={14} /> manomano1831@gmail.com
        </a>
        <a href="tel:+917530089974" className="inline-flex items-center gap-2 rounded-full border border-transparent bg-white px-5 py-3 text-xs transition-colors hover:border-line">
          Book a Call <ArrowUpRight size={12} />
        </a>
      </div>
      <div className="mt-8 flex justify-center gap-3">
        {socials.map(({ label, icon: Icon, mark, href }) => (
          <a
            key={label}
            href={href ?? "#"}
            aria-label={label}
            title={label}
            className="grid h-11 w-11 place-items-center rounded-full border border-line/90 bg-card/60 text-ink transition-colors hover:border-accent hover:text-accent"
            {...(href ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {Icon ? (
              <Icon size={16} aria-hidden="true" />
            ) : (
              <span aria-hidden="true" className="text-sm font-bold">{mark}</span>
            )}
          </a>
        ))}
      </div>
      <footer className="mt-14 flex items-center justify-between gap-4 border-t border-line pt-4 text-left sm:mt-16">
        <p className="label">© 2026 Mano Creative Hub</p>
        <a href="#" aria-label="Back to top" className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent">
          <ArrowUp size={14} />
        </a>
      </footer>
    </section>
  );
}
