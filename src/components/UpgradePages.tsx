import { useState } from 'react'
import { Layout, PageHero, WA, remoteImage } from './MarketingPage'
import { packages, pricingDisclaimer, founderPortraits } from '../data/site'
import {
  insights,
  insightTopics,
  insightDate,
  type Insight,
} from '../data/insights'

export function Pricing() {
  return (
    <Layout>
      <PageHero
        label="Pricing & Packages"
        title="The right scope. A considered quotation."
        description="Every project starts with the brief. Explore Basic, Standard and Premium package structures across all nine services, with quotations shaped by deliverables and timeline."
      />
      <section className="section section-alt">
        <div className="wrap">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="kicker">Built Around Your Brief</span>
              <h2>
                Clarity before <em>commitment.</em>
              </h2>
            </div>
            <p>
              NGN figures are indicative starting guides; international clients
              receive a separate USD quotation at invoicing. One-off projects
              are paid 50% upfront and 50% before final delivery.
            </p>
          </div>

          <div className="package-grid">
            {packages.map((p, i) => (
              <article className="package-card" key={p.serviceId}>
                <span className="package-num">
                  {String(i + 1).padStart(2, '0')} / Service Package
                </span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <p className="package-includes">{p.items.join(' · ')}</p>

                <div className="package-tier-list">
                  {p.tiers.map((t) => (
                    <div key={t.name} className="package-tier-row">
                      <div className="package-tier-head">
                        <strong>{t.name}</strong>
                        <span>{t.billing}</span>
                      </div>
                      <div className="package-tier-price">
                        {t.priceNgn}{' '}
                        <span className="muted" style={{ fontWeight: 400, fontSize: 12 }}>
                          · USD quoted separately
                        </span>
                      </div>
                      <p>{t.description}</p>
                    </div>
                  ))}
                </div>

                <div className="package-footer">
                  <a href={'/services/#' + p.serviceId} className="text-link">
                    Explore full scope &amp; deliverables
                  </a>
                  <WA
                    className="btn btn-primary btn-block"
                    message={`Hello ICON GRAPHICS, I would like to discuss pricing and options for ${p.title}.`}
                  >
                    Discuss This Package
                  </WA>
                </div>
              </article>
            ))}
          </div>

          <div className="info-callout" style={{ marginTop: 48 }}>
            <p>
              <strong>Pricing &amp; payment note:</strong> {pricingDisclaimer}
            </p>
            <p style={{ marginTop: 12 }}>
              One-off projects: 50% deposit before work begins and 50% before
              final delivery. Monthly services: paid in advance each month.
              Accepted methods: NGN bank transfer, USD wire or bank transfer,
              Wise and invoice payment links. Advertising spend is paid
              separately by the client.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export function InsightThumbnail({
  thumbnail,
  eager = false,
}: {
  thumbnail: Insight['thumbnail']
  title?: string
  eager?: boolean
}) {
  return (
    <div className="insight-thumb">
      <img
        src={remoteImage(thumbnail.src, 800)}
        srcSet={[480, 800, 1200]
          .map((w) => remoteImage(thumbnail.src, w) + ' ' + w + 'w')
          .join(', ')}
        sizes="(max-width: 768px) 100vw, 400px"
        alt={thumbnail.alt}
        width={800}
        height={500}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
      />
    </div>
  )
}

export function Insights() {
  const [category, setCategory] = useState('All')
  const visible = insights.filter(
    (a) => category === 'All' || a.category === category,
  )
  return (
    <Layout>
      <PageHero
        label="Insights & Knowledge Centre"
        title="Good questions. Clearer creative decisions."
        description="Practical editorial guides for planning your next brand, media or digital project. Start with the purpose, then work through the details."
      />
      <section className="section section-alt">
        <div className="wrap">
          <div className="filter-bar" aria-label="Article categories">
            {['All', ...insightTopics].map((topic) => (
              <button
                type="button"
                key={topic}
                className="filter-btn"
                aria-pressed={category === topic}
                onClick={() => setCategory(topic)}
              >
                {topic}
              </button>
            ))}
          </div>

          <div className="insight-grid">
            {visible.map((a) => (
              <article className="insight-card" key={a.slug}>
                <a href={'/insights/' + a.slug + '/'} aria-label={a.title}>
                  <InsightThumbnail thumbnail={a.thumbnail} />
                </a>
                <div className="insight-card-body">
                  <div className="meta-line">
                    <span>{a.category}</span>
                    <span className="meta-line-sep" aria-hidden="true">
                      ·
                    </span>
                    <time dateTime={a.published}>
                      {insightDate(a.published)}
                    </time>
                    <span className="meta-line-sep" aria-hidden="true">
                      ·
                    </span>
                    <span>{a.readingMinutes} min read</span>
                  </div>
                  <h2>
                    <a href={'/insights/' + a.slug + '/'}>{a.title}</a>
                  </h2>
                  <p>{a.summary}</p>
                  <a className="text-link" href={'/insights/' + a.slug + '/'}>
                    Read the guide →
                  </a>
                </div>
              </article>
            ))}
          </div>

          {!visible.length && (
            <div className="editorial-empty">
              <h2>More perspectives to come.</h2>
              <p>
                Guides on {category.toLowerCase()} will appear here as they are
                published. Explore our services or ask Rapheal about your
                project in the meantime.
              </p>
              <a href="/services/" className="btn btn-primary">
                Explore Services
              </a>
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}

export function InsightDetail({ article }: { article: Insight }) {
  return (
    <Layout>
      <PageHero
        label={article.category + ' · Editorial Guide'}
        title={article.title}
        description={article.summary}
      />
      <article className="wrap editorial-article">
        <div className="insight-author-bar">
          <div className="insight-author-info">
            <img
              src={founderPortraits.editorial}
              alt="Rapheal Adebayo"
              width={44}
              height={44}
            />
            <div>
              <strong>ICON GRAPHICS Editorial</strong>
              <span>Reviewed by Rapheal Adebayo · Creative Director</span>
            </div>
          </div>
          <div className="meta-line">
            <time dateTime={article.published}>
              {insightDate(article.published)}
            </time>
            <span className="meta-line-sep" aria-hidden="true">
              ·
            </span>
            <span>{article.readingMinutes} min read</span>
          </div>
        </div>

        <div className="insight-hero-media">
          <InsightThumbnail thumbnail={article.thumbnail} eager />
        </div>

        <div className="insight-lead-surface">
          <p>{article.content}</p>
        </div>

        {article.paragraphs?.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} style={{ marginTop: 22 }}>
            {paragraph}
          </p>
        ))}

        {article.sections?.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </section>
        ))}

        <div className="action-row" style={{ marginTop: 48 }}>
          <WA className="btn btn-primary">Discuss Your Project</WA>
          <a className="btn btn-secondary" href="/insights/">
            ← All Insights
          </a>
        </div>
      </article>
    </Layout>
  )
}

