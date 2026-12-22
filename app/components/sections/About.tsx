import Image from "next/image";
import { Code2, PenTool, Rocket, Search } from "lucide-react";
import {
  SiClaude,
  SiFigma,
  SiFramer,
  SiGithub,
  SiGooglegemini,
  SiVercel,
} from "@icons-pack/react-simple-icons";
import type { IconType } from "@icons-pack/react-simple-icons";
import Accent from "../Accent";

const steps = [
  { icon: Search, title: "Research", text: "Talking to users and mapping the real problem." },
  { icon: PenTool, title: "Design", text: "Flows, systems and pixel-tight interfaces." },
  { icon: Code2, title: "Build", text: "Production front-ends with motion and care." },
  { icon: Rocket, title: "Launch", text: "Shipped, measured and kept improving.", accent: true },
];

const tools: { name: string; icon?: IconType; image?: string }[] = [
  { name: "Figma", icon: SiFigma },
  { name: "Framer", icon: SiFramer },
  // { name: "Affinity Designer", icon: SiAffinitydesigner },
  { name: "Ps", image: "/tool-icons/photoshop.svg" },
  { name: "Ae", image: "/tool-icons/after-effects.svg" },
  { name: "Ai", image: "/tool-icons/illustrator.svg" },
  { name: "Id", image: "/tool-icons/indesign.svg" },
  { name: "GPT", image: "/tool-icons/openai.svg" },
  { name: "Claude", icon: SiClaude },
  { name: "Gemini", icon: SiGooglegemini },
  { name: "Vercel", icon: SiVercel },
  { name: "GitHub", icon: SiGithub },
];

export default function About() {
  return (
    <section id="about" className="mx-auto mt-24 w-[min(94%,1000px)] text-center">
      <p className="label">(02) — About</p>
      <h2 className="mx-auto mt-6 max-w-4xl font-serif text-3xl leading-snug sm:text-4xl">
        I’m a design engineer. I design products and build them myself — <Accent>no hand off, nothing lost in between.</Accent>
      </h2>

      <div className="theme-panel mt-14 grid grid-cols-2 gap-3 rounded-2xl border border-line p-3 md:grid-cols-4">
        {steps.map(({ icon: Icon, title, text, accent }) => (
          <div key={title} className="rounded-xl border border-line bg-card px-4 py-6">
            <span className={`mx-auto grid h-8 w-8 place-items-center rounded-full text-white ${accent ? "bg-accent" : "bg-ink"}`}>
              <Icon size={14} />
            </span>
            <h3 className="mt-3 font-serif text-lg">{title}</h3>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>

      <p className="label mt-14">Daily toolbox</p>
      <ul className="mt-4 flex flex-wrap justify-center gap-2">
        {tools.map(({ name, icon: Icon, image }) => (
          <li
            key={name}
            aria-label={name}
            title={name}
            className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-card font-mono text-[9px]"
          >
            {Icon ? (
              <Icon size={16} color="default" aria-hidden="true" />
            ) : image ? (
              <Image src={image} alt="" width={18} height={18} aria-hidden="true" />
            ) : (
              name
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
