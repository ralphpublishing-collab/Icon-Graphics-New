import { createFileRoute } from '@tanstack/react-router'
import { BusinessPolicy } from '../components/UpgradePages'
export const Route = createFileRoute('/project-delivery')({
  head: () => ({
    meta: [
      { title: 'Project Delivery Policy | ICON GRAPHICS' },
      {
        name: 'description',
        content:
          'Review ICON GRAPHICS project milestones, 50/50 one-off payment, monthly advance payments, revisions, file handover and ownership terms.',
      },
      {
        property: 'og:title',
        content: 'Project Delivery Policy | ICON GRAPHICS',
      },
      {
        property: 'og:description', content: 'Review ICON GRAPHICS project milestones, 50/50 one-off payment, monthly advance payments, revisions, file handover and ownership terms.',
      },
      {
        property: 'og:url',
        content: 'https://icongraphics.com.ng/project-delivery/',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: 'https://icongraphics.com.ng/project-delivery/',
      },
    ],
  }),
  component: () => <BusinessPolicy delivery />,
})
