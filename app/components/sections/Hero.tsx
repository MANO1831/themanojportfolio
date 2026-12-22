import Image from "next/image";
import { Mail } from "lucide-react";
import Accent from "../Accent";
import manoAvatar from "../../../Assets/Mano-Avatar.png";

const projectColors = [
  "bg-teal-700",
  "bg-orange-800",
  "bg-slate-800",
  "bg-olive-600",
  "bg-indigo-700",
  "bg-fuchsia-900",
];

export default function Hero() {
  return (
    <section className="dotted mx-auto mt-6 w-[min(94%,1180px)] rounded-3xl border border-line bg-card px-6 py-16 text-center">
      <div className="mx-auto h-24 w-24 overflow-hidden rounded-full bg-accent ring-4 ring-card">
        <Image src={manoAvatar} alt="Manoj M" width={96} height={96} className="h-full w-full object-cover object-[center_5%]" />
      </div>
      <div className="mx-auto mt-4 flex w-fit gap-4 rounded-full border border-line bg-accent px-3 py-1 text-[10px] text-white">
        <span>● Manoj M</span>
        <span>● Chennai, India</span>
      </div>
      <h1 className="mt-8 font-serif text-6xl leading-[1.05] sm:text-6x1">
        Design engineer,<br />from pixel to <Accent>production</Accent>
      </h1>
      <p className="mt-6 text-[12px] text-muted">· Product design · Branding · Design systems · Front-end</p>
      <p className="label mt-10">Selected work</p>
      <div className="mx-auto mt-4 flex w-fit items-center gap-2 rounded-2xl border border-line bg-paper p-2">
        {projectColors.map((color, index) => (
          <a
            key={color}
            href="#work"
            aria-label={`Project ${index + 1}`}
            className={`h-11 w-11 rounded-xl ${color} ${color === "bg-olive-600" ? "bg-lime-800" : ""}`}
          />
        ))}
        <span className="mx-1 h-6 w-px bg-line" />
        <a href="#contact" aria-label="Email" className="grid h-11 w-11 place-items-center rounded-xl border border-line text-muted">
          <Mail size={16} />
        </a>
      </div>
    </section>
  );
}
