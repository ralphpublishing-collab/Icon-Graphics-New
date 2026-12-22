import { createFileRoute } from '@tanstack/react-router'
import { Layout, PageHero, WA } from '../components/MarketingPage'

export const Route = createFileRoute('/enquiry-success')({
  head: () => ({
    meta: [
      { title: 'Enquiry Received | ICON GRAPHICS' },
      {
        name: 'description',
        content:
          'Thank you for submitting your creative project enquiry to ICON GRAPHICS. Rapheal Adebayo will review your requirements and respond within 24 hours.',
      },
      { name: 'robots', content: 'noindex, follow' },
    ],
    links: [
      { rel: 'canonical', href: 'https://icongraphics.com.ng/enquiry-success/' },
    ],
  }),
  component: EnquirySuccessPage,
})

const NEXT_STEPS = [
  [
    '01',
    'Personal Review by Rapheal Adebayo',
    'Our Founder & Creative Director will review your objectives, deliverables, and timeline to prepare a tailored scope.',
  ],
  [
    '02',
    'Response Within 24 Hours',
    'We will follow up via your preferred contact channel (WhatsApp or Email) with clarifying questions or an initial quotation.',
  ],
  [
    '03',
    'Collaboration & Agreement',
    'Once scope and pricing are agreed, work commences with an initial 50% deposit and scheduled milestones.',
  ],
]

function EnquirySuccessPage() {
  return (
    <Layout>
      <PageHero
        label="Enquiry Confirmation"
        title="We’ve received your enquiry."
        description="Thank you for sharing your project details with ICON GRAPHICS. Your message has been routed directly to our founder and creative team."
      />
      <section className="section section-alt">
        <div className="wrap onboarding-wrap">
          <div className="form-panel">
            <span className="kicker">Confirmed</span>
            <h2>What happens next?</h2>
            <div className="process-steps-grid" style={{ gridTemplateColumns: '1fr', marginTop: 24 }}>
              {NEXT_STEPS.map(([num, heading, body]) => (
                <article key={num} className="process-step-item">
                  <span className="process-step-num">{num}</span>
                  <div>
                    <h3>{heading}</h3>
                    <p>{body}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="action-row" style={{ marginTop: 32 }}>
              <WA
                className="btn btn-primary"
                message="Hello Rapheal, I just submitted an enquiry on the ICON GRAPHICS website and wanted to say hello."
              >
                Chat on WhatsApp
              </WA>
              <a className="btn btn-secondary" href="/">
                Return to Homepage
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
