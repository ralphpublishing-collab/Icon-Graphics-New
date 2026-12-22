import { Layout } from './MarketingPage'

export function NotFoundPage() {
  return (
    <Layout>
      <section className="section">
        <div className="wrap notfound-section">
          <span className="kicker">404 · Page Not Found</span>
          <h1>
            This page has moved <em>or does not exist.</em>
          </h1>
          <p>
            The link you followed may be outdated or mistyped. Return home or
            explore our services and portfolio below.
          </p>
          <div className="action-row">
            <a className="btn btn-primary" href="/">
              Return Home
            </a>
            <a className="btn btn-secondary" href="/portfolio/">
              Explore Portfolio
            </a>
          </div>
        </div>
      </section>
    </Layout>
  )
}
