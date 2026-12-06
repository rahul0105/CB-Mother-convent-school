import Icon from "./Icons";
import SectionHeading from "./SectionHeading";
import { site, t } from "@/lib/site";

export default function Notices({ lang }) {
  return (
    <section id="notices" className="bg-ink py-20 text-cream md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow={t(site.ui.noticesEyebrow, lang)} title={t(site.ui.noticesTitle, lang)} light />
          <p className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cream/70">
            {t(site.noticesNote, lang)}
          </p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {site.notices.map((n) => (
            <li key={n.title.en} className="flex flex-col rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-sun px-3 py-1 text-xs font-bold text-plum-dark">
                <Icon name="bell" className="h-3.5 w-3.5" />
                {t(n.tag, lang)}
              </span>
              <h3 className="mt-5 text-xl font-bold">{t(n.title, lang)}</h3>
              <p className="mt-2 leading-relaxed text-cream/70">{t(n.text, lang)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
