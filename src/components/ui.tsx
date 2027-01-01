import Link from "next/link";
import type { ReactNode } from "react";
import { type Editable, visible } from "@/lib/content";

const buttonStyles = {
  primary: "bg-accent text-ink font-medium hover:bg-fg",
  outline: "border border-line-strong text-fg hover:border-fg",
  accent: "border border-accent text-accent hover:bg-accent hover:text-ink",
};

export function ButtonLink(props: { href: string; variant?: keyof typeof buttonStyles; className?: string; children: ReactNode }) {
  const { href, variant = "outline", className = "", children } = props;
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-[15px] transition-colors [&_svg]:size-4 ${buttonStyles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-2 text-[15px] whitespace-nowrap underline-offset-4 hover:underline [&_svg]:size-4"
    >
      {children}
    </Link>
  );
}

export function Emoji({ children }: { children: string }) {
  return (
    <span aria-hidden="true" className="mr-[0.45em] inline-block w-[1.3em] text-[0.85em] leading-none whitespace-nowrap">
      {children}
    </span>
  );
}

export function SectionHeading({ emoji, children, action }: { emoji: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-6 flex min-h-11 flex-wrap items-center justify-between gap-x-6">
      <h2 className="text-2xl font-medium tracking-tight sm:text-[28px]">
        <Emoji>{emoji}</Emoji>
        {children}
      </h2>
      {action}
    </div>
  );
}

export function PageHeader({ emoji, title, children }: { emoji: string; title: string; children?: ReactNode }) {
  return (
    <div className="relative border-b border-line">
      <div aria-hidden="true" className="dots absolute inset-y-6 right-0 hidden w-1/3 opacity-60 md:block" />
      <div className="shell relative py-14 sm:py-20">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
          <Emoji>{emoji}</Emoji>
          {title}
        </h1>
        {children && <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">{children}</p>}
      </div>
    </div>
  );
}

export function EditableText({ value }: { value: Editable }) {
  return typeof value === "string" ? value : <span className="todo">{value.todo}</span>;
}

export function Tags({ items }: { items: Editable[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {visible(items).map((item) => {
        const written = typeof item === "string";
        return (
          <li
            key={written ? item : item.todo}
            className={`rounded-full border px-3.5 py-1.5 text-sm ${written ? "border-line-strong bg-panel" : "border-dashed border-line-strong text-muted"}`}
          >
            {written ? item : item.todo}
          </li>
        );
      })}
    </ul>
  );
}

export function BulletList({ items }: { items: Editable[] }) {
  return (
    <ul className="space-y-2.5">
      {visible(items).map((item) => (
        <li key={typeof item === "string" ? item : item.todo} className="flex gap-3 leading-relaxed">
          <span aria-hidden="true" className="mt-[0.7em] size-1 shrink-0 rounded-full bg-muted" />
          <span>
            <EditableText value={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}
