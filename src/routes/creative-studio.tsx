import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Layout, PageHero } from '../components/MarketingPage'
import { EnquiryForm } from '../components/EnquiryForm'

function CreativeStudio() {
  const [goal, setGoal] = useState('Launch a new business')
  const [industry, setIndustry] = useState('Fashion & beauty')
  const [audience, setAudience] = useState('Everyday consumers')
  const [campaign, setCampaign] = useState<{
    campaign_title?: string
    objective?: string
    ideas?: {
      title: string
      concept: string
      format: string
      call_to_action: string
    }[]
    recommended_sequence?: string[]
  } | null>(null)
  const [campaignLoading, setCampaignLoading] = useState(false)
  const [campaignError, setCampaignError] = useState('')
  const [match, setMatch] = useState<{
    service?: string
    rationale?: string
    next_step?: string
  } | null>(null)
  const [matchLoading, setMatchLoading] = useState(false)
  const [matchError, setMatchError] = useState('')

  async function generateMatch() {
    setMatchLoading(true)
    setMatchError('')
    try {
      const response = await fetch(
        'https://studio-ai.icongraphics.com.ng/api/match',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ goal }),
          signal: AbortSignal.timeout(30000),
        },
      )
      const payload = (await response.json()) as {
        ok?: boolean
        result?: { service?: string; rationale?: string; next_step?: string }
        error?: string
      }
      if (!response.ok || !payload.ok || !payload.result) {
        throw new Error(
          payload.error || 'The service guide is temporarily unavailable.',
        )
      }
      setMatch(payload.result)
    } catch (error) {
      setMatchError(
        error instanceof Error
          ? error.message
          : 'Unable to generate guidance. Please try again.',
      )
    } finally {
      setMatchLoading(false)
    }
  }

  async function generateCampaign() {
    setCampaignLoading(true)
    setCampaignError('')
    setCampaign(null)
    try {
      const response = await fetch(
        'https://studio-ai.icongraphics.com.ng/api/campaign',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ industry, audience }),
          signal: AbortSignal.timeout(45000),
        },
      )
      const payload = (await response.json()) as {
        ok?: boolean
        result?: {
          campaign_title?: string
          objective?: string
          ideas?: {
            title: string
            concept: string
            format: string
            call_to_action: string
          }[]
          recommended_sequence?: string[]
        }
        error?: string
      }
      if (!response.ok || !payload.ok || !payload.result?.ideas?.length) {
        throw new Error(
          payload.error || 'The campaign generator is temporarily unavailable.',
        )
      }
      setCampaign(payload.result)
    } catch (error) {
      setCampaignError(
        error instanceof Error
          ? error.message
          : 'Unable to generate campaign ideas. Please try again.',
      )
    } finally {
      setCampaignLoading(false)
    }
  }

  const campaignStarterNotes = campaign
    ? [
        campaign.campaign_title,
        campaign.objective,
        ...(campaign.ideas || []).map(
          (idea, index) =>
            `Idea ${index + 1}: ${idea.title}\nConcept: ${idea.concept}\nFormat: ${idea.format}\nCall to action: ${idea.call_to_action}`,
        ),
        ...(campaign.recommended_sequence || []).map(
          (step, index) => `Step ${index + 1}: ${step}`,
        ),
      ]
        .filter(Boolean)
        .join('\n\n')
    : ''

  return (
    <Layout>
      <PageHero
        label="The ICON GRAPHICS Creative Studio"
        title="Turn an idea into a direction."
        description="Explore creative directions for your business, generate a starter campaign plan and send your project brief directly to our team."
      />
      <section className="section section-alt">
        <div className="wrap">
          <div className="creative-grid">
            <section className="creative-panel">
              <span className="kicker">01 / Find Your Direction</span>
              <h2>Creative service guide</h2>
              <p>
                Tell us what you are trying to achieve. We’ll point you towards
                a relevant ICON GRAPHICS service.
              </p>
              <label className="creative-label">
                What are you looking to do?
                <select value={goal} onChange={(e) => setGoal(e.target.value)}>
                  <option>Launch a new business</option>
                  <option>Refresh my brand identity</option>
                  <option>Build a website or online store</option>
                  <option>Promote a product or service</option>
                  <option>Grow my social media presence</option>
                  <option>Create business content</option>
                </select>
              </label>
              <button
                className="btn btn-primary"
                type="button"
                onClick={generateMatch}
                disabled={matchLoading}
              >
                {matchLoading ? 'Thinking…' : 'Find My Best-Fit Service'}
              </button>
              {match && (
                <div className="creative-result" aria-live="polite">
                  <span className="kicker">AI Service Recommendation</span>
                  <h3>{match.service}</h3>
                  <p>{match.rationale}</p>
                  <p>
                    <strong>Suggested next step:</strong> {match.next_step}
                  </p>
                  <a className="text-link" href="/services/">
                    Explore services →
                  </a>
                </div>
              )}
              {matchError && (
                <p className="creative-error" role="alert">
                  {matchError}
                </p>
              )}
              <p className="creative-note">
                AI-generated guidance. Your goal is processed by our Creative
                Studio AI service to generate a recommendation; do not enter
                confidential or sensitive information. Our team will confirm the
                best scope for your project.
              </p>
            </section>

            <section className="creative-panel">
              <span className="kicker">02 / Build a Campaign Starter</span>
              <h2>Campaign idea generator</h2>
              <p>
                Generate a practical starting point for a promotional campaign.
              </p>
              <label className="creative-label">
                Your industry
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                >
                  <option>Fashion &amp; beauty</option>
                  <option>Food &amp; hospitality</option>
                  <option>Education</option>
                  <option>Professional services</option>
                  <option>Retail &amp; ecommerce</option>
                  <option>Technology</option>
                  <option>Health &amp; wellness</option>
                  <option>Other small business</option>
                </select>
              </label>
              <label className="creative-label">
                Who do you want to reach?
                <select
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                >
                  <option>Everyday consumers</option>
                  <option>Business owners</option>
                  <option>Young adults</option>
                  <option>Parents and families</option>
                  <option>Corporate decision-makers</option>
                </select>
              </label>
              <button
                className="btn btn-primary"
                type="button"
                onClick={generateCampaign}
                disabled={campaignLoading}
              >
                {campaignLoading
                  ? 'Developing your campaign…'
                  : 'Generate Campaign Ideas'}
              </button>
              {campaignError && (
                <p className="creative-error" role="alert">
                  {campaignError}
                </p>
              )}
              {campaign && (
                <div className="campaign-ideas" aria-live="polite">
                  <h3>{campaign.campaign_title}</h3>
                  {campaign.objective && <p>{campaign.objective}</p>}
                  {campaign.ideas?.map((idea, i) => (
                    <article key={idea.title}>
                      <span className="kicker">
                        Idea 0{i + 1} · {idea.format}
                      </span>
                      <h3>{idea.title}</h3>
                      <p>{idea.concept}</p>
                      <p>
                        <strong>Call to action:</strong> {idea.call_to_action}
                      </p>
                    </article>
                  ))}
                  {campaign.recommended_sequence?.length ? (
                    <article>
                      <h3>Suggested rollout</h3>
                      <ol>
                        {campaign.recommended_sequence.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </article>
                  ) : null}
                  <a
                    className="btn btn-secondary btn-sm"
                    href={
                      '/request-a-quote/?starter=' +
                      encodeURIComponent(campaignStarterNotes)
                    }
                  >
                    Use These Notes in My Quote
                  </a>
                </div>
              )}
              <p className="creative-note">
                Campaign concepts are generated by an AI service. Your goal,
                industry and audience inputs are processed to generate ideas; do
                not submit confidential or sensitive information. Review all
                suggestions against your offer, budget and audience before
                launch.
              </p>
            </section>
          </div>

          <section className="creative-panel creative-request" id="quick-request">
            <span className="kicker">03 / Take the Next Step</span>
            <h2>Turn the direction into a project brief</h2>
            <p style={{ marginBottom: 26 }}>
              Send your details through the same secure enquiry form used on our
              Contact and Request a Quote pages. Any campaign starter notes
              generated above will be added to your brief for review.
            </p>
            <EnquiryForm initialMessage={campaignStarterNotes} />
          </section>
        </div>
      </section>
    </Layout>
  )
}

export const Route = createFileRoute('/creative-studio')({
  head: () => ({
    meta: [
      { title: 'Creative Studio & Campaign Ideas | ICON GRAPHICS' },
      {
        name: 'description',
        content:
          'Explore AI-assisted service guidance and campaign starter ideas, then send a project brief to ICON GRAPHICS in Nigeria or internationally.',
      },
      { property: 'og:title', content: 'AI Creative Studio | ICON GRAPHICS' },
      {
        property: 'og:description',
        content:
          'Explore AI-assisted service guidance and campaign starter ideas, then send a project brief to ICON GRAPHICS in Nigeria or internationally.',
      },
      {
        property: 'og:url',
        content: 'https://icongraphics.com.ng/creative-studio/',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: 'https://icongraphics.com.ng/creative-studio/',
      },
    ],
  }),
  component: CreativeStudio,
})
