import { useLanguage } from '../i18n';
import { links } from '../content';

export default function Footer() {
  const { t } = useLanguage();
  const channels = ['linkedin', 'github', 'email'] as const;

  return (
    <footer className="site" id="contacto">
      <span>{t.footer.location}</span>
      <nav className="links" aria-label={t.a11y.contactNav}>
        {channels.map((id) => (
          <a href={links[id]} key={id}>
            {t.social[id].label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
