import { Timeline } from "@/components/timeline";
import { PageHeader } from "@/components/ui";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Experience",
  description: `Where ${profile.name} has worked: ${experience.map((job) => job.company).join(", ")}.`,
  path: "/experience/",
});

export default function ExperiencePage() {
  return (
    <>
      <PageHeader emoji="💼" title="Experience">
        Where I have worked and what I did there. Select a role to see the details.
      </PageHeader>
      <div className="shell py-10">
        <div className="max-w-4xl">
          <Timeline jobs={experience} />
        </div>
      </div>
    </>
  );
}
