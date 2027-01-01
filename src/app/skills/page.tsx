import { Emoji, PageHeader, Tags } from "@/components/ui";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { visible } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Skills",
  description: `The languages, frameworks and tools ${profile.name} works with, from React Native and TypeScript to Detox.`,
  path: "/skills/",
});

export default function SkillsPage() {
  return (
    <>
      <PageHeader emoji="🛠️" title="Skills">
        The languages, frameworks and tools I work with.
      </PageHeader>
      <div className="shell divide-y divide-line py-6">
        {skillGroups
          .filter((group) => visible(group.skills).length > 0)
          .map((group) => (
            <section key={group.title} className="grid gap-x-10 gap-y-4 py-8 md:grid-cols-[20rem_1fr] md:items-center">
              <h2 className="text-xl font-medium tracking-tight">
                <Emoji>{group.emoji}</Emoji>
                {group.title}
              </h2>
              <Tags items={group.skills} />
            </section>
          ))}
      </div>
    </>
  );
}
