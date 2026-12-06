import Logo from "./Logo";
import { site, t } from "@/lib/site";

export default function Footer({ lang }) {
  return (
    <footer className="bg-plum-dark text-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-12 text-center">
        <Logo className="h-20 w-20" />
        <p className="font-display text-2xl font-semibold">{t(site.name, lang)}</p>
        <p className="text-cream/70">{t(site.place, lang)}</p>
        <p className="font-display text-xl text-sun">{lang === "hi" ? site.motto.text : t(site.motto.meaning, "en")}</p>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-cream/60 sm:flex-row sm:justify-between">
          <p>
            © {t(site.name, lang)}, {t(site.place, lang)}
          </p>
          <p>
            {t(site.ui.builtBy, lang)}{" "}
            <a href={site.builtBy.url} className="font-semibold text-cream underline underline-offset-4">
              {site.builtBy.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
