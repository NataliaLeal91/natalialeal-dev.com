import type { ReactNode } from 'react';
import { useLanguage } from '../i18n';
import { links } from '../content';
import { EmailIcon, GitHubIcon, LinkedInIcon } from './icons';

const CHANNELS: { id: keyof typeof links; icon: ReactNode }[] = [
  { id: 'linkedin', icon: <LinkedInIcon /> },
  { id: 'github', icon: <GitHubIcon /> },
  { id: 'email', icon: <EmailIcon /> },
];

export default function Social() {
  const { t } = useLanguage();

  return (
    <section className="social" aria-labelledby="social-title">
      <h2 id="social-title" className="social-title">
        {t.social.title}
      </h2>
      <div className="social-row">
        {CHANNELS.map(({ id, icon }) => (
          <a className="social-card" href={links[id]} key={id}>
            <span className={`icon ${id}`} aria-hidden="true">
              {icon}
            </span>
            <span className="label">
              {t.social[id].label}
              <span className="handle">{t.social[id].handle}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
