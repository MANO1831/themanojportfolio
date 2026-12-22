import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Accent from "../Accent";
import SectionHead from "../SectionHead";
import ProjectGrid from "./ProjectGrid";

export default function Work() {
  return (
    <section id="work" className="mx-auto mt-28 w-[min(94%,860px)]">
      <SectionHead tag="(03) — Selected work" sub="2023 – 2026">
        Selected <Accent>Work</Accent>
      </SectionHead>
      <div className="mt-10">
        <ProjectGrid />
      </div>
      <div className="mt-10 text-center">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-xs transition-colors hover:border-accent hover:text-accent"
        >
          See all work <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}
