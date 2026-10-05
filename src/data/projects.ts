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
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&h=750&fit=crop&auto=format',
    href: '/taskflow',
  },
  {
    title: 'Najm',
    category: 'SaaS Infrastructure',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop',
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
