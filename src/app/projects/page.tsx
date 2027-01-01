import { ProjectCard } from "@/components/project-card";
import { PageHeader, SectionHeading, Tags } from "@/components/ui";
import { appWork } from "@/data/app-work";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Projects",
  description: `Projects by ${profile.name}: ${projects.map((project) => project.title).join(", ")}.`,
  path: "/projects/",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader emoji="🚀" title="Projects">
        What I am building on my own, followed by the mobile apps I have worked on since 2020.
      </PageHeader>
      <ul className="shell grid gap-5 py-14 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <li key={project.slug} className="only:col-span-full">
            <ProjectCard project={project} heading="h2" />
          </li>
        ))}
      </ul>
      <section className="shell">
        <div className="border-t border-line py-14">
        <SectionHeading emoji="📱">Mobile app work</SectionHeading>
        <div className="divide-y divide-line">
          {appWork.map(({ year, apps }) => (
            <section key={year} className="grid gap-x-10 gap-y-6 py-10 first:pt-4 lg:grid-cols-[8rem_1fr]">
              <h3 className="text-2xl font-medium tracking-tight tabular-nums">{year}</h3>
              <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
                {apps.map((app) => (
                  <li key={app.title}>
                    <h4 className="text-lg leading-snug font-medium">{app.title}</h4>
                    {app.nda && <p className="mt-1 text-sm text-muted">Under NDA</p>}
                    <p className="mt-3 mb-4 max-w-[56ch] leading-relaxed">{app.description}</p>
                    <Tags items={app.technologies} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        </div>
      </section>
    </>
  );
}
