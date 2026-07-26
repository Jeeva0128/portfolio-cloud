export interface ServiceItem {
  name: string
}
export interface ServiceCategory {
  title: string
  items: ServiceItem[]
  labels: string[]
}
export const services: ServiceCategory[] = [
  {
    title: 'Website Migration',
    labels: ['Startup', 'Agency', 'SaaS'],
    items: [
      { name: 'Web Migration' },
      { name: 'Optimization' },
      { name: 'Framer Rebuild' },
      { name: 'Framer Templates' },
    ],
  },
  {
    title: 'Frontend Development',
    labels: [],
    items: [
      { name: 'UI Dev' },
      { name: 'Responsive Layouts' },
      { name: 'Web Performance' },
    ],
  },
  {
    title: 'Product Consulting',
    labels: [],
    items: [
      { name: 'Product Direction' },
      { name: 'Web Strategy' },
      { name: 'Technical Guidance' },
    ],
  },
]
