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
    title: 'Cloud Engineering',
    labels: ['AWS', 'Azure', 'Cloud'],
    items: [
      { name: 'Cloud Infrastructure' },
      { name: 'Virtual Networks (VPC)' },
      { name: 'IAM & Security' },
      { name: 'Cloud Architecture' },
    ],
  },
  {
    title: 'DevOps & Automation',
    labels: ['Docker', 'CI/CD', 'Automation'],
    items: [
      { name: 'Docker Containers' },
      { name: 'CI/CD Pipelines' },
      { name: 'Infrastructure as Code' },
      { name: 'Linux Automation' },
    ],
  },
  {
    title: 'Backend & APIs',
    labels: ['Node.js', 'Express', 'REST'],
    items: [
      { name: 'REST API Development' },
      { name: 'Authentication' },
      { name: 'Database Integration' },
      { name: 'Cloud Deployment' },
    ],
  },
]