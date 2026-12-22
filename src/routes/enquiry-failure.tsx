import { createFileRoute } from '@tanstack/react-router'
import { Layout, PageHero, WA } from '../components/MarketingPage'

export const Route = createFileRoute('/enquiry-failure')({
  head: () => ({
    meta: [
      { title: 'Transmission Notice | ICON GRAPHICS' },
      {
        name: 'description',
        content:
          'There was a transmission issue submitting your form. Contact ICON GRAPHICS directly via WhatsApp or email.',
      },
      { name: 'robots', content: 'noindex, follow' },
    ],
    links: [
      { rel: 'canonical', href: 'https://icongraphics.com.ng/enquiry-failure/' },
    ],
  }),
  component: EnquiryFailurePage,
})

function EnquiryFailurePage() {
  return (
    <Layout>
      <PageHero
        label="Direct Assistance"
        title="Let’s connect directly."
        description="Your form could not be submitted automatically, but we are right here to receive your project brief."
      />
      <section className="section section-alt">
        <div className="wrap onboarding-wrap">
          <div className="form-panel">
            <span className="kicker">Alternative Channels</span>
            <h2>We’re ready to assist you.</h2>
            <p>
              Network interruptions or browser privacy settings can sometimes
              prevent form transmissions. You can message our founder directly
              on WhatsApp or email us with your project description.
            </p>
            <div className="creative-grid">
              <div className="package-card">
                <span className="kicker">Instant Messaging</span>
                <h3>WhatsApp Direct</h3>
                <p style={{ marginBottom: 20 }}>+234 808 671 4454</p>
                <WA
                  className="btn btn-primary btn-sm"
                  message="Hello Rapheal, I tried submitting the website enquiry form and would like to share my project here."
                >
                  Open WhatsApp Chat
                </WA>
              </div>
              <div className="package-card">
                <span className="kicker">Official Email</span>
                <h3>Email Studio</h3>
                <p style={{ marginBottom: 20 }}>hello@icongraphics.com.ng</p>
                <a
                  className="btn btn-secondary btn-sm"
                  href="mailto:hello@icongraphics.com.ng?subject=Project%20Enquiry%20-%20ICON%20GRAPHICS"
                >
                  Send an Email
                </a>
              </div>
            </div>
            <div className="action-row" style={{ marginTop: 32 }}>
              <a className="btn btn-secondary" href="/contact/">
                Return to Contact Form
              </a>
              <a className="text-link" href="/">
                Go to Homepage
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
