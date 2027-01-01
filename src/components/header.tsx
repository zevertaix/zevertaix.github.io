"use client";

import { ArrowDownToLine, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.slice(0, -1)));
  const pill =
    "inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm transition-colors hover:border-fg [&_svg]:size-4";
  const action = profile.cv ? (
    <a href={profile.cv} target="_blank" rel="noopener noreferrer" className={pill}>
      Download CV <ArrowDownToLine aria-hidden="true" />
    </a>
  ) : (
    <Link href="/contact/" onClick={() => setOpen(false)} className={pill}>
      Get in touch
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink">
      <div className="shell flex h-[72px] items-center justify-between gap-6">
        <Link href="/" onClick={() => setOpen(false)} aria-label={`${profile.name}, home`} className="flex min-h-11 items-center gap-1.5 text-xl font-semibold tracking-tight">
          {profile.name}
          <span aria-hidden="true" className="mt-1.5 size-1.5 rounded-full bg-accent" />
        </Link>

        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full gap-7">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className="relative flex h-full items-center text-sm text-muted transition-colors hover:text-fg aria-[current=page]:text-fg aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-0 aria-[current=page]:after:bottom-4 aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-accent"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">{action}</div>

        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2.5 grid size-11 place-items-center lg:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line lg:hidden">
        <ul className="shell py-4">
          {navigation.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-current={isActive(href) ? "page" : undefined}
                className="flex min-h-12 items-center justify-between text-lg text-muted aria-[current=page]:text-fg aria-[current=page]:after:size-1.5 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-accent"
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="pt-4">{action}</li>
        </ul>
      </nav>
    </header>
  );
}
