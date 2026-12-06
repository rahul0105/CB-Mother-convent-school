import Icon from "./Icons";
import SectionHeading from "./SectionHeading";
import { site, t } from "@/lib/site";

export default function Classes({ lang }) {
  return (
    <section id="classes" className="bg-sun-soft/60 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={t(site.ui.classesEyebrow, lang)} title={t(site.ui.classesTitle, lang)} />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {site.classes.map((c, index) => (
            <article key={c.title.en} className="flex flex-col rounded-3xl bg-white p-7 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-plum text-cream">
                  <Icon name={c.icon} />
                </span>
                <span className="font-display text-4xl font-semibold text-sun-dark">0{index + 1}</span>
              </div>
              <h3 className="mt-6 text-2xl font-bold">{t(c.title, lang)}</h3>
              <p className="mt-1 font-semibold text-plum">{t(c.grades, lang)}</p>
              <p className="mt-4 leading-relaxed text-ink/70">{t(c.text, lang)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
