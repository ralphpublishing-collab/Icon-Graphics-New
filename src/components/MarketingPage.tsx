import { useEffect, useId, useRef, useState } from 'react'
import { track } from '../lib/analytics'
import {
  services,
  projects,
  socials,
  whatsapp,
  catalogueUrl,
  process,
  processDescriptions,
  faqCategories,
  testimonials,
  LOCATION,
  founderPortraits,
  teamMembers,
  type Project,
} from '../data/site'
import { EnquiryForm } from './EnquiryForm'

export const image = (file: string, _w = 800) => '/img/' + file

/** Return the source URL directly; local client media is served from the site assets. */
export const remoteImage = (url: string, width = 1200) => {
  try {
    const imageUrl = new URL(url)
    if (imageUrl.hostname === 'images.unsplash.com') {
      imageUrl.searchParams.set('auto', 'format')
      imageUrl.searchParams.set('fit', 'max')
      imageUrl.searchParams.set('w', String(width))
      imageUrl.searchParams.set('q', '80')
      return imageUrl.toString()
    }
  } catch {
    // Keep local and non-Unsplash image paths unchanged.
  }
  return url
}

const GOOGLE_REVIEW_URL = 'https://g.page/r/CXLqh68-W9BMEBM/review'
const SHOWREEL_VIDEO = projects.find((p) => p.video)

const NAV_LINKS: [string, string][] = [
  ['Services', '/services/'],
  ['Portfolio', '/portfolio/'],
  ['About', '/about/'],
  ['Pricing', '/pricing/'],
  ['Creative Studio', '/creative-studio/'],
]

function ArrowRight({ className = 'icon-arrow' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

function ArrowUpRight({ className = 'icon-arrow' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

function PlayIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
    </svg>
  )
}

const HERO_BRAND_VIDEO =
  '/assets/aistudio/Professionally_animate_from_scratch_3374136e_fcb68277.mp4'

function PauseIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="6" y="5" width="4.2" height="14" rx="1" fill="currentColor" />
      <rect x="13.8" y="5" width="4.2" height="14" rx="1" fill="currentColor" />
    </svg>
  )
}

function VolumeIcon({ muted }: { muted: boolean }) {
  return muted ? (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      <line x1="22" y1="9" x2="16" y2="15" />
      <line x1="16" y1="9" x2="22" y2="15" />
    </svg>
  ) : (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  )
}

function Showreel() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      el.pause()
      return
    }
    const playPromise = el.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false)
      })
    }
  }, [])

  const togglePlay = () => {
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      el.play().catch(() => {})
      track('showreel_play', { asset: 'hero_brand_film' })
    } else {
      el.pause()
    }
  }

  const toggleMute = () => {
    const el = videoRef.current
    if (!el) return
    const nextMuted = !el.muted
    el.muted = nextMuted
    setIsMuted(nextMuted)
    if (!nextMuted && el.paused) {
      el.play().catch(() => {})
    }
  }

  return (
    <div className="showreel-frame">
      <div className="showreel-card">
        <video
          ref={videoRef}
          className="showreel-video"
          src={HERO_BRAND_VIDEO}
          poster="/img/hero-brand-poster.jpg"
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          aria-label="ICON GRAPHICS brand animation video"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onClick={togglePlay}
        />
        <div className="showreel-controls" role="group" aria-label="Brand video controls">
          <button
            type="button"
            className="showreel-ctrl-btn"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause brand video' : 'Play brand video'}
          >
            {isPlaying ? <PauseIcon size={15} /> : <PlayIcon size={15} />}
          </button>
          <button
            type="button"
            className="showreel-ctrl-btn"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute brand video' : 'Mute brand video'}
            aria-pressed={!isMuted}
          >
            <VolumeIcon muted={isMuted} />
          </button>
        </div>
      </div>
    </div>
  )
}

