import { createFileRoute } from '@tanstack/react-router'
import { Portfolio } from '../components/MarketingPage'
export const Route = createFileRoute('/portfolio')({
  head: () => ({
    meta: [
      { property: 'og:url', content: 'https://icongraphics.com.ng/portfolio/' },
      { title: 'Portfolio | ICON GRAPHICS' },
      {
        name: 'description',
        content:
          'Explore five confirmed ICON GRAPHICS case studies, with project objectives, creative direction, deliverables and client locations across three countries.',
      },
      { property: 'og:title', content: 'Portfolio | ICON GRAPHICS' },
      {
        property: 'og:description', content: 'Explore five confirmed ICON GRAPHICS case studies, with project objectives, creative direction, deliverables and client locations across three countries.',
      },
    ],
    links: [
      { rel: 'canonical', href: 'https://icongraphics.com.ng/portfolio/' },
    ],
  }),
  validateSearch: (search: Record<string, unknown>) => ({
    category: typeof search.category === 'string' ? search.category : 'all',
  }),
  component: () => <Portfolio initialFilter={Route.useSearch().category} />,
})
