import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { asset } from "@/lib/site";

export function ProjectCard({ project, heading: Heading = "h3" }: { project: Project; heading?: "h2" | "h3" }) {
  return (
    <Link
      href={`/projects/${project.slug}/`}
      className="group relative flex h-full min-h-48 overflow-hidden rounded-2xl border border-line-strong bg-panel transition-colors hover:border-muted"
    >
      <div className="flex w-[58%] flex-col p-5">
        <span aria-hidden="true" className="mb-5 grid size-11 place-items-center rounded-xl border border-line-strong bg-ink text-xl">
          {project.emoji}
        </span>
        <Heading className="text-lg leading-snug font-medium tracking-tight">{project.title}</Heading>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.summary}</p>
        {project.status && (
          <p className="mt-auto flex items-center gap-2 pt-5 text-sm">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            {project.status}
          </p>
        )}
      </div>
      <div className="absolute inset-y-0 right-0 w-[42%] border-l border-line">
        <Image src={asset(project.cover)} alt="" width={1200} height={800} className="size-full object-cover" />
      </div>
      <span className="absolute right-4 bottom-4 grid size-9 place-items-center rounded-full bg-ink transition-colors group-hover:bg-accent group-hover:text-ink">
        <ArrowRight aria-hidden="true" className="size-4" />
      </span>
    </Link>
  );
}
