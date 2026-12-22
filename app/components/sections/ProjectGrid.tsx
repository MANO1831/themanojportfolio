import Image from "next/image";
import Link from "next/link";
import { Eye } from "lucide-react";
import { projects } from "../../work/projects";

export default function ProjectGrid() {
  return (
    <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2">
      {projects.map((project) => (
        <Link
          key={project.slug}
          href={`/work/${project.slug}`}
          className="group block text-center"
          aria-label={`View ${project.title} project`}
        >
          <div className={`relative aspect-[1.35/1] overflow-hidden rounded-xl bg-gradient-to-br ${project.background}`}>
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(min-width:640px) 420px, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-lg bg-white/20 text-white backdrop-blur">
              <Eye size={14} />
            </span>
          </div>
          <h3 className="mt-3 font-serif text-xl">{project.title}</h3>
          <p className="label mt-1">{project.category} · {project.year}</p>
        </Link>
      ))}
    </div>
  );
}
