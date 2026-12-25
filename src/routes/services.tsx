import { createFileRoute } from '@tanstack/react-router'
import { Services } from '../components/MarketingPage'
export const Route = createFileRoute('/services')({
  head: () => ({
    meta: [
      { property: 'og:url', content: 'https://icongraphics.com.ng/services/' },
      { title: 'Branding, Graphic Design & Digital Services | ICON GRAPHICS' },
      {
        name: 'description',
        content:
          'Explore ICON GRAPHICS branding, graphic design, web design, video production, photography, digital marketing and audio services for businesses and creators.',
      },
      {
        property: 'og:title',
        content: 'Branding, Graphic Design & Digital Services | ICON GRAPHICS',
      },
      {
        property: 'og:description',
        content:
          'Explore ICON GRAPHICS branding, graphic design, web design, video production, photography, digital marketing and audio services for businesses and creators.',
      },
    ],
    links: [{ rel: 'canonical', href: 'https://icongraphics.com.ng/services/' }],
  }),
  component: () => <Services />,
})
