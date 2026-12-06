import Icon from "./Icons";
import SectionHeading from "./SectionHeading";
import { site, t } from "@/lib/site";

// Coloured tiles stand in for photos. Later, replace each tile with an
// <img> of the real event (put the photos in /public/gallery/).
export default function Gallery({ lang }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow={t(site.ui.galleryEyebrow, lang)} title={t(site.ui.galleryTitle, lang)} />
        <p className="rounded-full bg-sun-soft px-3 py-1 text-xs font-semibold text-plum">{t(site.galleryNote, lang)}</p>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
        {site.gallery.map((g) => (
          <li
            key={g.label.en}
            className={`relative flex aspect-[4/3] items-end overflow-hidden rounded-3xl bg-gradient-to-br p-5 text-white ${g.tone}`}
          >
            <Icon name="image" className="absolute right-5 top-5 h-8 w-8 opacity-40" />
            <span className="text-lg font-bold">{t(g.label, lang)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
