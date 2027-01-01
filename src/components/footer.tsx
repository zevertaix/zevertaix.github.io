import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { SocialLinks } from "./social-links";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-wrap items-center gap-x-6 gap-y-3 py-8 sm:flex-nowrap text-sm">
        <p className="whitespace-nowrap">
          {profile.name} <span className="px-1.5 text-muted">•</span> {new Date().getFullYear()}
        </p>
        <span aria-hidden="true" className="h-px flex-1 bg-line-strong" />
        <div className="order-last basis-full empty:hidden sm:order-none sm:basis-auto">
          <SocialLinks />
        </div>
        <a href="#top" aria-label="Back to top" className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors hover:border-fg">
          <ArrowUp aria-hidden="true" className="size-4" />
        </a>
      </div>
    </footer>
  );
}
