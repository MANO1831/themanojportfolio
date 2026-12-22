import { ArrowUpRight } from "lucide-react";
import Accent from "../Accent";
import SectionHead from "../SectionHead";

const jobs = [
  { company: "3dots Tech Lab", role: "UI/UX Design & UI Development", date: "2025 – Now", now: true },
  { company: "SART Accelerator", role: "Graphic Designer", date: "6 months" },
  { company: "Freelance", role: "Independent design engineer", date: "2024 – 2025" },
  { company: "Daypay Technologies", role: "Junior Full-stack Developer", date: "2023 – 2024" },
];

export default function Experience() {
  return (
    <section id="experience" className="mx-auto mt-28 w-[min(94%,700px)]">
      <SectionHead tag="(04) — Experience">
        Eight years of <Accent>shipping things.</Accent>
      </SectionHead>
      <ul className="mt-10 space-y-3">
        {jobs.map((job) => (
          <li key={job.company} className="flex items-center gap-4 rounded-xl border border-line bg-card px-4 py-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-paper text-xs font-semibold text-accent">
              {job.company[0]}
            </span>
            <div className="flex-1">
              <p className="font-serif text-base">
                {job.company}
                {job.now && <span className="ml-2 rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[8px] text-accent">NOW</span>}
              </p>
              <p className="text-[11px] text-muted">{job.role}</p>
            </div>
            <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[9px] text-muted">{job.date}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8 text-center">
        <a href="https://linkedin.com" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-4 py-1.5 text-[11px]">
          Full resume on LinkedIn <ArrowUpRight size={11} />
        </a>
      </div>
    </section>
  );
}
