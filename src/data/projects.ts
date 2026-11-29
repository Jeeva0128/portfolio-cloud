export interface Project {
  title: string
  category: string
  image: string
  href?: string
}

export const projects: Project[] = [
  {
    title: 'Docker-web app',
    category: 'Miniproject',
    image: '/taskflow-cover.svg',
    href: '/taskflow',
  },
  {
    title: 'Serverless URL Shortener',
    category: 'Software Engineering · Serverless & Infrastructure as Code',
    image: '/url-shortener-cover.svg',
    href: '/url-shortener',
  },
  {
    title: 'Kavi',
    category: 'AI Pipeline',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
  },
  {
    title: 'PostWing',
    category: 'Social Media Scheduler',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
  },
]
