import { ArrowDown, ArrowRight, Briefcase, Globe, MapPin, Rocket, Trophy, Users } from "lucide-react";
import Image from "next/image";
import { Portrait } from "@/components/portrait";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SocialLinks } from "@/components/social-links";
import { ButtonLink, Emoji, SectionHeading, Tags, TextLink } from "@/components/ui";
import { about } from "@/data/about";
import { certificates, education } from "@/data/certificates";
import { experience } from "@/data/experience";
import { profile, type StatIcon } from "@/data/profile";
import { projects } from "@/data/projects";
import { featuredSkills } from "@/data/skills";
import { asset } from "@/lib/site";

const statIcons: Record<StatIcon, typeof Briefcase> = { briefcase: Briefcase, users: Users, rocket: Rocket, trophy: Trophy };

/** Latest certificates, or the degrees while there are none. */
const highlights =
  certificates.length > 0
    ? certificates.slice(0, 3).map(({ title, issuer, date }) => ({ title, detail: issuer, date }))
    : education.map(({ school, degree, field, period }) => ({ title: school, detail: `${degree}, ${field}`, date: period }));

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="dots absolute top-0 left-0 h-[440px] w-4/5 opacity-50 md:h-full md:w-1/2" />
        <div aria-hidden="true" className="dots absolute top-24 right-6 hidden h-36 w-28 lg:block" />
        <div className="shell relative grid items-center md:grid-cols-[1.15fr_1fr]">
          <div className="self-center py-12 sm:py-16">
            <h1>
              <span className="block text-2xl text-muted sm:text-3xl">
                <span aria-hidden="true" className="mr-2.5">👋</span>Hello, I&apos;m{" "}
              </span>
              <span className="mt-1 block text-[clamp(3.5rem,17vw,6.5rem)] md:text-[clamp(4.25rem,8.6vw,7.25rem)] leading-none font-semibold tracking-[-0.045em]">
                {profile.name}
                <span className="text-accent">.</span>
              </span>
            </h1>
            <p className="mt-4 max-w-[20ch] text-[clamp(1.6rem,3.2vw,2.5rem)] leading-tight tracking-tight text-muted">{profile.role}</p>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed">{profile.tagline}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <ButtonLink href="/projects/" variant="primary" className="min-h-13 px-8">
                Explore my work <ArrowRight aria-hidden="true" />
              </ButtonLink>
              <TextLink href="#about">
                About me <ArrowDown aria-hidden="true" />
              </TextLink>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[488px] px-7 pb-14 md:py-14">
            {profile.availability.open && (
              <p className="mx-auto mb-10 flex w-fit items-center gap-2.5 rounded-full border border-line-strong bg-ink px-4 py-2 text-[13px]">
                <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                {profile.availability.label}
              </p>
            )}
            <Portrait preload />
          </div>
        </div>
      </section>

      <section aria-label="In numbers" className="border-y border-line">
        <dl className="shell grid grid-cols-2 gap-y-8 py-8 lg:grid-cols-4">
          {profile.stats.map(({ icon, value, label }) => {
            const Icon = statIcons[icon];
            return (
              <div key={label} className="flex items-start gap-3 sm:items-center border-line-strong pr-3 even:border-l even:pl-4 sm:gap-5 sm:even:pl-8 lg:not-first:border-l lg:not-first:pl-8">
                <Icon aria-hidden="true" strokeWidth={1.5} className="hidden size-7 shrink-0 text-muted sm:block" />
                <div className="flex flex-col-reverse">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="text-2xl font-medium tracking-tight">{value}</dd>
                </div>
              </div>
            );
          })}
        </dl>
      </section>

      <div className="shell divide-y divide-line">
        <section id="about" className="py-14 sm:py-16">
          <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-0">
            <div className="lg:border-r lg:border-line-strong lg:pr-12">
              <SectionHeading emoji="👨‍💻">About Me</SectionHeading>
              <p className="max-w-[56ch] text-[17px] leading-relaxed">{about.intro}</p>
              <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-muted">
                <li className="flex items-center gap-2.5">
                  <MapPin aria-hidden="true" className="size-4" /> {profile.location}
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe aria-hidden="true" className="size-4" />
                  <span className="sr-only">Languages: </span>
                  {profile.languages.map((language) => language.code).join(" / ")}
                </li>
              </ul>
              <div className="mt-4">
                <TextLink href="/about/">
                  More about me <ArrowRight aria-hidden="true" />
                </TextLink>
              </div>
            </div>
            <Image
              src={asset(profile.cityPhoto.src)}
              alt={profile.cityPhoto.alt}
              width={profile.cityPhoto.width}
              height={profile.cityPhoto.height}
              className="aspect-[5/2] w-full rounded-2xl border border-line-strong object-cover lg:ml-12 lg:w-[calc(100%-3rem)]"
            />
          </Reveal>
        </section>

        <section className="py-14 sm:py-16">
          <Reveal className="grid gap-12 lg:grid-cols-[1.7fr_1fr]">
            <div>
              <SectionHeading emoji="💼">Experience</SectionHeading>
              <ol className="relative space-y-7 before:absolute before:top-2 before:bottom-0 before:left-[4.5px] before:w-px before:bg-line-strong">
                {experience.map((job) => (
                  <li key={job.id} className="relative grid gap-x-8 gap-y-2 pl-9 sm:grid-cols-[1fr_auto]">
                    <span aria-hidden="true" className="absolute top-2 left-0 size-2.5 rounded-full bg-accent ring-4 ring-ink" />
                    <div>
                      <h3 className="text-lg leading-snug font-medium">{job.company}</h3>
                      <p className="mt-0.5 text-[15px] text-muted">{job.role}</p>
                    </div>
                    <div className="sm:text-right">
                      <p className="leading-snug tabular-nums">{job.period}</p>
                      <p className="mt-0.5 text-[15px] text-muted">{job.note}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <ButtonLink href="/experience/" className="mt-8 ml-9">
                View full experience <ArrowRight aria-hidden="true" />
              </ButtonLink>
            </div>
            <div aria-hidden="true" className="dots hidden lg:block" />
          </Reveal>
        </section>

        <section className="py-14 sm:py-16">
          <SectionHeading
            emoji="🚀"
            action={
              <TextLink href="/projects/">
                View all projects <ArrowRight aria-hidden="true" />
              </TextLink>
            }
          >
            My Projects
          </SectionHeading>
          <Reveal>
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.slice(0, 3).map((project) => (
                <li key={project.slug} className="only:col-span-full">
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section className="py-14 sm:py-16">
          <Reveal className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1fr_1.15fr_0.85fr] lg:gap-0">
            <div className="lg:pr-10">
              <SectionHeading emoji="🛠️">Skills</SectionHeading>
              <Tags items={featuredSkills} />
              <div className="mt-4">
                <TextLink href="/skills/">
                  View all skills <ArrowRight aria-hidden="true" />
                </TextLink>
              </div>
            </div>
            <div className="lg:border-x lg:border-line-strong lg:px-10">
              <SectionHeading emoji="🎓">{certificates.length > 0 ? "Certificates" : "Education"}</SectionHeading>
              <ul className="space-y-5">
                {highlights.map((item) => (
                  <li key={item.title}>
                    <h3 className="leading-snug font-medium">{item.title}</h3>
                    <p className="mt-1 text-[15px] text-muted">{item.detail}</p>
                    <p className="text-[15px] text-muted tabular-nums">{item.date}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <TextLink href="/certificates/">
                  Education and certificates <ArrowRight aria-hidden="true" />
                </TextLink>
              </div>
            </div>
            <div className="md:col-span-2 lg:col-span-1 lg:pl-10">
              <SectionHeading emoji="📬">Contact</SectionHeading>
              <p className="font-medium">Let&apos;s connect!</p>
              <p className="mt-1.5 mb-4 max-w-[40ch] leading-relaxed text-muted">
                Feel free to reach out for collaboration or just to say hi. <span aria-hidden="true">👋</span>
              </p>
              <SocialLinks />
              <ButtonLink href="/contact/" variant="accent" className="mt-3 w-full sm:w-auto lg:w-full">
                Get in touch <ArrowRight aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
