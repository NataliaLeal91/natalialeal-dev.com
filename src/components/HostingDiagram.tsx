import { useLanguage } from '../i18n';

/** "Cómo hice esta página": Cloudflare DNS → CloudFront → private S3. Geometry from design 04; all text from content. */
export default function HostingDiagram() {
  const { t } = useLanguage();
  const { hosting } = t.work;
  const { diagram } = hosting;
  const { nodes, edges, zones } = diagram;

  return (
    <article className="diagram-card">
      <h3>{hosting.title}</h3>
      <p className="desc">{hosting.description}</p>
      <div className="diagram-frame">
        <svg width="880" height="310" viewBox="0 0 880 310" role="img" aria-labelledby="hosting-t" aria-describedby="hosting-d">
          <title id="hosting-t">{diagram.title}</title>
          <desc id="hosting-d">{diagram.description}</desc>
          <defs>
            <marker id="hosting-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="var(--edge)" />
            </marker>
            <marker id="hosting-arrow-soft" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="var(--edge-soft)" />
            </marker>
          </defs>

          {/* Zones */}
          <rect x="180" y="8" width="230" height="130" rx="14" fill="none" stroke="var(--sky-ink)" strokeOpacity="0.35" strokeDasharray="6 5" />
          <text x="196" y="28" className="zone-label" fill="var(--sky-ink)">{zones.cloudflare}</text>
          <rect x="440" y="8" width="430" height="294" rx="14" fill="none" stroke="var(--peach-ink)" strokeOpacity="0.35" strokeDasharray="6 5" />
          <text x="456" y="28" className="zone-label" fill="var(--peach-ink)">{zones.aws}</text>

          {/* Visitor */}
          <rect x="16" y="140" width="124" height="76" rx="12" fill="var(--teal)" />
          <circle cx="78" cy="160" r="10" fill="#fff" opacity="0.6" />
          <path d="M66,178 a12,9 0 0 1 24,0 z" fill="#fff" opacity="0.6" />
          <text x="78" y="195" textAnchor="middle" className="node-label">{nodes.visitor.label}</text>
          <text x="78" y="208" textAnchor="middle" className="node-sub">{nodes.visitor.sub}</text>

          {/* Cloudflare DNS */}
          <rect x="200" y="42" width="190" height="80" rx="12" fill="var(--sky)" />
          <path d="M290,54 a10,10 0 0 1 10,9 a8,8 0 0 1 -1,15 h-22 a8,8 0 0 1 -1,-15 a9,9 0 0 1 9,-9 a10,10 0 0 1 5,0 z" fill="#fff" opacity="0.7" />
          <text x="295" y="96" textAnchor="middle" className="node-label">{nodes.cloudflare.label}</text>
          <text x="295" y="110" textAnchor="middle" className="node-sub">{nodes.cloudflare.sub}</text>

          {/* Route 53 Domains */}
          <rect x="660" y="42" width="190" height="70" rx="12" fill="var(--paper-raised)" stroke="var(--line)" />
          <circle cx="755" cy="62" r="9" fill="none" stroke="var(--peach-ink)" strokeWidth="1.5" opacity="0.7" />
          <ellipse cx="755" cy="62" rx="4" ry="9" fill="none" stroke="var(--peach-ink)" strokeWidth="1.2" opacity="0.7" />
          <line x1="746" y1="62" x2="764" y2="62" stroke="var(--peach-ink)" strokeWidth="1.2" opacity="0.7" />
          <text x="755" y="88" textAnchor="middle" className="node-label">{nodes.route53.label}</text>
          <text x="755" y="102" textAnchor="middle" className="node-sub">{nodes.route53.sub}</text>
          <line x1="660" y1="77" x2="396" y2="77" stroke="var(--edge-soft)" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#hosting-arrow-soft)" />
          <text x="528" y="70" textAnchor="middle" className="edge-label">{edges.delegation}</text>

          {/* CloudFront */}
          <rect x="460" y="140" width="180" height="76" rx="12" fill="var(--lavender)" />
          <circle cx="550" cy="160" r="6" fill="#fff" opacity="0.75" />
          <circle cx="534" cy="160" r="3.5" fill="#fff" opacity="0.75" />
          <circle cx="566" cy="160" r="3.5" fill="#fff" opacity="0.75" />
          <line x1="537" y1="160" x2="544" y2="160" stroke="#fff" strokeWidth="1.5" opacity="0.75" />
          <line x1="556" y1="160" x2="563" y2="160" stroke="#fff" strokeWidth="1.5" opacity="0.75" />
          <text x="550" y="190" textAnchor="middle" className="node-label">{nodes.cloudfront.label}</text>
          <text x="550" y="204" textAnchor="middle" className="node-sub">{nodes.cloudfront.sub}</text>

          {/* S3 */}
          <rect x="690" y="140" width="160" height="76" rx="12" fill="var(--peach)" />
          <path d="M761,152 h18 l3,5 h-24 z M758,157 h24 v11 a12,5 0 0 1 -24,0 z" fill="#fff" opacity="0.75" />
          <text x="770" y="190" textAnchor="middle" className="node-label">{nodes.s3.label}</text>
          <text x="770" y="204" textAnchor="middle" className="node-sub">{nodes.s3.sub}</text>

          {/* ACM */}
          <rect x="460" y="238" width="180" height="56" rx="12" fill="var(--paper-raised)" stroke="var(--line)" />
          <rect x="493" y="258" width="14" height="11" rx="2" fill="var(--lavender-ink)" opacity="0.7" />
          <path d="M496,258 v-4 a4,4 0 0 1 8,0 v4" fill="none" stroke="var(--lavender-ink)" strokeWidth="1.6" opacity="0.7" />
          <text x="568" y="262" textAnchor="middle" className="node-label">{nodes.acm.label}</text>
          <text x="568" y="276" textAnchor="middle" className="node-sub">{nodes.acm.sub}</text>
          <line x1="550" y1="238" x2="550" y2="222" stroke="var(--edge-soft)" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#hosting-arrow-soft)" />

          {/* Step 1: DNS lookup */}
          <path d="M120,140 C120,95 150,82 194,82" fill="none" stroke="var(--edge)" strokeWidth="2" markerEnd="url(#hosting-arrow)" />
          <circle cx="128" cy="100" r="9" className="step-dot" />
          <text x="128" y="104" textAnchor="middle" className="step-num">1</text>
          <text x="96" y="80" className="edge-label">{edges.lookup}</text>

          {/* Step 2: HTTPS straight to CloudFront */}
          <line x1="140" y1="178" x2="454" y2="178" stroke="var(--edge)" strokeWidth="2" markerEnd="url(#hosting-arrow)" />
          <circle cx="232" cy="178" r="9" className="step-dot" />
          <text x="232" y="182" textAnchor="middle" className="step-num">2</text>
          <text x="345" y="170" textAnchor="middle" className="edge-label">{edges.request}</text>

          {/* Step 3: CloudFront reads the private bucket */}
          <line x1="640" y1="178" x2="684" y2="178" stroke="var(--edge)" strokeWidth="2" markerEnd="url(#hosting-arrow)" />
          <circle cx="662" cy="200" r="9" className="step-dot" />
          <text x="662" y="204" textAnchor="middle" className="step-num">3</text>
          <text x="662" y="166" textAnchor="middle" className="edge-label">{edges.read}</text>
        </svg>
      </div>
      <ol className="steps">
        {hosting.steps.map((step) => (
          <li key={step.title}>
            <b>{step.title}</b>
            {step.text}
          </li>
        ))}
      </ol>
    </article>
  );
}
