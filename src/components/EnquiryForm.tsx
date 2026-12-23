import { useEffect, useRef, useState } from 'react'
import { track } from '../lib/analytics'
import { services } from '../data/site'

export function EnquiryForm({
  initialMessage = '',
}: {
  initialMessage?: string
}) {
  const [state, setState] = useState<
    'idle' | 'sending' | 'success' | 'partial' | 'error'
  >('idle')
  const [fileError, setFileError] = useState('')
  const [message, setMessage] = useState(initialMessage)
  const successRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (state === 'success' || state === 'partial') {
      successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      successRef.current?.focus({ preventScroll: true })
    }
  }, [state])

  useEffect(() => {
    const starter = new URLSearchParams(window.location.search).get('starter')
    if (starter) setMessage(starter.slice(0, 6000))
    else if (initialMessage) setMessage(initialMessage)
  }, [initialMessage])

  async function submit(e: React.SubmitEvent<HTMLFormElement>) {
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
    setFileError('')
    body.set(
      'additional-services',
      body.getAll('additional-services').join(', '),
    )
    setState('sending')
    try {
      const r = await fetch('https://forms-api.icongraphics.com.ng/', {
        method: 'POST',
        body,
        signal: AbortSignal.timeout(30000),
      })
      const result = (await r.json().catch(() => null)) as {
        ok?: boolean
        saved?: boolean
      } | null
      if (
        (!r.ok && result?.saved !== true) ||
        (result?.ok !== true && result?.saved !== true)
      ) {
        throw new Error()
      }
      track('enquiry_submitted', { form: 'project-enquiry' })
      setState(result?.ok === true ? 'success' : 'partial')
      form.reset()
    } catch {
      setState('error')
    }
  }

  return state === 'success' || state === 'partial' ? (
    <div className="form-success" role="status" aria-live="polite" tabIndex={-1} ref={successRef}>
      <span className="kicker">Submitted</span>
      <h2>
        {state === 'success'
          ? 'Enquiry received.'
          : 'Your enquiry has been saved.'}
      </h2>
      <p>
        {state === 'success'
          ? 'Thank you for sharing your project. Rapheal Adebayo and the ICON GRAPHICS team will review your requirements and follow up within 24 hours.'
          : 'Your enquiry is safely saved, but one or more email notifications could not be delivered. Please contact us on WhatsApp if you need a prompt response.'}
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
          Send Another Enquiry
        </button>
      </div>
    </div>
  ) : (
    <form
      name="project-enquiry"
      method="POST"
      encType="multipart/form-data"
      action="https://forms-api.icongraphics.com.ng/"
      onSubmit={submit}
      aria-busy={state === 'sending'}
    >
      <input type="hidden" name="form-name" value="project-enquiry" />
      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor="project-enquiry-website">Leave this field empty</label>
        <input
          id="project-enquiry-website"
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
              name="name"
              autoComplete="name"
              required
              placeholder="Your full name"
            />
          </label>
          <label>
            Email address *
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
            />
          </label>
          <label>
            WhatsApp number *
            <input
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
              name="business"
              autoComplete="organization"
              placeholder="Optional"
            />
          </label>
          <label>
            Service required *
            <select name="service" required defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              {services.map((s) => (
                <option key={s.id}>{s.title}</option>
              ))}
              <option>Multiple services</option>
            </select>
          </label>
          <label>
            Budget range
            <input
              name="budget"
              placeholder="Optional · your estimated range"
            />
          </label>
          <label className="full">
            Tell us about your project *
            <textarea
              name="message"
              rows={5}
              required
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Your goals, deliverables, and anything we should know…"
            />
          </label>
          <label className="full">
            Additional services (optional; select more than one if needed)
            <select
              name="additional-services"
              multiple
              size={4}
              aria-describedby="additional-services-help"
            >
              {services.map((s) => (
                <option key={s.id} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
            <small id="additional-services-help">
              Hold Ctrl (Windows) or Command (Mac) to select multiple services.
            </small>
          </label>
          <label>
            Budget currency
            <input
              name="currency"
              placeholder="e.g. NGN, USD, GBP"
              maxLength={20}
            />
          </label>
          <label>
            Preferred deadline
            <input name="deadline" type="date" />
          </label>
          <label className="full">
            Expected deliverables
            <textarea
              name="deliverables"
              rows={3}
              placeholder="What would you like to receive? Include formats or quantities if known."
            />
          </label>
          <label className="full">
            Existing website or reference links
            <textarea
              name="reference-links"
              rows={2}
              placeholder="Website, social profiles or public folder links. Please do not include passwords or private access tokens."
            />
          </label>
          <label className="full">
            Reference attachment (optional, up to 5 MB)
            <input
              type="file"
              name="reference-file"
              accept=".pdf,.jpg,.jpeg,.png,.webp"
              aria-describedby="file-help"
            />
            <small id="file-help">
              One PDF or image. Share larger materials by link. Do not upload
              sensitive personal documents.
            </small>
          </label>
          <details className="full detailed-brief">
            <summary>Add a detailed project brief (optional)</summary>
            <label>
              Audience and objectives
              <textarea
                name="brief-goals"
                rows={3}
                placeholder="Who is this for, and what should it communicate?"
              />
            </label>
            <label>
              Creative preferences and existing materials
              <textarea
                name="brief-direction"
                rows={3}
                placeholder="Brand guidelines, tone, references and materials you can provide."
              />
            </label>
            <label>
              Approvals and project requirements
              <textarea
                name="brief-requirements"
                rows={3}
                placeholder="Who approves the work? Any format, platform or accessibility requirements?"
              />
            </label>
          </details>
          <label className="full">
            Preferred contact method *
            <select name="contact-method" required>
              <option>WhatsApp</option>
              <option>Email</option>
            </select>
          </label>
        </div>

        <label className="consent">
          <input name="consent" value="agreed" type="checkbox" required />
          <span>
            I agree to the <a href="/privacy/">Privacy Policy</a> and consent to
            being contacted about my enquiry.
          </span>
        </label>

        {fileError && (
          <div className="form-alert" role="alert">
            {fileError}
          </div>
        )}
        {state === 'error' && (
          <div className="form-alert" role="alert">
            <p>
              Your enquiry could not be sent automatically. Please try again or
              message our founder directly on WhatsApp.
            </p>
            <a href="/failure/">View alternative direct contact channels</a>
          </div>
        )}

        <button className="btn btn-primary btn-lg" type="submit">
          {state === 'sending' ? 'Sending enquiry…' : 'Send Project Enquiry'}
        </button>
        <p className="fine">
          We aim to respond within one business day. Your information and any
          reference files are handled under our{' '}
          <a href="/privacy/">Privacy Policy</a>.
        </p>
      </fieldset>
    </form>
  )
}