export function WA({
  children = 'Chat on WhatsApp',
  message,
  className = 'btn btn-secondary',
  style,
  ariaLabel,
}: {
  children?: React.ReactNode
  message?: string
  className?: string
  showArrow?: boolean
  style?: React.CSSProperties
  ariaLabel?: string
}) {
  return (
    <a
      className={className}
      style={style}
      aria-label={ariaLabel}
      href={whatsapp(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  )
}

export function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [newsletterError, setNewsletterError] = useState('')
  const [newsletterNotice, setNewsletterNotice] = useState(
    'Thank you for subscribing. We look forward to connecting.',
  )
  async function handleNewsletter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!email || loading) return
    setLoading(true)
    setNewsletterError('')
    try {
      const formData = new FormData()
      formData.append('form-name', 'newsletter')
      formData.append('email', email)
      formData.append('consent', 'agreed')
      const response = await fetch('https://forms-api.icongraphics.com.ng/', {
        method: 'POST',
        body: formData,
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
        throw new Error('Newsletter subscription failed')
      }
      setNewsletterNotice(
        result?.ok === true
          ? 'Thank you for subscribing. We look forward to connecting.'
          : 'Your subscription has been saved, but one or more email notifications could not be delivered. You are on the list.',
      )
      setSubmitted(true)
      setEmail('')
    } catch {
      setNewsletterError(
        'We could not complete your subscription. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="footer-newsletter-band">
      <div className="footer-newsletter-copy">
        <h3>Stay connected with ICON GRAPHICS</h3>
        <p>
          Creative insights, design direction, and studio updates delivered
          directly to your inbox.
        </p>
      </div>
      <div>
        {submitted ? (
          <div className="newsletter-success" role="status" aria-live="polite">
            {newsletterNotice}
          </div>
        ) : (
          <form onSubmit={handleNewsletter} className="newsletter-form">
            {newsletterError && (
              <p role="alert" className="newsletter-error">
                {newsletterError}
              </p>
            )}
            <div className="newsletter-row">
              <input
                type="email"
                name="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="newsletter-input"
              />
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary btn-sm newsletter-submit"
              >
                {loading ? 'Subscribing…' : 'Subscribe'}
              </button>
            </div>
            <label className="newsletter-consent">
              <input type="checkbox" name="consent" value="agreed" required />
              <span>
                I agree to receive ICON GRAPHICS newsletter updates. I can
                unsubscribe at any time.
              </span>
            </label>
          </form>
        )}
      </div>
    </div>
  )
}

export function GradientSpark({
  size = 24,
  className = '',
}: {
  size?: number
  className?: string
}) {
  const id = 'prism-spark-' + useId().replace(/:/g, '')
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffb800" />
          <stop offset="38%" stopColor="#ff2e7a" />
          <stop offset="70%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#00c2ff" />
        </linearGradient>
      </defs>
      <path
        d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
        fill={`url(#${id})`}
      />
    </svg>
  )
}

function BrandMark() {
  return (
    <a className="brand-mark" href="/" aria-label="ICON GRAPHICS home">
      <img src="/optimized/img/logo.webp" alt="" width={34} height={34} />
      <span className="brand-mark-name">ICON GRAPHICS</span>
    </a>
  )
}

function LocationBlock() {
  return (
    <div className="location-block">
      <div>
        <span className="location-label">Headquarters</span>
        <span className="location-value">{LOCATION.headquarters}</span>
      </div>
      <div>
        <span className="location-label">Availability</span>
        <span className="location-value">{LOCATION.availability}</span>
      </div>
    </div>
  )
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="prism-rule" aria-hidden="true" />
      <header className="site-header">
        <div className="wrap site-header-bar">
          <BrandMark />
          <nav className="site-nav" aria-label="Primary">
            {NAV_LINKS.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="site-header-actions">
            <a className="btn btn-primary btn-sm" href="/request-a-quote/">
              Request a Quote
            </a>
            <button
              className="menu-toggle"
              type="button"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
        <div
          id="mobile-nav"
          className={'mobile-drawer' + (open ? ' open' : '')}
        >
          <nav aria-label="Mobile">
            {NAV_LINKS.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <a href="/contact/" onClick={() => setOpen(false)}>
              Contact
            </a>
          </nav>
          <div className="mobile-drawer-actions">
            <a
              className="btn btn-primary btn-block"
              href="/request-a-quote/"
              onClick={() => setOpen(false)}
            >
              Request a Quote
            </a>
            <WA className="btn btn-secondary btn-block">Chat on WhatsApp</WA>
          </div>
        </div>
      </header>

      <main id="main">{children}</main>

      <section className="cta-band" aria-labelledby="global-cta-title">
        <div className="wrap">
          <div className="cta-panel">
            <div className="cta-panel-inner">
              <div>
                <span className="kicker">Start a project</span>
                <h2 id="global-cta-title">
                  Ready to build something <em>remarkable?</em>
                </h2>
              </div>
              <div className="cta-panel-actions">
                <a className="btn btn-primary btn-lg" href="/request-a-quote/">
                  Request a Quote
                  <ArrowRight />
                </a>
                <WA className="btn btn-secondary btn-lg">Chat on WhatsApp</WA>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand">
              <BrandMark />
              <p>
                Founder-led creative, media and digital solutions for ambitious
                businesses in Nigeria and around the world. Design. Create.
                Produce. Connect.
              </p>
              <SocialLinks />
            </div>

            <div className="footer-col">
              <h3>Explore</h3>
              <div className="footer-links">
                <a href="/">Home</a>
                <a href="/about/">About</a>
                <a href="/founder/">Founder</a>
                <a href="/services/">Services</a>
                <a href="/portfolio/">Portfolio</a>
                <a href="/pricing/">Pricing</a>
                <a href="/how-we-work/">How We Work</a>
                <a href="/insights/">Insights</a>
                <a href="/creative-studio/">Creative Studio</a>
                <a href="/onboarding/">Start a Project</a>
                <a href="/faq/">FAQ</a>
                <a href="/contact/">Contact</a>
              </div>
            </div>

            <div className="footer-col">
              <h3>Services</h3>
              <div className="footer-links">
                {services.map((s) => (
                  <a key={s.id} href={'/services/#' + s.id}>
                    {s.title}
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-col">
              <h3>Direct Connect</h3>
              <div className="footer-links">
                <a href="mailto:hello@icongraphics.com.ng">
                  hello@icongraphics.com.ng
                </a>
                <a href="tel:+2348086714454">+234 808 671 4454</a>
                <a href="tel:+2348163677909">+234 816 367 7909</a>
              </div>
              <LocationBlock />
              <p className="footer-founder-note">
                Founder-led by Rapheal Adebayo · Serving Nigeria &amp; global
                clients.
              </p>
              <p className="footer-founder-note">
                ICON GRAPHICS is an independent creative, media and digital
                solutions studio based in Ilorin, Nigeria. We do not provide
                investment products or subscription software services.
              </p>
              <div className="footer-connect-actions">
                <Catalogue className="btn btn-surface btn-sm" />
                <a
                  href={GOOGLE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Review us on Google
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>

          <NewsletterSignup />

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} ICON GRAPHICS. All rights reserved.</span>
            <div className="footer-legal-links">
              <a href="/refund-cancellation/">Refund &amp; Cancellation</a>
              <a href="/project-delivery/">Project Delivery</a>
              <a href="/privacy/">Privacy Policy</a>
              <a href="/terms/">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export function SocialLinks() {
  const icons: Record<string, React.ReactNode> = {
    Instagram: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
    TikTok: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16.5 3h-3v12.1a2.6 2.6 0 1 1-1.8-2.5V9.5a5.6 5.6 0 1 0 4.8 5.5V8.7a7.3 7.3 0 0 0 4.2 1.3V7a4.3 4.3 0 0 1-4.2-4z" />
      </svg>
    ),
    X: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.6L6 22H2.8l7.3-8.4L2 2h6.4l4.4 5.9L18.9 2zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20z" />
      </svg>
    ),
    YouTube: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22.5 7.2a3 3 0 0 0-2.1-2.1C18.5 4.6 12 4.6 12 4.6s-6.5 0-8.4.5A3 3 0 0 0 1.5 7.2 31 31 0 0 0 1 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.4.5 8.4.5s6.5 0 8.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23 12a31 31 0 0 0-.5-4.8zM9.8 15.1V8.9l5.5 3.1-5.5 3.1z" />
      </svg>
    ),
    LinkedIn: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8 10H5.5v8H8v-8Zm-1.25-1.1a1.45 1.45 0 1 0 0-2.9 1.45 1.45 0 0 0 0 2.9ZM18.5 13.4c0-2.4-1.28-3.52-2.98-3.52-1.37 0-1.99.75-2.33 1.28V10H10.7v8h2.5v-4.05c0-1.07.2-2.1 1.53-2.1 1.3 0 1.32 1.22 1.32 2.17V18h2.45v-4.6Z" />
      </svg>
    ),
  }
  return (
    <div className="social-row">
      {socials.map(([name, url]) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={'ICON GRAPHICS on ' + name}
          title={name}
        >
          {icons[name]}
        </a>
      ))}
    </div>
  )
}

export function Catalogue({
  className = 'btn btn-surface btn-sm',
}: {
  className?: string
}) {
  return (
    <a
      className={className}
      href={catalogueUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      WhatsApp Catalogue
    </a>
  )
}

export function Art({
  project,
  eager = false,
}: {
  project: Project
  eager?: boolean
}) {
  const src = project.image || ''
  return (
    <div className="case-art">
      {src ? (
        <img
          src={src}
          alt={project.title + ' — ' + (project.label || 'client project')}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      ) : (
        <img
          src="/img/logo.png"
          alt={project.title}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      )}
    </div>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  const serviceName =
    services.find((s) => s.id === project.category)?.title || project.category
  return (
    <article className="case-card">
      <a
        href={'/portfolio/' + project.id + '/'}
        className="case-card-media"
        aria-label={'View case study for ' + project.title}
      >
        <Art project={project} />
      </a>
      <div className="case-card-body">
        <div className="meta-line">
          <span>{serviceName}</span>
          {project.location && (
            <>
              <span className="meta-line-sep" aria-hidden="true">
                ·
              </span>
              <span>{project.location}</span>
            </>
          )}
        </div>
        <h3>
          <a href={'/portfolio/' + project.id + '/'}>{project.title}</a>
        </h3>
        <p className="case-card-desc">{project.description}</p>
        <div className="case-card-footer">
          <a
            href={'/portfolio/' + project.id + '/'}
            className="btn btn-surface btn-sm"
          >
            View Case Study
          </a>
          <WA
            className="btn btn-secondary btn-sm"
            message={`Hello ICON GRAPHICS, I saw the ${project.title} case study and would like to discuss a similar project.`}
            ariaLabel={'Enquire about a project similar to ' + project.title}
          >
            Enquire
          </WA>
        </div>
      </div>
    </article>
  )
}

const DIFFERENCE_POINTS = [
  [
    'Founder-Led Direction',
    'Work directly with Rapheal Adebayo, supported by specialist collaborators and production resources when a brief spans multiple disciplines.',
  ],
  [
    'Global Standards',
    'Based in Nigeria and creating beyond borders. We deliver international quality to clients in Nigeria, the UK, the US and beyond.',
  ],
  [
    'Nine Disciplines, One Studio',
    'From branding and video to web design, copywriting and audio. All your creative needs coordinated under one clear roof.',
  ],
  [
    'Ideas with Intention',
    'We do not just make things look good. Every visual, layout and campaign asset is structured to communicate value and convert.',
  ],
]

function IconDifference() {
  return (
    <section
      className="section section-alt"
      aria-labelledby="icon-difference-title"
    >
      <div className="wrap">
        <div className="section-header">
          <div className="section-header-copy">
            <span className="kicker">Why ICON GRAPHICS</span>
            <h2 id="icon-difference-title">
              The ICON GRAPHICS <em>Difference.</em>
            </h2>
          </div>
          <p>
            One accountable creative partner combining visual craft, strategic
            clarity and responsive delivery.
          </p>
        </div>
        <div className="principles-grid">
          {DIFFERENCE_POINTS.map(([title, text], i) => (
            <article key={title} className="principle-item">
              <span className="principle-num">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TeamSection({
  id = 'team',
  label = 'The People Behind the Work',
  title = 'Leadership &',
  emphasis = 'creative team.',
  description = 'Founder-led direction backed by dedicated creative collaborators focused on clear communication and refined execution.',
  alt = false,
  showProfiles = false,
}: {
  id?: string
  label?: string
  title?: string
  emphasis?: string
  description?: string
  light?: boolean
  alt?: boolean
  showProfiles?: boolean
}) {
  return (
    <section
      id={id}
      className={'section' + (alt ? ' section-alt' : '')}
      aria-labelledby={id + '-heading'}
    >
      <div className="wrap">
        <div className="section-header">
          <div className="section-header-copy">
            <span className="kicker">{label}</span>
            <h2 id={id + '-heading'}>
              {title} <em>{emphasis}</em>
            </h2>
          </div>
          <p>{description}</p>
        </div>
        <div className="team-grid">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className={
                'team-card' + (member.isFounder ? ' team-card--founder' : '')
              }
            >
              <div className="team-card-photo">
                <img
                  src={member.photo}
                  alt={member.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="team-card-body">
                {member.isFounder && (
                  <span className="team-card-kicker">Founder</span>
                )}
                <h3>{member.name}</h3>
                <p>{member.role}</p>
                {showProfiles && (member.linkedinUrl || member.portfolioUrl) && (
                  <div className="team-profile-links">
                    {member.linkedinUrl && <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`}>LinkedIn ↗</a>}
                    {member.portfolioUrl && <a href={member.portfolioUrl} target="_blank" rel="noopener noreferrer" aria-label={`${member.name}'s portfolio`}>Portfolio ↗</a>}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function AboutFounderSection({
  headingLevel = 'h2',
}: {
  headingLevel?: 'h1' | 'h2'
}) {
  const Heading = headingLevel
  return (
    <section className="section" aria-labelledby="founder-spotlight-heading">
      <div className="wrap founder-feature-grid">
        <div className="portrait-frame">
          <img
            src={founderPortraits.editorial}
            alt="Rapheal Adebayo, Founder and Creative Director of ICON GRAPHICS"
            width={1024}
            height={1024}
            loading="lazy"
            decoding="async"
          />
          <div className="portrait-caption-bar">
            <strong>Rapheal Adebayo</strong>
            <span>Founder &amp; Creative Director</span>
          </div>
        </div>
        <div className="founder-feature-copy">
          <span className="kicker">Founder Spotlight</span>
          <Heading id="founder-spotlight-heading">
            Led personally by <em>Rapheal Adebayo.</em>
          </Heading>
          <p className="large-copy">
            Direct creative direction, clear communication, and accountability
            from initial brief to final handover.
          </p>
          <p>
            Rapheal founded ICON GRAPHICS to bridge bold ideas and sharp
            execution for ambitious businesses in Nigeria and worldwide. Every
            brand identity, campaign, website and executive document is shaped
            with commercial clarity and visual discipline.
          </p>
          <div className="action-row">
            <a className="btn btn-primary" href="/founder/">
              Meet the Founder
              <ArrowRight />
            </a>
            <WA
              className="btn btn-secondary"
              message="Hello Rapheal, I would like to discuss a project with ICON GRAPHICS."
            >
              Chat with Rapheal
            </WA>
          </div>
        </div>
      </div>
    </section>
  )
}

function ServicesOverview() {
  return (
    <section className="section" aria-labelledby="services-overview-heading">
      <div className="wrap">
        <div className="section-header">
          <div className="section-header-copy">
            <span className="kicker">Nine Core Capabilities</span>
            <h2 id="services-overview-heading">
              Creative, media &amp; digital under <em>one roof.</em>
            </h2>
          </div>
          <a className="btn btn-secondary btn-sm" href="/services/">
            All services &amp; scope
            <ArrowRight />
          </a>
        </div>
        <div className="service-index-list">
          {services.map((s, i) => (
            <a
              key={s.id}
              href={'/services/#' + s.id}
              className="service-index-row"
            >
              <span className="service-index-num">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{s.title}</h3>
              <p className="service-index-desc">{s.description}</p>
              <ArrowUpRight className="service-index-arrow" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="section" aria-labelledby="testimonials-heading">
      <div className="wrap">
        <div className="section-header">
          <div className="section-header-copy">
            <span className="kicker">Client Perspectives</span>
            <h2 id="testimonials-heading">
              Trusted by brands across <em>Nigeria, the UK &amp; the US.</em>
            </h2>
          </div>
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Leave a Google review
            <ArrowUpRight />
          </a>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <article key={t.name + t.brand} className="testimonial-card">
              <div className="testimonial-mark" aria-hidden="true">
                “
              </div>
              <p className="testimonial-quote">{t.quote}</p>
              <div className="testimonial-author">
                <strong>{t.name}</strong>
                <span>
                  {t.role} · {t.brand} ({t.location})
                </span>
                <a href={'/portfolio/' + t.projectId + '/'}>View case study</a>
              </div>
            </article>
          ))}
          <article className="studio-cta-card">
            <div>
              <span className="kicker">Your brand next</span>
              <h3>Ready to launch or refine your next project?</h3>
              <p>
                Tell us what you are building and receive a tailored scope and
                quotation within 24 hours.
              </p>
            </div>
            <div className="studio-cta-actions">
              <a className="btn btn-primary btn-sm" href="/request-a-quote/">
                Request a Quote
              </a>
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                Google Review
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section className="section section-alt">
      <div className="wrap">
        <div className="process-steps-grid">
          {process.map((step, i) => (
            <article key={step} className="process-step-item">
              <span className="process-step-num">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h2>{step}</h2>
                <p>{processDescriptions[i]}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="action-row" style={{ marginTop: 48 }}>
          <a className="btn btn-primary btn-lg" href="/request-a-quote/">
            Start your enquiry
            <ArrowRight />
          </a>
          <a className="btn btn-secondary btn-lg" href="/pricing/">
            Explore pricing &amp; packages
          </a>
        </div>
      </div>
    </section>
  )
}

export function FAQ() {
  return (
    <section className="section section-alt" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div className="faq-sticky">
          <span className="kicker">Frequently Asked Questions</span>
          <h2 id="faq-title">
            Clear answers before <em>we begin.</em>
          </h2>
          <p>
            Straightforward details on services, timelines, payments, revisions
            and copyright ownership.
          </p>
          <div className="faq-contact-box">
            <h3>Still have questions?</h3>
            <div className="faq-person">
              <img
                src={founderPortraits.formal}
                alt="Rapheal Adebayo"
                width={52}
                height={52}
                loading="lazy"
              />
              <p>
                Message <strong>Rapheal Adebayo</strong> directly for clear
                guidance on your brief.
              </p>
            </div>
            <WA
              className="btn btn-primary btn-sm btn-block"
              message="Hello Rapheal, I have a question about working with ICON GRAPHICS."
            >
              Chat on WhatsApp
            </WA>
          </div>
        </div>

        <div className="faq-categories">
          {faqCategories.map((cat) => (
            <div key={cat.title}>
              <div className="faq-group-title">{cat.title}</div>
              <div>
                {cat.items.map(([q, a]) => (
                  <details key={q} className="faq-item">
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function DisciplineRibbon() {
  const words = [
    'Branding',
    'Photography',
    'Video Production',
    'Web Design',
    'Social Media',
    'Digital Marketing',
    'Copywriting',
    'Documentation',
    'Audio Production',
  ]
  return (
    <div className="discipline-ribbon" aria-hidden="true">
      <div className="ribbon-track">
        {[0, 1].map((dup) => (
          <div className="ribbon-group" key={dup}>
            {words.map((word) => (
              <span key={dup + '-' + word}>
                <span className="ribbon-word">{word}</span>
                <span className="ribbon-sep">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Home() {
  return (
    <Layout>
      <section className="hero-section">
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="kicker">
                Ilorin, Nigeria · Global Creative Studio
              </span>
              <h1 className="hero-title">
                Brands &amp; digital systems built to <em>command trust.</em>
              </h1>
              <p className="hero-lead">
                Founder-led branding, video production, web design and executive
                documentation for ambitious businesses in Nigeria and worldwide.
                Design. Create. Produce. Connect.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary btn-lg" href="/request-a-quote/">
                  Request a Quote
                  <ArrowRight />
                </a>
                <a className="btn btn-secondary btn-lg" href="/portfolio/">
                  Explore Portfolio
                </a>
              </div>
            </div>
            <Showreel />
          </div>

          <div className="hero-strip">
            <div className="hero-strip-item">
              <strong>9 Core Disciplines</strong>
              <span>Branding, media, web, docs &amp; audio</span>
            </div>
            <div className="hero-strip-item">
              <strong>Nigeria · UK · US</strong>
              <span>Local execution, global standards</span>
            </div>
            <div className="hero-strip-item">
              <strong>Founder-Led Direction</strong>
              <span>Direct access to Rapheal Adebayo</span>
            </div>
            <div className="hero-strip-item">
              <strong>24-Hour Quotes</strong>
              <span>Clear scopes before you commit</span>
            </div>
          </div>
        </div>
      </section>

      <DisciplineRibbon />

      <section
        className="section section-alt"
        aria-labelledby="featured-work-heading"
      >
        <div className="wrap">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="kicker">Selected Client Work</span>
              <h2 id="featured-work-heading">
                Real brands. <em>Real deliverables.</em>
              </h2>
            </div>
            <a className="btn btn-secondary btn-sm" href="/portfolio/">
              View all work
              <ArrowRight />
            </a>
          </div>
          <div className="case-grid case-grid-bento">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
            <article className="studio-cta-card">
              <div>
                <span className="kicker">Start your brief</span>
                <h3>Have a brand, launch or campaign in mind?</h3>
                <p>
                  Share your goals and reference ideas. We will outline the
                  right scope, deliverables and timeline within 24 hours.
                </p>
              </div>
              <div className="studio-cta-actions">
                <a className="btn btn-primary btn-sm" href="/request-a-quote/">
                  Request a Quote
                </a>
                <a className="btn btn-secondary btn-sm" href="/portfolio/">
                  Full Portfolio
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <ServicesOverview />
      <IconDifference />
      <AboutFounderSection />
      <TeamSection alt label="Core Team" title="Meet the people" emphasis="behind the work." />
      <Testimonials />

      <section className="section section-alt">
        <div className="wrap process-summary-row">
          <div>
            <span className="kicker">Structured Workflow</span>
            <h2>
              Eight clear steps from brief to <em>final delivery.</em>
            </h2>
            <p>
              From initial enquiry and written quotation through creative
              development, agreed revisions and full copyright handover.
            </p>
          </div>
          <a className="btn btn-secondary" href="/how-we-work/">
            See how we work
            <ArrowRight />
          </a>
        </div>
      </section>

      <section className="section">
        <div className="wrap next-steps-grid">
          <div className="next-step-col">
            <span className="kicker">Packages &amp; Scope</span>
            <h2>Clear pricing tiers tailored to your goals.</h2>
            <p>
              Explore Basic, Standard and Premium structures across all nine
              disciplines, with NGN starting guidance and separate USD quotes
              for international clients.
            </p>
            <a className="btn btn-primary" href="/pricing/">
              Explore Pricing &amp; Packages
              <ArrowRight />
            </a>
          </div>
          <div className="next-step-col">
            <span className="kicker">Insights &amp; Guides</span>
            <h2>Practical guides for sharper creative decisions.</h2>
            <p>
              Read editorial guides covering branding, brochures, websites,
              video production, social content and business documentation.
            </p>
            <a className="btn btn-secondary" href="/insights/">
              Read the Guides
              <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      <FAQ />

      <section className="contact-strip-section" aria-label="Direct contact">
        <div className="wrap contact-strip-row">
          <a
            className="contact-strip-email"
            href="mailto:hello@icongraphics.com.ng"
          >
            hello@icongraphics.com.ng
          </a>
          <SocialLinks />
        </div>
      </section>
    </Layout>
  )
}

export function PageHero({
  label,
  title,
  description,
}: {
  label: string
  title: string
  description: string
}) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <span className="kicker">{label}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  )
}

const STUDIO_VALUES = [
  [
    'Strategic Clarity',
    'Every visual asset and document is built around a real commercial objective, not decoration.',
  ],
  [
    'Direct Accountability',
    'You collaborate directly with the founder and dedicated specialists delivering your project.',
  ],
  [
    'Honest Presentation',
    'Clear scopes, transparent timelines, realistic revisions and genuine portfolio case studies.',
  ],
  [
    'Global Craft',
    'Based in Ilorin, Nigeria and engineered to meet international brand and presentation standards.',
  ],
]

export function About() {
  return (
    <Layout>
      <PageHero
        label="About ICON GRAPHICS"
        title="Creative vision engineered for real business growth."
        description="Founder-led creative, media and digital solutions helping brands in Nigeria and worldwide communicate with authority."
      />
      <section className="section section-alt">
        <div className="wrap">
          <div className="split-intro">
            <div>
              <span className="kicker">Who We Are</span>
              <h2>
                Design. Create. Produce. <em>Connect.</em>
              </h2>
            </div>
            <div>
              <p className="large-copy">
                ICON GRAPHICS brings nine core creative, media and digital
                disciplines together under one accountable studio.
              </p>
              <p>
                Whether you are launching a new venture, upgrading your visual
                identity, producing promotional video, launching a website or
                preparing an investor pitch deck, we pair clear strategy with
                polished execution so every touchpoint feels cohesive and
                trustworthy.
              </p>
            </div>
          </div>

          <div className="section-header" style={{ marginTop: '3rem' }}>
            <div className="section-header-copy">
              <span className="kicker">Trust &amp; Credentials</span>
              <h2>SMEDAN Recognised <em>Business.</em></h2>
              <p>
                ICON GRAPHICS holds a Certificate of Registration issued by the
                Small and Medium Enterprises Development Agency of Nigeria (SMEDAN).
                This recognition supports our commitment to professional creative and
                digital services for businesses in Nigeria and worldwide.
              </p>
            </div>
          </div>

          <div className="values-grid">
            {STUDIO_VALUES.map(([title, text]) => (
              <article key={title} className="value-card">
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="kicker">Our Disciplines</span>
              <h2>
                Nine services built to work <em>together.</em>
              </h2>
            </div>
          </div>
          <div className="disciplines-grid">
            {services.map((s, i) => (
              <a
                key={s.id}
                href={'/services/#' + s.id}
                className="discipline-card"
              >
                <span className="discipline-card-num">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <span className="discipline-card-link">View scope →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <IconDifference />
      <TeamSection showProfiles />
    </Layout>
  )
}

export function Founder() {
  return (
    <Layout>
      <PageHero
        label="Meet the Founder"
        title="The person behind the perspective."
        description="Direct collaboration. Thoughtful creative direction. A personal commitment to quality and craft."
      />
      <section className="section section-alt">
        <div className="wrap founder-feature-grid">
          <div className="portrait-frame">
            <img
              src={founderPortraits.editorial}
              alt="Rapheal Adebayo, Founder and Creative Director of ICON GRAPHICS"
              width={1024}
              height={1024}
              fetchPriority="high"
              decoding="async"
            />
            <div className="portrait-caption-bar">
              <strong>Rapheal Adebayo</strong>
              <span>Founder &amp; Creative Director</span>
            </div>
          </div>
          <div className="founder-feature-copy">
            <span className="kicker">Founder &amp; Creative Director</span>
            <h2>
              Rapheal <em>Adebayo.</em>
            </h2>
            <p className="large-copy">
              The creative mind and direct point of contact behind ICON
              GRAPHICS.
            </p>
            <p>
              Rapheal leads the brand’s creative direction and service delivery.
              From initial discussion to final handover, his approach centres on
              understanding what clients need and finding a clear, considered
              way to express it.
            </p>
            <h3>We create. We connect. We transform.</h3>
            <p>
              Driven by the belief that every brand has a distinct story,
              Rapheal founded ICON GRAPHICS to bridge the gap between bold ideas
              and disciplined execution. Based in Nigeria and serving clients
              globally, he personally oversees creative direction across every
              project so clients gain a dedicated partner, not just a vendor.
            </p>
            <h3>A philosophy of purpose</h3>
            <p>
              Every visual, word and creative decision serves a purpose. Work
              begins with listening, develops through strategic problem solving,
              and comes together through consistent attention to detail.
            </p>
            <div className="action-row">
              <WA
                className="btn btn-primary"
                message="Hello Rapheal, I would like to discuss a project with ICON GRAPHICS."
              >
                Talk to Rapheal on WhatsApp
              </WA>
              <a className="btn btn-secondary" href="/request-a-quote/">
                Request a Quote
              </a>
            </div>
          </div>
        </div>
      </section>
      <TeamSection
        id="team"
        label="Studio Team"
        title="The people bringing"
        emphasis="every brief to life."
        description="Official studio portraits of Rapheal Adebayo and core creative team members supporting ICON GRAPHICS projects."
      />
    </Layout>
  )
}

/* ---------------------------------------------------------------
   Service previews for categories awaiting supplied client work
---------------------------------------------------------------- */
const PREVIEW_PHOTOS = {
  photography: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35',
  video: 'https://images.unsplash.com/photo-1601506521793-dc748fc80b67',
  web: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e',
  writing: 'https://images.unsplash.com/photo-1455390582262-044cdead277a',
  audio: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc',
} as const
type PreviewId = keyof typeof PREVIEW_PHOTOS

const PREVIEW_META: Record<PreviewId, { heading: string; label: string }> = {
  photography: {
    heading: 'Studio & product photography',
    label: 'Professional camera lens on a studio desk',
  },
  video: {
    heading: 'Cinematic video production',
    label: 'Video player showing a camera operator on a neon-lit film set',
  },
  web: {
    heading: 'Modern website architecture',
    label: 'Laptop displaying a dark-themed website design',
  },
  writing: {
    heading: 'Editorial & copywriting',
    label: 'Fountain pen writing on a notebook page beside a copy draft',
  },
  audio: {
    heading: 'Voice-over & audio production',
    label: 'Studio microphone with a glowing audio waveform',
  },
}

function PreviewPhoto({
  url,
  className = 'svc-photo',
}: {
  url: string
  className?: string
}) {
  return (
    <img
      className={className}
      src={remoteImage(url, 1000)}
      srcSet={[560, 800, 1200]
        .map((w) => remoteImage(url, w) + ' ' + w + 'w')
        .join(', ')}
      sizes="(max-width: 980px) 100vw, 420px"
      alt=""
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
    />
  )
}

function VideoPreviewVisual() {
  const [playing, setPlaying] = useState(false)
  if (playing && SHOWREEL_VIDEO?.video) {
    return (
      <div className="svc-visual">
        <video
          className="svc-video-player"
          src={SHOWREEL_VIDEO.video}
          controls
          autoPlay
          playsInline
          aria-label={SHOWREEL_VIDEO.title + ' promotional video'}
        />
      </div>
    )
  }
  return (
    <div className="svc-visual">
      <PreviewPhoto url={PREVIEW_PHOTOS.video} />
      <div className="svc-shade" aria-hidden="true" />
      <button
        type="button"
        className="svc-video-play"
        onClick={() => setPlaying(true)}
        aria-label="Play studio promotional video preview"
      >
        <PlayIcon size={22} />
      </button>
      <span className="svc-preview-note">Concept Preview</span>
    </div>
  )
}

export function ServicePreview({ id }: { id: string }) {
  if (!(id in PREVIEW_PHOTOS)) return null
  const key = id as PreviewId
  const meta = PREVIEW_META[key]
  const service = services.find((s) => s.id === id)
  const waveHeights = [30, 56, 40, 82, 95, 62, 74, 48, 90, 68, 42, 78, 52, 85, 38, 60]

  return (
    <article className="case-card" aria-label={meta.label}>
      <div className="case-card-media">
        {key === 'video' ? (
          <VideoPreviewVisual />
        ) : key === 'photography' ? (
          <div className="svc-visual">
            <PreviewPhoto url={PREVIEW_PHOTOS.photography} />
            <div className="svc-shade" aria-hidden="true" />
            <div className="svc-hud" aria-hidden="true">
              <span>50mm · f/1.8</span>
              <span>ISO 100</span>
            </div>
            <div className="svc-viewfinder" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
            <span className="svc-preview-note">Concept Preview</span>
          </div>
        ) : key === 'web' ? (
          <div className="svc-visual">
            <div className="svc-laptop" aria-hidden="true">
              <div className="svc-laptop-screen">
                <div className="svc-browser">
                  <i />
                  <i />
                  <i />
                  <span>icongraphics.com.ng</span>
                </div>
                <div className="svc-site">
                  <PreviewPhoto
                    url={PREVIEW_PHOTOS.web}
                    className="svc-site-bg"
                  />
                  <div className="svc-site-nav">
                    <strong>ICON</strong>
                    <span>Work · Services · Contact</span>
                  </div>
                  <div className="svc-site-hero">
                    <strong>Digital presence built to convert.</strong>
                    <em>Request a Quote</em>
                  </div>
                </div>
              </div>
              <div className="svc-laptop-base" />
            </div>
            <span className="svc-preview-note">Concept Preview</span>
          </div>
        ) : key === 'writing' ? (
          <div className="svc-visual">
            <PreviewPhoto url={PREVIEW_PHOTOS.writing} />
            <div className="svc-shade" aria-hidden="true" />
            <div className="svc-page" aria-hidden="true">
              <small>COPY DRAFT</small>
              <strong>Clear words move buyers.</strong>
              <span className="svc-line" />
              <span className="svc-line" />
              <span className="svc-line short" />
            </div>
            <span className="svc-preview-note">Concept Preview</span>
          </div>
        ) : (
          <div className="svc-visual">
            <PreviewPhoto url={PREVIEW_PHOTOS.audio} />
            <div className="svc-shade" aria-hidden="true" />
            <div className="svc-wave" aria-hidden="true">
              {waveHeights.map((h, i) => (
                <span
                  key={i}
                  style={{ height: h + '%', animationDelay: i * 0.08 + 's' }}
                />
              ))}
            </div>
            <span className="svc-preview-note">Concept Preview</span>
          </div>
        )}
      </div>
      <div className="case-card-body">
        <div className="meta-line">
          <span>Concept Preview</span>
          <span className="meta-line-sep" aria-hidden="true">
            ·
          </span>
          <span>{service?.title || id}</span>
        </div>
        <h3>{meta.heading}</h3>
        <p className="case-card-desc">
          Illustrative preview representing this discipline. Request a tailored
          sample or brief discussion directly with our studio.
        </p>
        <div className="case-card-footer">
          <WA
            className="btn btn-primary btn-sm"
            message={`Hello ICON GRAPHICS, I would like to discuss a ${service?.title || id} project.`}
          >
            Discuss This Service
          </WA>
        </div>
      </div>
    </article>
  )
}

export function Services() {
  return (
    <Layout>
      <PageHero
        label="Services & Capabilities"
        title="Nine disciplines. One accountable studio."
        description="Structured creative, media and digital solutions delivered directly by ICON GRAPHICS for businesses in Nigeria and worldwide."
      />
      <div className="service-jump-bar">
        <div className="wrap service-jump-list">
          {services.map((s) => (
            <a key={s.id} href={'#' + s.id}>
              {s.title}
            </a>
          ))}
        </div>
      </div>

      {services.map((s, i) => {
        const match = projects.find((p) => p.category === s.id)
        return (
          <section
            key={s.id}
            id={s.id}
            className={'section' + (i % 2 === 0 ? ' section-alt' : '')}
          >
            <div className="wrap service-detail-grid">
              <div className="service-detail-main">
                <span className="kicker">
                  {String(i + 1).padStart(2, '0')} / Service
                </span>
                <h2>{s.title}</h2>
                <p className="large-copy">{s.description}</p>

                <div className="service-deliverables-list">
                  <div className="service-deliverables-label">
                    What is typically included
                  </div>
                  <ul className="service-deliverables-items">
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="tier-grid">
                  {s.tiers.map((tier) => (
                    <article key={tier.name} className="tier-card">
                      <div>
                        <div className="tier-card-top">
                          <span className="tier-card-name">{tier.name}</span>
                          <span className="tier-card-billing">
                            {tier.billing}
                          </span>
                        </div>
                        <div className="tier-card-price">{tier.priceNgn}</div>
                        <span className="tier-card-usd">{tier.priceUsd}</span>
                        <p className="tier-card-desc">{tier.description}</p>
                      </div>
                      <WA
                        className="btn btn-surface btn-sm"
                        message={`Hello ICON GRAPHICS, I would like a quote for ${s.title} — ${tier.name} tier.`}
                      >
                        Request {tier.name}
                      </WA>
                    </article>
                  ))}
                </div>
              </div>

              <div className="service-side-column">
                {match ? (
                  <ProjectCard project={match} />
                ) : (
                  <ServicePreview id={s.id} />
                )}
                <a className="btn btn-secondary btn-block" href="/pricing/">
                  Compare all pricing &amp; packages
                </a>
              </div>
            </div>
          </section>
        )
      })}
    </Layout>
  )
}

export function Portfolio({ initialFilter }: { initialFilter?: string }) {
  const [filter, setFilter] = useState(
    initialFilter && services.some((s) => s.id === initialFilter)
      ? initialFilter
      : 'all',
  )
  const categories = [
    ['all', 'All Work'],
    ...services
      .filter((s) => projects.some((p) => p.category === s.id))
      .map((s) => [s.id, s.title]),
  ]
  const visible =
    filter === 'all'
      ? projects
      : projects.filter((p) => p.category === filter)

  return (
    <Layout>
      <PageHero
        label="Portfolio & Case Studies"
        title="Work crafted for real businesses."
        description="Authentic client branding, promotional campaigns, brochures, pitch decks and packaging delivered across Nigeria, the UK and the US."
      />
      <section className="section section-alt">
        <div className="wrap">
          <div className="filter-bar" aria-label="Filter portfolio by service">
            {categories.map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="filter-btn"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="results-count">
            Showing {visible.length}{' '}
            {visible.length === 1 ? 'case study' : 'case studies'}
          </p>
          <h2 className="sr-only">Client case studies</h2>
          <div className="case-grid">
            {visible.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>

          <div className="portfolio-bottom-cta">
            <h3>Looking for work tailored to your industry?</h3>
            <p>
              Every business has a different story. Explore our services and pricing
              to find the right creative solution for your brand, audience and goals.
            </p>
            <div
              className="action-row"
              style={{ justifyContent: 'center', marginTop: 0 }}
            >
              <a className="btn btn-primary" href="/services/">
                Explore Our Services
                <ArrowRight />
              </a>
              <a className="btn btn-secondary" href="/pricing/">
                View Pricing
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

function CaseVideo({
  video,
  poster,
  title,
}: {
  video: string
  poster?: string
  title: string
}) {
  const [started, setStarted] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  function handlePlay() {
    setStarted(true)
    window.setTimeout(() => {
      videoRef.current?.play().catch(() => {
        // User can press native controls if autoplay is blocked.
      })
    }, 0)
  }

  return (
    <div className="case-video-wrap">
      <div className="case-video-header">
        <strong>Promotional Video Showcase</strong>
        <span>{title}</span>
      </div>
      <div className="case-video-stage">
        <video
          ref={videoRef}
          src={video}
          preload="auto"
          playsInline
          controls={started}
          aria-label={title + ' promotional video'}
        />
        {!started && (
          <button
            type="button"
            className="case-video-cover"
            onClick={handlePlay}
            aria-label={'Play ' + title + ' promotional video'}
          >
            {poster && <img src={poster} alt="" />}
            <span className="case-video-cover-shade" aria-hidden="true" />
            <span className="case-video-play">
              <PlayIcon size={28} />
            </span>
            <span className="case-video-cover-label">Play Promo Video</span>
          </button>
        )}
      </div>
    </div>
  )
}

export function ProjectDetail({ project }: { project: Project }) {
  const serviceName =
    services.find((s) => s.id === project.category)?.title || project.category
  const labelSuffix = project.label?.includes('·')
    ? project.label.split('·')[1].trim()
    : ''
  const gallery = project.gallery || []
  const lead = gallery[0]
  const supporting = gallery.slice(1)

  return (
    <Layout>
      <PageHero
        label={project.label || 'Client Case Study'}
        title={project.title}
        description={project.description}
      />
      <section className="section section-alt">
        <div className="wrap">
          {lead ? (
            <div className="case-showcase">
              <figure>
                <img
                  src={lead.src}
                  alt={lead.alt}
                  width={lead.width}
                  height={lead.height}
                  fetchPriority="high"
                />
                <figcaption>{lead.caption}</figcaption>
              </figure>

              {project.video && (
                <CaseVideo
                  video={project.video}
                  poster={project.image}
                  title={project.title}
                />
              )}

              {supporting.length > 0 && (
                <div className="case-showcase-grid">
                  {supporting.map((item, idx) => {
                    const isSoloTall =
                      (supporting.length === 1 && item.height > item.width) ||
                      (supporting.length > 1 &&
                        supporting.length % 2 === 1 &&
                        idx === supporting.length - 1)
                    return (
                      <figure
                        key={item.src}
                        className={isSoloTall ? 'is-solo-tall' : undefined}
                      >
                        <img
                          src={item.src}
                          alt={item.alt}
                          width={item.width}
                          height={item.height}
                          loading="lazy"
                          decoding="async"
                        />
                        <figcaption>{item.caption}</figcaption>
                      </figure>
                    )
                  })}
                </div>
              )}
            </div>
          ) : (
            <Art project={project} eager />
          )}

          <div className="case-detail-layout">
            <aside className="case-summary-sticky">
              <a className="text-link" href="/portfolio/">
                ← Back to Portfolio
              </a>
              <div className="case-summary-card">
                <h2>Project Summary</h2>
                <dl>
                  <div>
                    <dt>Client</dt>
                    <dd>{project.client || project.title}</dd>
                  </div>
                  <div>
                    <dt>Services</dt>
                    <dd>{serviceName}</dd>
                    {labelSuffix && (
                      <dd className="case-summary-sub">{labelSuffix}</dd>
                    )}
                  </div>
                  {project.location && (
                    <div>
                      <dt>Location</dt>
                      <dd>{project.location}</dd>
                    </div>
                  )}
                </dl>
                <WA
                  className="btn btn-primary btn-block"
                  message={`Hello ICON GRAPHICS, I reviewed the ${project.title} case study and would like to discuss a similar project.`}
                >
                  Start a similar project
                </WA>
              </div>
            </aside>

            <div className="case-narrative">
              <span className="kicker">Case Study Breakdown</span>
              <h2>Strategy, direction &amp; execution.</h2>
              {project.objectives && (
                <section>
                  <h3>Objectives</h3>
                  <p>{project.objectives}</p>
                </section>
              )}
              {project.direction && (
                <section>
                  <h3>Creative Direction</h3>
                  <p>{project.direction}</p>
                </section>
              )}
              {project.execution && (
                <section>
                  <h3>Execution</h3>
                  <p>{project.execution}</p>
                </section>
              )}
              {project.deliverables && project.deliverables.length > 0 && (
                <div className="case-deliverables-box">
                  <h3>Deliverables</h3>
                  <ul>
                    {project.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export function Contact({ quote = false }: { quote?: boolean }) {
  return (
    <Layout>
      <PageHero
        label={quote ? 'Request a Quote' : 'Contact Us'}
        title={
          quote
            ? 'Request a quotation.'
            : 'Start a direct conversation.'
        }
        description={
          quote
            ? 'Share your goals, timeline and required deliverables. We respond with a tailored quotation within 24 hours.'
            : 'Reach Rapheal Adebayo and the ICON GRAPHICS team directly via the enquiry form, email or WhatsApp.'
        }
      />
      <section className="section section-alt">
        <div className="wrap enquiry-layout">
          <aside>
            <span className="kicker">Direct Channels</span>
            <h2>Contact us directly.</h2>
            <div className="contact-meta-list">
              <div>
                <small>Email</small>
                <a href="mailto:hello@icongraphics.com.ng">
                  hello@icongraphics.com.ng
                </a>
              </div>
              <div>
                <small>Phone</small>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
                  <a href="tel:+2348086714454">+234 808 671 4454</a>
                  <a href="tel:+2348163677909">+234 816 367 7909</a>
                </div>
              </div>
            </div>
            <LocationBlock />
            <div className="founder-contact-card">
              <img
                src={founderPortraits.formal}
                alt="Rapheal Adebayo"
                width={52}
                height={52}
                loading="lazy"
              />
              <div>
                <small>Direct Contact</small>
                <strong>Rapheal Adebayo</strong>
                <span>Founder &amp; Creative Director</span>
              </div>
            </div>
            <div className="action-row" style={{ marginTop: 18 }}>
              <WA className="btn btn-secondary btn-sm">Chat on WhatsApp</WA>
              <Catalogue className="btn btn-surface btn-sm" />
            </div>
            <div style={{ marginTop: 24 }}>
              <SocialLinks />
            </div>
          </aside>

          <div className="form-panel">
            <h3>{quote ? 'Project Quotation Brief' : 'Send an Enquiry'}</h3>
            <p>
              Complete the essentials below — optional fields help us quote more
              accurately.
            </p>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </Layout>
  )
}

export function Privacy() {
  return (
    <Layout>
      <PageHero
        label="Data Protection"
        title="Privacy Policy"
        description="How ICON GRAPHICS collects, uses and protects enquiry, newsletter, reference-file and Creative Studio information under the Nigeria Data Protection Act 2023."
      />
      <article className="legal wrap">
        <p>Last updated: December 2026</p>
        <h2>1. Information We Collect</h2>
        <p>
          Project enquiries may include your name, email, WhatsApp number,
          business name, requested services, project brief, budget, deadline,
          contact preference, links and reference files you choose to upload.
          Newsletter subscriptions collect your email address and subscription
          preference. Creative Studio tools may process the business goal,
          industry, intended audience and campaign prompts you enter.
        </p>
        <h2>2. How We Use Information</h2>
        <p>
          We use enquiry details to respond, prepare quotations, plan and
          deliver projects, manage client communication and meet legal
          obligations. Newsletter details are used to send ICON GRAPHICS updates
          and relevant creative insights. We do not sell personal information or
          provide it to third-party advertisers.
        </p>
        <h2>3. Website, Form and Email Providers</h2>
        <p>
          The website is hosted and protected through Cloudflare. Project
          enquiries and newsletter subscriptions are submitted to our
          form-processing endpoint at forms-api.icongraphics.com.ng. Resend is
          used to deliver related email notifications. These providers process
          the information needed to operate the forms, store submissions and
          deliver notifications. Technical logs may be processed for security,
          reliability and spam prevention.
        </p>
        <h2>4. Creative Studio and Third-Party AI Processing</h2>
        <p>
          When you use AI-assisted service guidance or campaign idea generation,
          the goal, industry, audience and prompt details you submit are sent to
          the Creative Studio AI service at studio-ai.icongraphics.com.ng for
          processing by its configured AI provider. Do not submit passwords,
          payment details, confidential business secrets or sensitive personal
          information to these tools. AI-generated suggestions are starting
          points and should be reviewed before use. Enquiry details are not sent
          to the AI service unless you choose to include the generated notes in
          your project brief.
        </p>
        <h2>5. Reference Files and Retention</h2>
        <p>
          Reference uploads are limited to one PDF or image file up to 5 MB and
          are used to understand and deliver your enquiry or project. Enquiry
          records, reference files and project correspondence are retained for up
          to 12 months after delivery or last active contact, unless a longer
          period is required by law or to resolve a dispute. You may request
          earlier deletion by emailing hello@icongraphics.com.ng. We will assess
          and action the request subject to legal, contractual and security
          requirements. Please retain your own copies of important files.
        </p>
        <h2>6. Newsletter and Unsubscribing</h2>
        <p>
          You may unsubscribe from newsletter messages using an unsubscribe link
          where provided, or by emailing hello@icongraphics.com.ng with the
          subject “Unsubscribe”. We will stop sending newsletter updates and
          retain only the minimum suppression record needed to respect your
          choice.
        </p>
        <h2>7. Lawful Basis, International Transfers and Your Rights</h2>
        <p>
          We process personal data where needed to take steps at your request
          before a contract, perform a contract, meet legal obligations, pursue
          legitimate interests such as securing and operating our services, or
          on the basis of consent where required. Cloudflare, Resend and the
          Creative Studio AI provider may process data on infrastructure outside
          Nigeria. We take steps required by applicable law to protect
          information during international processing.
        </p>
        <p>
          Under the Nigeria Data Protection Act 2023, and subject to applicable
          limits, you may request access to your data, correction, erasure,
          restriction of processing, object to certain processing, request
          portability where applicable, and withdraw consent where processing
          relies on consent. You may also lodge a complaint with the Nigeria
          Data Protection Commission. Contact hello@icongraphics.com.ng to
          exercise your rights.
        </p>
        <h2>8. Contact</h2>
        <p>
          For privacy questions, unsubscribe requests or data-rights requests,
          contact Rapheal Adebayo at{' '}
          <a href="mailto:hello@icongraphics.com.ng">
            hello@icongraphics.com.ng
          </a>{' '}
          or <a href="https://wa.me/2348086714454">+234 808 671 4454</a>. ICON
          GRAPHICS is based in Ilorin, Kwara State, Nigeria.
        </p>
      </article>
    </Layout>
  )
}

export function Terms() {
  return (
    <Layout>
      <PageHero
        label="Legal & Commercial Terms"
        title="Terms of Service"
        description="Official commercial terms, payment milestones, usage rights, and engagement conditions for ICON GRAPHICS."
      />
      <article className="legal wrap">
        <p>Last updated: December 2026</p>
        <h2>1. Scope and Agreement</h2>
        <p>
          These Terms of Service govern all creative, media, and digital
          services provided by ICON GRAPHICS (led by Rapheal Adebayo, Founder
          &amp; Creative Director) to clients worldwide. Engaging our services
          or submitting a project agreement constitutes full acceptance of these
          terms.
        </p>
        <h2>2. Payment Terms</h2>
        <p>
          One-off projects are paid in two stages:{' '}
          <strong>
            50% deposit before work begins and 50% before final delivery
          </strong>
          . Monthly services are paid in advance each month. We accept NGN bank
          transfer, USD wire or bank transfer, Wise and invoice payment links.
          Advertising spend is paid separately by the client.
        </p>
        <h2>3. Intellectual Property and Usage Rights</h2>
        <p>
          <strong>Full copyright and commercial usage rights</strong> for all
          approved, finalized deliverables transfer completely and unconditionally
          to the client upon receipt of final 50% payment. Until full payment is
          received, all preliminary concepts, working drafts, and final designs
          remain the exclusive intellectual property of ICON GRAPHICS. ICON
          GRAPHICS reserves the customary professional right to showcase
          completed client work and project case studies within its official
          portfolio, website, and promotional presentations.
        </p>
        <h2>4. Revisions and Scope Adjustments</h2>
        <p>
          Basic packages include 1 revision round, Standard packages include 2
          rounds and Premium packages include 3 rounds within the agreed brief.
          Revisions must align with the original project objectives. Any
          fundamental change of direction, scope expansion or additional
          deliverables outside the agreed scope will be quoted separately before
          execution.
        </p>
        <h2>5. Data and File Retention</h2>
        <p>
          Completed project files, high resolution masters, source files, and
          enquiry records are securely archived and{' '}
          <strong>stored for 12 months</strong> following final delivery.
          Clients are advised to download and maintain their own local archives
          upon project completion. After 12 months, project archives are
          systematically deleted from active storage.
        </p>
        <h2>6. Cancellation and Project Delivery</h2>
        <p>
          If ICON GRAPHICS cancels a project or cannot deliver an agreed part of
          the work, the client receives a full refund of all money paid for the
          undelivered work. Any work already completed and delivered is handled
          according to the written project agreement. Client-requested
          cancellations are handled under the agreed scope and cancellation
          terms.
        </p>
        <h2>7. Governing Law and Jurisdiction</h2>
        <p>
          These Terms of Service, all quotation agreements, and any related
          disputes or claims are exclusively governed by, construed, and
          enforced in accordance with the laws of the{' '}
          <strong>Federal Republic of Nigeria</strong>.
        </p>
        <h2>8. Contact &amp; Official Enquiries</h2>
        <p>
          For questions regarding these terms or commercial contracts, contact
          Rapheal Adebayo at{' '}
          <a href="mailto:hello@icongraphics.com.ng">
            hello@icongraphics.com.ng
          </a>{' '}
          or via WhatsApp at <a href={whatsapp()}>+234 808 671 4454</a>.
        </p>
      </article>
    </Layout>
  )
}
