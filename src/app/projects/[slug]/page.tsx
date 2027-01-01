import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BulletList, EditableText, Emoji, Tags, TextLink } from "@/components/ui";
import { projects } from "@/data/projects";
import { type Editable, visible } from "@/lib/content";
import { asset, pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

/** Only the projects in src/data/projects.ts exist. Every one is written to /out at build time. */
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return pageMetadata({ title: project.title, description: project.summary, path: `/projects/${slug}/` });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="shell py-8 sm:py-12">
      <TextLink href="/projects/">
        <ArrowLeft aria-hidden="true" /> All projects
      </TextLink>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
        <Emoji>{project.emoji}</Emoji>
        {project.title}
      </h1>
      <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-muted">{project.summary}</p>
      {project.status && (
        <p className="mt-5 flex items-center gap-2.5">
          <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          {project.status}
        </p>
      )}
      <Image
        src={asset(project.cover)}
        alt={project.coverAlt}
        width={1200}
        height={800}
        preload
        className="mt-10 aspect-[16/10] w-full rounded-2xl border border-line-strong object-cover sm:aspect-[2/1]"
      />

      <div className="grid gap-12 py-14 lg:grid-cols-[1fr_18rem] lg:gap-20">
        <div className="space-y-12">
          <section>
            <h2 className="mb-4 text-2xl font-medium tracking-tight">Description</h2>
            <div className="max-w-[62ch] space-y-4 text-[17px] leading-relaxed">
              {visible(project.description).map((paragraph, i) => (
                <p key={i}>
                  <EditableText value={paragraph} />
                </p>
              ))}
            </div>
          </section>
          <Detail title="Architecture" items={project.architecture} />
          <Detail title="Challenges" items={project.challenges} />
          <Detail title="Results" items={project.results} />
        </div>
        <aside className="space-y-10 lg:border-l lg:border-line-strong lg:pl-10">
          {visible(project.technologies).length > 0 && (
            <section>
              <h2 className="mb-4 font-medium">Technologies</h2>
              <Tags items={project.technologies} />
            </section>
          )}
          {visible(project.role).length > 0 && (
            <section>
              <h2 className="mb-4 font-medium">My role</h2>
              <BulletList items={project.role} />
            </section>
          )}
          {project.links.length > 0 && (
            <section>
              <h2 className="mb-4 font-medium">Links</h2>
              <ul>
                {project.links.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
                      {link.label} <ArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>

      {project.screenshots.length > 0 && (
        <section className="border-t border-line py-14">
          <h2 className="mb-6 text-2xl font-medium tracking-tight">Screenshots</h2>
          <ul className="grid gap-5 sm:grid-cols-2">
            {project.screenshots.map((shot) => (
              <li key={shot.src}>
                <Image src={asset(shot.src)} alt={shot.alt} width={shot.width} height={shot.height} className="h-auto w-full rounded-2xl border border-line-strong" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {next && next !== project && (
        <nav aria-label="Next project" className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <p className="text-muted">Next project</p>
          <TextLink href={`/projects/${next.slug}/`}>
            {next.title} <ArrowRight aria-hidden="true" />
          </TextLink>
        </nav>
      )}
    </article>
  );
}

function Detail({ title, items }: { title: string; items: Editable[] }) {
  if (visible(items).length === 0) return null;
  return (
    <section>
      <h2 className="mb-4 text-2xl font-medium tracking-tight">{title}</h2>
      <BulletList items={items} />
    </section>
  );
}
