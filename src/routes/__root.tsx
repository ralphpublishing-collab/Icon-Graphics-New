import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { site, services, socials, teamMembers } from '../data/site'
import { NotFoundPage } from '../components/NotFoundPage'

import '../styles.css'

const siteName = site.name
const siteDescription = site.description

export const Route = createRootRoute({
  notFoundComponent: NotFoundPage,
  head: () => ({
    links: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'icon', type: 'image/png', sizes: '64x64', href: '/favicon.png' },
      { rel: 'apple-touch-icon', href: '/img/logo-3d.png' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=Manrope:wght@400;500;600;700;800&display=swap',
      },
    ],
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        name: 'theme-color',
        content: '#050507',
      },
      {
        title: siteName,
      },
      {
        name: 'description',
        content: siteDescription,
      },
      { property: 'og:site_name', content: 'ICON GRAPHICS' },
      { property: 'og:locale', content: 'en_NG' },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:title',
        content: siteName,
      },
      {
        property: 'og:description',
        content: siteDescription,
      },
      {
        property: 'og:image',
        content: 'https://icongraphics.com.ng/img/og-card.png',
      },
      {
        property: 'og:image:type',
        content: 'image/png',
      },
      {
        property: 'og:image:width',
        content: '1200',
      },
      {
        property: 'og:image:height',
        content: '630',
      },
      {
        property: 'og:image:alt',
        content:
          'ICON GRAPHICS – Creative, Media and Digital Solutions with original multicoloured iG logo',
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content: siteName,
      },
      {
        name: 'twitter:description',
        content: siteDescription,
      },
      {
        name: 'twitter:image',
        content: 'https://icongraphics.com.ng/img/og-card.png',
      },
      {
        name: 'twitter:image:alt',
        content:
          'ICON GRAPHICS – Creative, Media and Digital Solutions with original multicoloured iG logo',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebSite',
                  '@id': 'https://icongraphics.com.ng/#website',
                  url: 'https://icongraphics.com.ng/',
                  name: 'ICON GRAPHICS',
                  description: siteDescription,
                  inLanguage: 'en-NG',
                  publisher: { '@id': 'https://icongraphics.com.ng/#organization' },
                },
                {
                  '@type': ['Organization', 'ProfessionalService'],
                  '@id': 'https://icongraphics.com.ng/#organization',
                  name: 'ICON GRAPHICS',
                  url: 'https://icongraphics.com.ng/',
                  description: site.description,
                  slogan: 'Design. Create. Produce. Connect.',
                  logo: 'https://icongraphics.com.ng/img/logo.png',
                  image: 'https://icongraphics.com.ng/img/og-card.png',
                  email: 'hello@icongraphics.com.ng',
                  telephone: '+2348086714454',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Ilorin',
                    addressRegion: 'Kwara State',
                    addressCountry: 'NG',
                  },
                  areaServed: [
                    { '@type': 'City', name: 'Ilorin' },
                    { '@type': 'AdministrativeArea', name: 'Kwara State' },
                    { '@type': 'Country', name: 'Nigeria' },
                    { '@type': 'Place', name: 'Worldwide (remote services)' },
                  ],
                  contactPoint: {
                    '@type': 'ContactPoint',
                    telephone: '+2348086714454',
                    email: 'hello@icongraphics.com.ng',
                    contactType: 'sales',
                    availableLanguage: ['English'],
                  },
                  sameAs: socials.map(([, url]) => url),
                  founder: { '@id': 'https://icongraphics.com.ng/#person-rapheal-adebayo' },
                  employee: teamMembers.map((member) => ({ '@id': 'https://icongraphics.com.ng/#person-' + member.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') })),
                },
                ...teamMembers.map((member) => ({
                  '@type': 'Person',
                  '@id': 'https://icongraphics.com.ng/#person-' + member.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                  name: member.name,
                  jobTitle: member.role,
                  worksFor: { '@id': 'https://icongraphics.com.ng/#organization' },
                  ...(member.isFounder ? { url: 'https://icongraphics.com.ng/founder/', image: 'https://icongraphics.com.ng' + member.photo } : {}),
                  ...((member.linkedinUrl || member.portfolioUrl) ? { sameAs: [member.linkedinUrl, member.portfolioUrl].filter(Boolean) } : {}),
                })),
                ...services.map((service) => ({
                  '@type': 'Service',
                  name: service.title,
                  description: service.description,
                  url: 'https://icongraphics.com.ng/services/#' + service.id,
                  provider: {
                    '@id': 'https://icongraphics.com.ng/#organization',
                  },
                })),
              ],
            }).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
