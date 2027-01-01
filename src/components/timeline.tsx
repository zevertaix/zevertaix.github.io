"use client";

import { m } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { type ReactNode, useState } from "react";
import type { Job } from "@/data/experience";
import { type Editable, visible } from "@/lib/content";
import { BulletList, EditableText, Tags } from "./ui";

export function Timeline({ jobs }: { jobs: Job[] }) {
  return (
    <ol className="relative before:absolute before:top-9 before:bottom-0 before:left-[4.5px] before:w-px before:bg-line-strong">
      {jobs.map((job, index) => (
        <TimelineItem key={job.id} job={job} defaultOpen={index === 0} />
      ))}
    </ol>
  );
}

function TimelineItem({ job, defaultOpen }: { job: Job; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const panel = `${job.id}-details`;

  return (
    <li className="relative pl-8 sm:pl-12">
      <span aria-hidden="true" className="absolute top-9 left-0 size-2.5 rounded-full bg-accent ring-4 ring-ink" />
      <h2>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={panel}
          className="flex w-full items-start gap-4 py-6 text-left"
        >
          <span className="grid flex-1 gap-x-8 gap-y-2 sm:grid-cols-[1fr_auto]">
            <span>
              <span className="block text-xl font-medium tracking-tight sm:text-2xl">{job.company}</span>
              <span className="mt-1 block text-muted">{job.role}</span>
            </span>
            <span className="sm:text-right">
              <span className="block tabular-nums">{job.period}</span>
              <span className="mt-1 block text-sm text-muted">{job.note}</span>
            </span>
          </span>
          <ChevronDown aria-hidden="true" className={`mt-1 size-5 shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      </h2>
      <m.div
        id={panel}
        data-timeline-panel
        inert={!open}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <div className="space-y-8 pt-2 pb-10">
          <p className="max-w-[65ch] text-lg leading-relaxed">
            <EditableText value={job.summary} />
          </p>
          <div className="grid gap-8 md:grid-cols-2">
            <Detail title="Responsibilities" items={job.responsibilities}><BulletList items={job.responsibilities} /></Detail>
            <Detail title="Achievements" items={job.achievements}><BulletList items={job.achievements} /></Detail>
            <Detail title="Contributions" items={job.contributions}><BulletList items={job.contributions} /></Detail>
            <Detail title="Technologies" items={job.technologies}><Tags items={job.technologies} /></Detail>
          </div>
        </div>
      </m.div>
    </li>
  );
}

function Detail({ title, items, children }: { title: string; items: Editable[]; children: ReactNode }) {
  if (visible(items).length === 0) return null;
  return (
    <section>
      <h3 className="mb-3 font-medium">{title}</h3>
      {children}
    </section>
  );
}
