export interface BlogPost {
  title: string
  date: string
  description: string
  image: string
}
export const blogPosts: BlogPost[] = [
  {
    title: 'Designing Secure Cloud Foundations',
    date: 'May 5, 2025',
    description: 'How strong network boundaries, IAM, and architecture choices build reliable cloud systems.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop',
  },
  {
    title: 'Cloud Automation and Delivery Pipelines',
    date: 'Jun 16, 2025',
    description: 'Why infrastructure automation, CI/CD, and container workflows improve speed and consistency.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop',
  },
]
