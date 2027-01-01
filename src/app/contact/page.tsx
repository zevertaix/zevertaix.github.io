import { ArrowUpRight, MapPin } from "lucide-react";
import { SocialIcon } from "@/components/icons";
import { PageHeader } from "@/components/ui";
import { profile } from "@/data/profile";
import { socialHref, socials } from "@/data/socials";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Get in touch with ${profile.name} by email, LinkedIn or GitHub.`,
  path: "/contact/",
});

export default function ContactPage() {
  const rows = socials.filter((social) => social.value || profile.showPlaceholders);

  return (
    <>
      <PageHeader emoji="📬" title="Contact">
        Let&apos;s connect! Feel free to reach out for collaboration or just to say hi.
      </PageHeader>
      <div className="shell grid gap-12 py-14 lg:grid-cols-[1fr_18rem] lg:gap-20">
        <ul className="divide-y divide-line border-y border-line">
          {rows.map((social) => {
            const href = socialHref(social);
            const content = (
              <>
                <SocialIcon id={social.id} className="size-6 shrink-0" />
                <span className="min-w-0 flex-1 sm:grid sm:grid-cols-[9rem_1fr] sm:items-baseline">
                  <span className="block text-xl font-medium tracking-tight">{social.label}</span>
                  <span className="block text-muted [overflow-wrap:anywhere]">
                    {social.value ? social.value.replace(/^https?:\/\/(www\.)?|\/$/g, "") : <span className="todo">To add in src/data/socials.ts</span>}
                  </span>
                </span>
              </>
            );
            return (
              <li key={social.id}>
                {href ? (
                  <a
                    href={href}
                    {...(social.id !== "email" && { target: "_blank", rel: "noopener noreferrer" })}
                    className="group flex items-center gap-5 py-6"
                  >
                    {content}
                    <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-muted transition-colors group-hover:text-accent" />
                  </a>
                ) : (
                  <div className="flex items-center gap-5 py-6 text-muted">{content}</div>
                )}
              </li>
            );
          })}
        </ul>
        <aside className="space-y-6 text-[15px] lg:border-l lg:border-line-strong lg:pl-10">
          {profile.availability.open && (
            <p className="flex items-center gap-3">
              <span aria-hidden="true" className="mx-1 size-2 rounded-full bg-accent" />
              {profile.availability.label}
            </p>
          )}
          <p className="flex items-center gap-3">
            <MapPin aria-hidden="true" className="size-4 text-muted" /> {profile.location}
          </p>
          <p className="leading-relaxed text-muted">I speak {new Intl.ListFormat("en").format(profile.languages.map((language) => language.name))}.</p>
        </aside>
      </div>
    </>
  );
}
