"use client";

import { useState } from "react";
import Icon from "./Icons";
import { site, t } from "@/lib/site";

export default function Faq({ lang }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="mx-auto max-w-3xl px-5 py-20 md:py-24">
      <h2 className="text-center font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {t(site.ui.faqTitle, lang)}
      </h2>

      <div className="mt-10 divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-white">
        {site.faqs.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.q.en}>
              <h3>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${index}`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-lg font-semibold"
                >
                  {t(item.q, lang)}
                  <Icon name="plus" className={`h-5 w-5 shrink-0 text-plum transition-transform ${isOpen ? "rotate-45" : ""}`} />
                </button>
              </h3>
              {isOpen && (
                <p id={`faq-${index}`} className="px-6 pb-6 leading-relaxed text-ink/70">
                  {t(item.a, lang)}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
