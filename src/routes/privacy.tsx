import { createFileRoute } from '@tanstack/react-router'
import { Privacy } from '../components/MarketingPage'
export const Route = createFileRoute('/privacy')({
  head: () => ({
    meta: [
      { property: 'og:url', content: 'https://icongraphics.com.ng/privacy/' },
      { title: 'Privacy Policy | ICON GRAPHICS' },
      {
        name: 'description',
        content:
          'How ICON GRAPHICS handles project enquiries, newsletter subscriptions, reference files and AI-assisted Creative Studio inputs under the Nigeria Data Protection Act 2023.',
      },
      { property: 'og:title', content: 'Privacy Policy | ICON GRAPHICS' },
      {
        property: 'og:description', content: 'How ICON GRAPHICS handles project enquiries, newsletter subscriptions, reference files and AI-assisted Creative Studio inputs under the Nigeria Data Protection Act 2023.',
      },
    ],
    links: [{ rel: 'canonical', href: 'https://icongraphics.com.ng/privacy/' }],
  }),
  component: () => <Privacy />,
})
