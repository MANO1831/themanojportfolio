import Image from "next/image";
import {
  Dumbbell,
  Globe,
  LayoutTemplate,
  Mail,
  Palette,
  PenTool,
  Sparkles,
} from "lucide-react";
import Accent from "../Accent";
import manoAvatar from "../../../Assets/Mano-Avatar.png";

const projectIcons = [
  { icon: Palette, color: "bg-teal-700", label: "Cantra Branding", href: "/work/cantra" },
  { icon: Globe, color: "bg-orange-800", label: "Website Design", href: "/work/website-design" },
  { icon: Dumbbell, color: "bg-slate-800", label: "Fitness Application", href: "/work/fitness-application" },
  { icon: LayoutTemplate, color: "bg-lime-800", label: "UI Case Study", href: "/work/ui-case-study" },
  { icon: PenTool, color: "bg-indigo-700", label: "Logo Overview", href: "/work/logo-overview" },
  { icon: Sparkles, color: "bg-fuchsia-900", label: "3dots Branding", href: "/work/3dots-branding" },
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
        {projectIcons.map(({ icon: Icon, color, label, href }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            className={`grid h-11 w-11 place-items-center rounded-xl ${color} text-white`}
          >
            <Icon size={18} strokeWidth={1.6} />
          </a>
        ))}
        <span className="mx-1 h-6 w-px bg-line" />
        <a  aria-label="Email" className="grid h-11 w-11 place-items-center rounded-xl border border-line text-muted">
          <Mail size={16} />
        </a>
      </div>
    </section>
  );
}
