import { createFileRoute } from '@tanstack/react-router'
import { Terms } from '../components/MarketingPage'
export const Route = createFileRoute('/terms')({
  head: () => ({
    meta: [
      { property: 'og:url', content: 'https://icongraphics.com.ng/terms/' },
      { title: 'Terms of Service | ICON GRAPHICS' },
      {
        name: 'description',
        content:
          'Read ICON GRAPHICS payment milestones, monthly service terms, revision scope, delivery conditions and client rights for projects in Nigeria and worldwide.',
      },
      { property: 'og:title', content: 'Terms of Service | ICON GRAPHICS' },
      {
        property: 'og:description', content: 'Read ICON GRAPHICS payment milestones, monthly service terms, revision scope, delivery conditions and client rights for projects in Nigeria and worldwide.',
      },
    ],
    links: [{ rel: 'canonical', href: 'https://icongraphics.com.ng/terms/' }],
  }),
  component: () => <Terms />,
})