export function BusinessPolicy({ delivery = false }: { delivery?: boolean }) {
  const sections = delivery
    ? [
        [
          'Agreeing Project Delivery & Milestones',
          'Each project starts with a written scope outlining deliverables, required formats, delivery channels, approval stages and estimated schedule. A 50% deposit is due before work begins and the remaining 50% before final delivery. Monthly services are paid in advance each month. NGN bank transfer, USD wire or bank transfer, Wise and invoice payment links are accepted. Turnaround is estimated from the date all necessary brief materials are provided.',
        ],
        [
          'Client Materials, Feedback & Revisions',
          'Basic packages include 1 revision round, Standard packages include 2 rounds and Premium packages include 3 rounds within the agreed scope. Timely feedback and approvals ensure milestone momentum. Any substantial scope changes or additional features will be quoted separately before work begins.',
        ],
        [
          'Final Review & File Handover',
          'Upon client sign-off of the final revision, the remaining 50% balance becomes due. Approved deliverables (including master vector files, high-resolution media, documentation or production-ready code) are transferred immediately following receipt of the final balance.',
        ],
        [
          'Copyright & Intellectual Property',
          'Upon full and final payment, full copyright and usage rights for all final deliverables are transferred completely to the client. ICON GRAPHICS reserves the standard right to display completed project deliverables and case studies in its portfolio, marketing and promotional materials.',
        ],
        [
          'File Archiving & Retention',
          'Final project deliverables are archived securely for up to 12 months following project completion. Clients are advised to maintain backup copies of all delivered master files. Extended maintenance or ongoing retention agreements can be established separately.',
        ],
      ]
    : [
        [
          'Deposit & Booking Confirmation',
          'A 50% deposit is required to confirm a one-off project and reserve the production schedule. The remaining 50% is due before final delivery. Monthly services are paid in advance each month. Quotes and brief discussions remain non-binding until the deposit has been received and confirmed.',
        ],
        [
          'Requesting a Project Cancellation',
          'To request a project cancellation or hold, please notify Rapheal Adebayo in writing via hello@icongraphics.com.ng or the official WhatsApp channel as early as possible. Cancellation notices take effect upon written acknowledgment.',
        ],
        [
          'Refund Policy & Work Undertaken',
          'If ICON GRAPHICS cancels a project or cannot deliver an agreed part of the work, the client receives a full refund of all money paid for the undelivered work. Work already completed and delivered is handled according to the written project agreement. Client-requested cancellations are handled under the agreed scope and cancellation terms.',
        ],
        [
          'Pauses, Changes & Postponements',
          'If project circumstances change, work may be paused for up to 30 days upon mutual agreement. Resumed projects will be rescheduled based on available studio capacity without penalty, provided project requirements have not altered.',
        ],
        [
          'Governing Law',
          'All business agreements and transactions with ICON GRAPHICS are governed by and construed in accordance with the laws of the Federal Republic of Nigeria.',
        ],
      ]
  return (
    <Layout>
      <PageHero
        label="Project Policies"
        title={
          delivery ? 'Project Delivery Policy' : 'Refund & Cancellation Policy'
        }
        description="Clear terms, honest communication and mutual respect guide every ICON GRAPHICS partnership."
      />
      <article className="legal wrap">
        <p className="muted">
          Last updated: December 2026 · Official studio policy · Governed by the
          laws of the Federal Republic of Nigeria.
        </p>
        {sections.map(([title, copy]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{copy}</p>
          </section>
        ))}
        <div className="info-callout">
          <strong>Client Agreement &amp; Scope Alignment:</strong> One-off
          projects are paid 50% before work begins and 50% before final
          delivery. Monthly services are paid in advance each month. NGN bank
          transfer, USD wire or bank transfer, Wise and invoice payment links
          are accepted. If ICON GRAPHICS cannot deliver agreed work, payments
          for the undelivered work are refunded in full. Copyright transfers
          upon full payment.
        </div>
        <div className="action-row">
          <a className="btn btn-secondary" href="/contact/">
            Contact Rapheal Adebayo
          </a>
        </div>
      </article>
    </Layout>
  )
}
