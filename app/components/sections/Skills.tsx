import { Code2, Globe, LayoutTemplate, Megaphone, Palette, PenTool, Sparkles } from "lucide-react";
import Accent from "../Accent";
import SectionHead from "../SectionHead";

const skills = [
  {
    icon: LayoutTemplate,
    title: "UI/UX Design",
    sub: "Digital Products & Interfaces",
    text: "Intuitive, accessible interfaces shaped around user flows, visual hierarchy, and quality experience.",
  },
  {
    icon: Code2,
    title: "UI Development",
    sub: "React.js & Frontend Development",
    text: "Building responsive, reusable React.js interfaces that bring polished designs to life across screen sizes.",
  },
  {
    icon: PenTool,
    title: "Visual Communication",
    sub: "Graphic Design & Storytelling",
    text: "Clear, compelling visuals that bring ideas to life through considered layouts, typography, and imagery.",
  },
  {
    icon: Palette,
    title: "Branding & Identity",
    sub: "Logos & Visual Systems",
    text: "Memorable brand identities built from distinctive logos, color systems, typography, and consistent visual language.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    sub: "Digital Marketing Design",
    text: "Social media creatives, campaign graphics, and promotional visuals designed to capture attention and support marketing goals.",
  },
  {
    icon: Globe,
    title: "Web Design",
    sub: "Responsive Websites",
    text: "Clean, responsive websites that balance visual appeal, functionality, usability, and clear communication.",
  },

  {
    icon: Sparkles,
    title: "Vibe Coding",
    sub: "AI-Assisted Prototyping & Development",
    text: "Turning ideas into working products fast with AI tools like Claude, then refining the code, design and details by hand.",
  }
];

export default function Skills() {
  return (
    <section className="theme-panel mt-28 py-16">
      <div className="mx-auto w-[min(94%,760px)]">
        <SectionHead tag="(04) — Skill set">
          A Composition of <Accent>My Skills</Accent>
        </SectionHead>
        <ul className="mt-12 space-y-8">
          {skills.map(({ icon: Icon, title, sub, text }) => (
            <li key={title} className="grid gap-3 md:grid-cols-2 md:gap-10">
              <div className="flex gap-3">
                <Icon size={22} className="mt-1 shrink-0 text-accent" strokeWidth={1.4} />
                <div>
                  <h3 className="font-serif text-lg">{title}</h3>
                  <p className="text-[11px] text-muted">{sub}</p>
                </div>
              </div>
              <p className="text-[12px] leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
