import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Contact from "../components/sections/Contact";
import Nav from "../components/sections/Nav";
import ProjectGrid from "../components/sections/ProjectGrid";

export const metadata: Metadata = {
  title: "All Work — Manoj M",
  description: "Explore selected branding, product, interface, and web design projects by Manoj M.",
};

export default function AllWorkPage() {
  return (
    <main>
      <Nav />
      <section className="mx-auto mt-10 w-[min(94%,1000px)] sm:mt-16">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] transition-colors hover:bg-card"
        >
          <ArrowLeft size={12} />
          Back to home
        </Link>
        <header className="py-10 text-center sm:py-14">
          <p className="label">(03) — Portfolio</p>
          <h1 className="mt-3 font-display text-5xl leading-tight sm:text-6xl">
            All <span className="text-accent">Work</span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted">
            Explore selected branding, product, interface, and web design projects.
            Select a project to view its details.
          </p>
        </header>
        <ProjectGrid />
        <div className="mt-10 text-center">
          <a
            href="https://www.behance.net/manomano27"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-xs transition-colors hover:border-accent hover:text-accent"
          >
            View all projects on Behance <ArrowUpRight size={14} />
          </a>
        </div>
      </section>
      <Contact />
    </main>
  );
}
