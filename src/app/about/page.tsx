import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Portrait } from "@/components/portrait";
import { Reveal } from "@/components/reveal";
import { BulletList, ButtonLink, EditableText, PageHeader, SectionHeading } from "@/components/ui";
import { about } from "@/data/about";
import { profile } from "@/data/profile";
import { visible } from "@/lib/content";
import { asset, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description: `${profile.name} is a ${profile.role} from Ukraine, living in ${profile.location}.`,
  path: "/about/",
});

export default function AboutPage() {
  const personal = visible(about.personalInterests);

  return (
    <>
      <PageHeader emoji="👨‍💻" title="About me">
        {about.intro}
      </PageHeader>
      <div className="shell divide-y divide-line">
        <section className="grid gap-10 py-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <SectionHeading emoji="🧭">Career background</SectionHeading>
            <div className="max-w-[62ch] space-y-5 text-[17px] leading-relaxed">
              {visible(about.career).map((paragraph, index) => (
                <p key={index}>
                  <EditableText value={paragraph} />
                </p>
              ))}
            </div>
            <ButtonLink href="/experience/" className="mt-8">
              View full experience <ArrowRight aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="mx-auto w-full max-w-[440px] self-start px-7 py-6">
            <Portrait />
          </div>
        </section>

        <section className="py-14">
          <Reveal className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <Image
              src={asset(profile.cityPhoto.src)}
              alt={profile.cityPhoto.alt}
              width={profile.cityPhoto.width}
              height={profile.cityPhoto.height}
              className="aspect-[5/2] w-full rounded-2xl border border-line-strong object-cover"
            />
            <div className="self-center">
              <SectionHeading emoji="📍">{profile.location}</SectionHeading>
              <h3 className="mb-3 font-medium">Languages</h3>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-4 text-muted">
                {profile.languages.map((language) => (
                  <li key={language.code}>
                    <span className="text-fg">{language.name}</span>
                    <span className="block text-sm">{language.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        <section className="py-14">
          <Reveal className="grid gap-12 md:grid-cols-2">
            <div>
              <SectionHeading emoji="💡">Professional interests</SectionHeading>
              <BulletList items={about.professionalInterests} />
            </div>
            {personal.length > 0 && (
              <div>
                <SectionHeading emoji="🌿">Personal interests</SectionHeading>
                <BulletList items={personal} />
              </div>
            )}
          </Reveal>
        </section>
      </div>
    </>
  );
}
