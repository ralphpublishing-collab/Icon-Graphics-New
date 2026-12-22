import { useState } from 'react'
import { track } from '../lib/analytics'
import { services } from '../data/site'
import { Layout, PageHero } from './MarketingPage'

export function Onboarding() {
  const [state, setState] = useState<
    'idle' | 'sending' | 'success' | 'partial' | 'error'
  >('idle')
  const [fileError, setFileError] = useState('')

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state === 'sending') return
    const form = e.currentTarget
    const body = new FormData(form)
    const attachment = body.get('reference-file')

    if (attachment instanceof File && attachment.size > 5 * 1024 * 1024) {
      setFileError(
        'Please choose a file under 5 MB, or share a reference link instead.',
      )
      return
    }
    if (
      attachment instanceof File &&
      attachment.size &&
      !['application/pdf', 'image/jpeg', 'image/png', 'image/webp'].includes(
        attachment.type,
      )
    ) {
      setFileError('Please use a PDF, JPEG, PNG or WebP file.')
      return
    }

    const brief = String(body.get('brief') || '').trim()
    body.set('form-name', 'project-enquiry')
    body.set('message', brief)
    body.set('contact-method', 'WhatsApp')
    body.delete('brief')
    setFileError('')
    setState('sending')

    try {
      const response = await fetch('https://forms-api.icongraphics.com.ng/', {
        method: 'POST',
        body,
        signal: AbortSignal.timeout(30000),
      })
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean
        saved?: boolean
      } | null
      if (
        (!response.ok && result?.saved !== true) ||
        (result?.ok !== true && result?.saved !== true)
      ) {
        throw new Error('Submission failed')
      }
      track('enquiry_submitted', { form: 'project-onboarding' })
      setState(result?.ok === true ? 'success' : 'partial')
      form.reset()
    } catch {
      setState('error')
    }
  }

  return (
    <Layout>
      <PageHero
        label="Start a Project"
        title="Let’s bring your next idea to life."
        description="Share the details of your project and attach a reference file. Rapheal and the ICON GRAPHICS team will review your brief and follow up."
      />
      <section className="section section-alt">
        <div className="wrap onboarding-wrap">
          {state === 'success' || state === 'partial' ? (
            <div className="form-success" role="status">
              <span className="kicker">Received</span>
              <h2>
                {state === 'success'
                  ? 'Project brief received.'
                  : 'Your project brief has been saved.'}
              </h2>
              <p>
                {state === 'success'
                  ? 'Thank you for sharing your project requirements. Our team will review the details and follow up with you within 24 hours.'
                  : 'Your brief is safely saved, but one or more email notifications could not be delivered. Please contact us on WhatsApp if you need a prompt response.'}
              </p>
              <div className="action-row" style={{ marginTop: 22 }}>
                <a className="btn btn-primary btn-sm" href="/success/">
                  View Confirmation Details
                </a>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setState('idle')}
                >
                  Send Another Brief
                </button>
              </div>
            </div>
          ) : (
            <form
              className="onboarding-form"
              name="project-onboarding"
              method="POST"
              encType="multipart/form-data"
              action="https://forms-api.icongraphics.com.ng/"
              onSubmit={submit}
              aria-busy={state === 'sending'}
            >
              <input type="hidden" name="form-name" value="project-enquiry" />
              <div className="form-honeypot" aria-hidden="true">
                <label htmlFor="onboard-bot-field">
                  Leave this field empty
                </label>
                <input
                  id="onboard-bot-field"
                  name="bot-field"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <fieldset disabled={state === 'sending'}>
                <div className="form-grid">
                  <label>
                    Full name *
                    <input
                      id="onboard-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Your full name"
                    />
                  </label>
                  <label>
                    Email address *
                    <input
                      id="onboard-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="you@example.com"
                    />
                  </label>
                  <label>
                    WhatsApp / phone *
                    <input
                      id="onboard-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      placeholder="Include country code"
                    />
                  </label>
                  <label>
                    Business or brand name
                    <input
                      id="onboard-business"
                      name="business"
                      type="text"
                      autoComplete="organization"
                      placeholder="Optional"
                    />
                  </label>
                  <label>
                    Project type *
                    <select
                      id="onboard-service"
                      name="service"
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {services.map((s) => (
                        <option key={s.id}>{s.title}</option>
                      ))}
                      <option>Other / Multiple Services</option>
                    </select>
                  </label>
                  <label>
                    Estimated budget
                    <select id="onboard-budget" name="budget" defaultValue="">
                      <option value="">Select a range (optional)</option>
                      <option>Below ₦25,000</option>
                      <option>₦25,000 – ₦75,000</option>
                      <option>₦75,000 – ₦150,000</option>
                      <option>₦150,000 – ₦300,000</option>
                      <option>Above ₦300,000</option>
                      <option>To be discussed</option>
                    </select>
                  </label>
                  <label>
                    Preferred deadline
                    <input id="onboard-deadline" name="deadline" type="date" />
                  </label>
                  <label>
                    Reference file
                    <input
                      id="onboard-reference"
                      name="reference-file"
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg,.webp"
                    />
                    <small>
                      One PDF or image, up to 5 MB. For larger files, share a
                      secure link after submitting.
                    </small>
                  </label>
                  <label className="full">
                    Project brief *
                    <textarea
                      id="onboard-brief"
                      name="brief"
                      required
                      rows={7}
                      placeholder="Tell us about your goals, audience, required deliverables, preferred style and any important details..."
                    />
                  </label>
                </div>

                <label className="consent">
                  <input
                    name="consent"
                    value="agreed"
                    type="checkbox"
                    required
                  />
                  <span>
                    I agree to the <a href="/privacy/">Privacy Policy</a> and
                    consent to ICON GRAPHICS using these details to respond to
                    my project enquiry.
                  </span>
                </label>

                {fileError && (
                  <div className="form-alert" role="alert">
                    {fileError}
                  </div>
                )}
                {state === 'error' && (
                  <div className="form-alert" role="alert">
                    We could not submit your project brief. Please try again or
                    contact us on WhatsApp.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={state === 'sending'}
                  className="btn btn-primary btn-lg btn-block"
                >
                  {state === 'sending' ? 'Submitting…' : 'Submit Project Brief'}
                </button>
                <p className="fine">
                  Please do not upload passwords, payment card details or other
                  sensitive personal documents.
                </p>
              </fieldset>
            </form>
          )}
        </div>
      </section>
    </Layout>
  )
}
