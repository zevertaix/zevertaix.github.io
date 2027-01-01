import { ArrowRight } from "lucide-react";
import { ButtonLink, PageHeader } from "@/components/ui";

/** Exported as /out/404.html, which GitHub Pages serves for unknown addresses. */
export default function NotFound() {
  return (
    <>
      <PageHeader emoji="🧭" title="Page not found">
        This address doesn&apos;t match any page here. It may have moved, or the link may have a typo.
      </PageHeader>
      <div className="shell py-10">
        <ButtonLink href="/" variant="primary">
          Go to the homepage <ArrowRight aria-hidden="true" />
        </ButtonLink>
      </div>
    </>
  );
}
