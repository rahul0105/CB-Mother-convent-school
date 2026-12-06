import Icon from "./Icons";
import SectionHeading from "./SectionHeading";
import { site, t, whatsappLink } from "@/lib/site";

export default function Contact({ lang }) {
  const { ui } = site;

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-20 md:pb-24">
      <SectionHeading eyebrow={t(ui.contactEyebrow, lang)} title={t(ui.contactTitle, lang)} />

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-ink/10 bg-white p-7">
          <Icon name="clock" className="h-7 w-7 text-plum" />
          <h3 className="mt-5 text-lg font-bold">{t(ui.timingsTitle, lang)}</h3>
          <dl className="mt-3 space-y-3">
            {site.timings.map((row) => (
              <div key={row.day.en} className="text-sm">
                <dt className="text-ink/60">{t(row.day, lang)}</dt>
                <dd className="font-semibold">{t(row.hours, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-3xl border border-ink/10 bg-white p-7">
          <Icon name="pin" className="h-7 w-7 text-plum" />
          <h3 className="mt-5 text-lg font-bold">{t(ui.addressTitle, lang)}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">{t(site.address, lang)}</p>
          <a
            href={site.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-plum"
          >
            {t(ui.mapLink, lang)} <Icon name="arrow" className="h-4 w-4" />
          </a>
        </div>

        <div className="rounded-3xl bg-plum p-7 text-white">
          <Icon name="phone" className="h-7 w-7" />
          <h3 className="mt-5 text-lg font-bold">{t(ui.callTitle, lang)}</h3>
          <a href={site.phoneLink} className="mt-3 block text-2xl font-semibold">
            {site.phoneDisplay}
          </a>
          <a
            href={whatsappLink(lang === "hi" ? "नमस्ते, मुझे स्कूल की जानकारी चाहिए।" : "Hello, I need information about the school.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-sun px-5 py-2.5 text-sm font-bold text-plum-dark"
          >
            <Icon name="whatsapp" className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
