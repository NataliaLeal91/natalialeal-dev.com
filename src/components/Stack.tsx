import { useLanguage } from '../i18n';

export default function Stack() {
  const { t } = useLanguage();

  return (
    <section className="stack" id="stack" aria-labelledby="stack-title">
      <div className="section-head">
        <h2 id="stack-title">{t.stack.title}</h2>
      </div>
      <div className="stack-groups">
        {t.stack.groups.map((group) => (
          <div className="stack-group" key={group.title}>
            <h3>{group.title}</h3>
            <div className="pill-row">
              {group.items.map((item) => (
                <span className="pill" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
