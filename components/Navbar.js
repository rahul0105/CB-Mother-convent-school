"use client";
// Client Component: needs useState to open/close the mobile menu.

import { useState } from "react";
import Link from "next/link";
import Icon from "./Icons";
import Logo from "./Logo";
import { site, t } from "@/lib/site";

export default function Navbar({ lang }) {
  const [open, setOpen] = useState(false);
  const otherLangHref = lang === "en" ? "/hi" : "/";

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <Logo className="h-11 w-11 shrink-0" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-lg font-semibold">{t(site.shortName, lang)}</span>
            <span className="block text-xs text-ink/60">{t(site.place, lang)}</span>
          </span>
        </a>

        <ul className="hidden items-center gap-6 text-sm font-semibold lg:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-ink/70 transition hover:text-plum">
                {t(item.label, lang)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href={otherLangHref}
            className="rounded-full border border-ink/20 px-3 py-2 text-sm font-semibold transition hover:border-plum hover:text-plum"
          >
            {t(site.ui.switchLang, lang)}
          </Link>
          <a
            href="#admission"
            className="hidden rounded-full bg-plum px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-plum-dark sm:inline-flex"
          >
            {t(site.hero.primaryCta, lang)}
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-lg lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </nav>

      {open && (
        <ul className="space-y-1 border-t border-ink/10 px-5 pb-5 pt-2 lg:hidden">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 font-semibold hover:bg-sun-soft"
              >
                {t(item.label, lang)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
