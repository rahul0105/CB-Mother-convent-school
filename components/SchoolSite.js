import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Classes from "./Classes";
import Facilities from "./Facilities";
import Notices from "./Notices";
import Gallery from "./Gallery";
import Admission from "./Admission";
import Faq from "./Faq";
import Contact from "./Contact";
import Footer from "./Footer";
import { site, t } from "@/lib/site";

// Puts the whole page together. "lang" is "en" or "hi" and is passed
// down so every section shows the right language.
export default function SchoolSite({ lang }) {
  return (
    <div lang={lang}>
      <div className="bg-plum-dark px-5 py-2 text-center text-xs text-cream/85">
        {t(site.ui.demo, lang)}
      </div>
      <Navbar lang={lang} />
      <main>
        <Hero lang={lang} />
        <About lang={lang} />
        <Classes lang={lang} />
        <Facilities lang={lang} />
        <Notices lang={lang} />
        <Gallery lang={lang} />
        <Admission lang={lang} />
        <Faq lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
