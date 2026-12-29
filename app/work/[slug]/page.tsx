import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Contact from "../../components/sections/Contact";
import Nav from "../../components/sections/Nav";
import { projects } from "../projects";

export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found — Manoj M" };
  }

  return {
    title: `${project.title} — Manoj M`,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const storySections = [
    { label: "Challenge", value: project.story.challenge },
    { label: "Approach", value: project.story.approach },
    { label: "Outcome", value: project.story.outcome },
  ];

  return (
    <main>
      <Nav />
      <div className="mx-auto w-[min(90%,1120px)]">
        <Link
          href="/work"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] transition-colors hover:bg-card"
        >
          <ArrowLeft size={12} />
          All Work
        </Link>

        <section className="grid items-end gap-6 pb-8 pt-10 sm:grid-cols-2 sm:pb-10 sm:pt-12">
          <div>
            <div className={`mb-3 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${project.background} font-serif text-2xl font-semibold text-white`}>
              {project.title[0]}
            </div>
            <p className="label">{project.category} · {project.year}</p>
            <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">
              {project.title}
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed sm:justify-self-end sm:text-base">
            {project.summary}
          </p>
        </section>

        <div className="overflow-hidden rounded-3xl border border-line bg-ink">
          <Image
            src={project.image}
            alt={`${project.title} project artwork`}
            priority
            sizes="(min-width: 1245px) 1120px, 90vw"
            className="h-auto w-full"
          />
        </div>

        <section className="grid gap-8 py-10 sm:grid-cols-[0.55fr_1.45fr] sm:gap-10 sm:py-12">
          <aside>
            <h2 className="label border-b border-line pb-3 text-ink">
              Project details
            </h2>
            <dl>
              {project.details.map(({ label, value }) => (
                <div
                  key={label}
                  className="grid grid-cols-[72px_minmax(0,1fr)] gap-3 border-b border-line py-3"
                >
                  <dt className="label text-[9px]">{label}</dt>
                  <dd className="text-xs leading-relaxed">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <article>
            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">
              {project.headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.description}
            </p>
            <div className="mt-8 border-t border-line">
              <h3 className="pt-5 font-serif text-2xl leading-tight">
                The project story
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {storySections.map(({ label, value }) => (
                  <section
                    key={label}
                    className="rounded-2xl border border-line bg-card p-4"
                  >
                    <h4 className="label text-[9px]">{label}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {value}
                    </p>
                  </section>
                ))}
              </div>
            </div>
            {project.principles && (
              <div className="mt-8">
                <h3 className="font-serif text-2xl leading-tight">
                  A brand with care at its core
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  From customer-first solutions to operational quality,
                  Cantra’s principles frame a more thoughtful approach to care.
                </p>
                <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
                  {project.principles.map((principle, index) => (
                    <li
                      key={principle}
                      className="flex gap-3 border-t border-line py-3 text-xs leading-relaxed"
                    >
                      <span className="font-mono text-[9px] text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {principle}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        </section>

        <section className="grid items-center gap-6 border-t border-line py-8 sm:grid-cols-2 sm:py-10">
          <div>
            <p className="label">Next project</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">
              {nextProject.title}
            </h2>
          </div>
          <Link
            href={`/work/${nextProject.slug}`}
            aria-label={`View ${nextProject.title}`}
            className="group relative block overflow-hidden rounded-2xl"
          >
            <Image
              src={nextProject.image}
              alt={`Preview of ${nextProject.title}`}
              sizes="(min-width: 640px) 500px, 90vw"
              className="aspect-[1.8/1] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-card text-ink">
              <ArrowRight size={16} />
            </span>
          </Link>
        </section>
      </div>
      <Contact />
    </main>
  );
}
