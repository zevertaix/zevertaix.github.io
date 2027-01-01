import { ArrowUpRight, Award } from "lucide-react";
import Image from "next/image";
import { PageHeader, SectionHeading } from "@/components/ui";
import { certificatePlaceholders, certificates, education } from "@/data/certificates";
import { profile } from "@/data/profile";
import { asset, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Education & Certificates",
  description: `${profile.name}'s university degrees and professional certificates.`,
  path: "/certificates/",
});

export default function CertificatesPage() {
  const showGallery = certificates.length > 0 || profile.showPlaceholders;

  return (
    <>
      <PageHeader emoji="🎓" title="Education & certificates" />
      <div className="shell divide-y divide-line">
        <section className="py-14">
          <SectionHeading emoji="🏛️">Education</SectionHeading>
          <ul className="grid gap-5 md:grid-cols-2">
            {education.map((item) => (
              <li key={item.school} className="flex flex-col rounded-2xl border border-line-strong bg-panel p-6 sm:p-8">
                <p className="text-sm text-muted tabular-nums">{item.period}</p>
                <h3 className="mt-6 text-xl leading-snug font-medium tracking-tight sm:text-2xl">{item.school}</h3>
                <p className="mt-3">{item.degree}</p>
                <p className="text-muted">{item.field}</p>
              </li>
            ))}
          </ul>
        </section>

        {showGallery && (
          <section className="py-14">
            <SectionHeading emoji="📜">Certificates</SectionHeading>
            <ul className="grid gap-5 md:grid-cols-2">
              {certificates.map((certificate) => (
                <li key={`${certificate.issuer}-${certificate.title}`} className="flex flex-col overflow-hidden rounded-2xl border border-line-strong bg-panel">
                  {certificate.image ? (
                    <Image src={asset(certificate.image)} alt={`${certificate.title} certificate`} width={1252} height={662} className="aspect-[1252/662] w-full border-b border-line object-cover brightness-90 grayscale" />
                  ) : (
                    <div className="dots grid aspect-[1252/662] place-items-center border-b border-line text-muted">
                      <Award aria-hidden="true" className="size-8" strokeWidth={1.5} />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg leading-snug font-medium">{certificate.title}</h3>
                    <p className="mt-1 mb-3 text-[15px] text-muted">
                      {certificate.issuer} • {certificate.date}
                    </p>
                    {certificate.verifyUrl && (
                      <a href={certificate.verifyUrl} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center gap-2 self-start text-[15px] underline-offset-4 hover:underline">
                        Verify certificate<span className="sr-only">: {certificate.title}</span> <ArrowUpRight aria-hidden="true" className="size-4" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
              {certificates.length === 0 &&
                Array.from({ length: certificatePlaceholders }, (_, i) => (
                  <li key={i} className="rounded-2xl border border-dashed border-line-strong text-muted">
                    <div className="dots grid aspect-[1252/662] place-items-center border-b border-dashed border-line-strong">
                      <Award aria-hidden="true" className="size-8" strokeWidth={1.5} />
                    </div>
                    <div className="space-y-1 p-6">
                      <h3 className="text-lg">Certificate title</h3>
                      <p className="text-[15px]">Issuing organization, date</p>
                      <p className="text-[15px]">Verification link</p>
                    </div>
                  </li>
                ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
