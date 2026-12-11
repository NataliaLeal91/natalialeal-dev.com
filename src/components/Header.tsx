import { useLanguage } from '../i18n';
import { useTheme } from '../theme';
import { LANGS } from '../content';
import { MoonIcon, SunIcon } from './icons';

export default function Header() {
  const { lang, t, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const dark = theme === 'dark';

  return (
    <header className="site">
      <div className="brand">{t.header.brand}</div>
      <div className="header-right">
        <nav className="site" aria-label={t.a11y.mainNav}>
          <ul>
            {t.header.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lang-switch" role="group" aria-label={t.a11y.languageGroup}>
          {LANGS.map((option) => (
            <button
              key={option}
              type="button"
              lang={option}
              aria-label={t.language[option].name}
              aria-pressed={lang === option}
              onClick={() => setLang(option)}
            >
              {t.language[option].short}
            </button>
          ))}
        </div>
        <button
          className="theme-toggle"
          type="button"
          aria-label={dark ? t.a11y.themeToLight : t.a11y.themeToDark}
          aria-pressed={dark}
          onClick={toggleTheme}
        >
          {dark ? <MoonIcon /> : <SunIcon />}
        </button>
      </div>
    </header>
  );
}
