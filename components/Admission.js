import Icon from "./Icons";
import SectionHeading from "./SectionHeading";
import AdmissionForm from "./AdmissionForm";
import { site, t } from "@/lib/site";

export default function Admission({ lang }) {
  const { admission, ui } = site;

  return (
    <section id="admission" className="bg-sun-soft/70 py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <SectionHeading eyebrow={t(ui.admissionEyebrow, lang)} title={t(ui.admissionTitle, lang)} />

          <ol className="mt-10 space-y-4">
            {admission.steps.map((step, i) => (
              <li key={step.en} className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-plum font-display text-lg font-semibold text-white">
                  {i + 1}
                </span>
                <span className="text-lg font-semibold">{t(step, lang)}</span>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-3xl bg-white p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <Icon name="doc" className="h-5 w-5 text-plum" />
              {t(ui.documentsTitle, lang)}
            </h3>
            <ul className="mt-4 space-y-2">
              {admission.documents.map((d) => (
                <li key={d.en} className="flex items-start gap-2 text-ink/75">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-leaf" />
                  {t(d, lang)}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-ink/50">{t(admission.documentsNote, lang)}</p>
          </div>
        </div>

        <AdmissionForm lang={lang} />
      </div>
    </section>
  );
}
