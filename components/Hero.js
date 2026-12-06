import Icon from "./Icons";
import SchoolScene from "./SchoolScene";
import Logo from "./Logo";
import { site, t, whatsappLink } from "@/lib/site";

// Server Component: only shows data, no state.
export default function Hero({ lang }) {
  const { hero, stats } = site;
  const enquiry = whatsappLink(
    lang === "hi"
      ? `नमस्ते, मुझे ${t(site.name, "hi")} में प्रवेश की जानकारी चाहिए।`
      : `Hello, I would like admission details for ${t(site.name, "en")}.`
  );

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 md:grid-cols-[1.05fr_0.95fr] md:pb-20 md:pt-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-sun-soft px-3 py-1.5 text-sm font-bold text-plum">
            <span className="h-2 w-2 rounded-full bg-plum" />
            {t(hero.badge, lang)}
          </p>
          <p className="mt-6 text-base font-semibold text-ink/60">
            {t(site.name, lang)} · <span className="text-plum">{lang === "hi" ? site.motto.text : t(site.motto.meaning, "en")}</span>
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
            {t(hero.title, lang)}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{t(hero.subtitle, lang)}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={enquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-plum px-6 py-3.5 font-semibold text-white shadow-lg shadow-plum/25 transition hover:bg-plum-dark"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              {t(hero.primaryCta, lang)}
            </a>
            <a
              href={site.phoneLink}
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 font-semibold transition hover:border-ink hover:bg-white"
            >
              <Icon name="phone" className="h-5 w-5" />
              {t(hero.secondaryCta, lang)}
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-ink/70">
            {hero.highlights.map((item) => (
              <li key={item.en} className="flex items-center gap-2">
                <Icon name="check" className="h-4 w-4 text-leaf" />
                {t(item, lang)}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          <SchoolScene />
          <Logo className="absolute -left-3 -top-4 h-24 w-24 shadow-xl ring-4 ring-white sm:-left-6 sm:h-28 sm:w-28" />
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:left-8">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-sun-soft text-plum">
              <Icon name="bell" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-ink/50">{t(site.ui.admissionEyebrow, lang)}</p>
              <p className="font-semibold">{t(stats[1].value, lang)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-y border-ink/10 bg-white/70">
        <dl className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-ink/10 px-2 sm:px-5">
          {stats.map((s) => (
            <div key={s.label.en} className="flex flex-col items-center px-2 py-6 text-center">
              <dt className="text-xs font-medium text-ink/60 sm:text-sm">{t(s.label, lang)}</dt>
              <dd className="order-first font-display text-xl font-semibold text-plum sm:text-3xl">{t(s.value, lang)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
