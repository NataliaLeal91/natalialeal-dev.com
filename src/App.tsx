import { LanguageProvider, useLanguage } from './i18n';
import Header from './components/Header';
import Hero from './components/Hero';
import Social from './components/Social';
import HostingDiagram from './components/HostingDiagram';
import Stack from './components/Stack';
import Footer from './components/Footer';

function Page() {
  const { t } = useLanguage();
  return (
    <>
      <a className="skip-link" href="#main">
        {t.a11y.skipLink}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Social />
        <section className="diagrams" id="trabajo" aria-labelledby="diagrams-title">
          <div className="section-head">
            <h2 id="diagrams-title">{t.work.title}</h2>
          </div>
          <HostingDiagram />
        </section>
        <Stack />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  );
}
