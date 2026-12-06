import Icon from "./Icons";
import SectionHeading from "./SectionHeading";
import { site, t } from "@/lib/site";

export default function Facilities({ lang }) {
  return (
    <section id="facilities" className="mx-auto max-w-6xl px-5 py-20 md:py-24">
      <SectionHeading eyebrow={t(site.ui.facilitiesEyebrow, lang)} title={t(site.ui.facilitiesTitle, lang)} />

      <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {site.facilities.map((f) => (
          <li
            key={f.label.en}
            className="flex flex-col items-start gap-4 rounded-2xl border border-ink/10 bg-white p-5 transition hover:border-plum/40 hover:shadow-md"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-sun-soft text-plum">
              <Icon name={f.icon} />
            </span>
            <span className="font-semibold">{t(f.label, lang)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-ink/50">{t(site.facilitiesNote, lang)}</p>
    </section>
  );
}
