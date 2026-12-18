import { useLanguage } from '../i18n';

export default function Hero() {
  const { t } = useLanguage();
  const { hero } = t;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div>
        <h1 id="hero-title">{hero.title}</h1>
        <p className="role">{hero.role}</p>
        {hero.paragraphs.map((paragraph) => (
          <p className="lede" key={paragraph}>
            {paragraph}
          </p>
        ))}
        <div className="ctas">
          <a className="btn primary" href={hero.cvButton.href} download>
            {hero.cvButton.label}
          </a>
          <a className="btn secondary" href={hero.contactButton.href}>
            {hero.contactButton.label}
          </a>
        </div>
      </div>
      <div className="cv-card">
        <ul className="fact-list" aria-label={t.a11y.factsLabel}>
          {hero.facts.map((fact) => (
            <li key={fact.label}>
              <span>{fact.label}</span>
              <span className="v">{fact.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
