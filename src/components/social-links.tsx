import { activeSocials, socialHref } from "@/data/socials";
import { SocialIcon } from "./icons";

/** Icon links for every channel that is filled in. Renders nothing until one is. */
export function SocialLinks() {
  if (activeSocials.length === 0) return null;
  return (
    <ul className="-mx-3 flex">
      {activeSocials.map((social) => (
        <li key={social.id}>
          <a
            href={socialHref(social) ?? undefined}
            aria-label={social.label}
            {...(social.id !== "email" && { target: "_blank", rel: "noopener noreferrer" })}
            className="grid size-11 place-items-center text-muted transition-colors hover:text-fg"
          >
            <SocialIcon id={social.id} />
          </a>
        </li>
      ))}
    </ul>
  );
}
