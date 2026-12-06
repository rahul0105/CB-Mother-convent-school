import Icon from "./Icons";
import SectionHeading from "./SectionHeading";
import { site, t } from "@/lib/site";

export default function About({ lang }) {
  const { about, principal, ui } = site;

  return (
    <section id="about" className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:py-24">
      <div>
        <SectionHeading eyebrow={t(ui.aboutEyebrow, lang)} title={t(about.title, lang)} />
        <p className="mt-6 text-lg leading-relaxed text-ink/75">{t(about.text, lang)}</p>
        <ul className="mt-6 space-y-3">
          {about.points.map((p) => (
            <li key={p.en} className="flex items-start gap-3">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sun-soft text-plum">
                <Icon name="check" className="h-4 w-4" />
              </span>
              {t(p, lang)}
            </li>
          ))}
        </ul>
      </div>

      <figure className="relative flex flex-col rounded-[2rem] bg-plum p-8 text-cream shadow-xl shadow-plum/20 sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-sun">{t(ui.principalEyebrow, lang)}</p>
        <span className="mt-4 font-display text-7xl leading-none text-sun">&ldquo;</span>
        <blockquote className="flex-1 text-xl leading-relaxed">{t(principal.message, lang)}</blockquote>
        <figcaption className="mt-8 flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-sun font-display text-xl font-semibold text-plum-dark">
            {principal.initials}
          </span>
          <span>
            <span className="block font-bold">{t(principal.name, lang)}</span>
            <span className="block text-sm text-cream/70">
              {t(principal.role, lang)}, {t(site.name, lang)}
            </span>
          </span>
        </figcaption>
        <p className="mt-6 rounded-lg bg-white/10 px-3 py-2 text-xs text-cream/75">{t(principal.note, lang)}</p>
      </figure>
    </section>
  );
}
