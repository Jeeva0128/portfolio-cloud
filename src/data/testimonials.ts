export interface Testimonial {
  title: string
  body: string
  highlights: string[]
  footer: string
}
export const testimonials: Testimonial[] = [
  {
    title: 'Cloud Infrastructure',
    body: 'I design and build scalable cloud infrastructure while learning modern cloud platforms and best practices.',
    highlights: [
      'AWS Cloud',
      'Amazon EC2',
      'Amazon S3',
      'IAM',
      'Virtual Private Cloud (VPC)',
      'Linux Administration',
      'Networking Fundamentals',
      'Cloud Architecture',
    ],
    footer: 'Focused on building secure and scalable cloud environments.',
  },
  {
    title: 'DevOps & Backend',
    body: 'I build backend services and automate development workflows using modern DevOps practices.',
    highlights: [
      'Docker',
      'Git & GitHub',
      'CI/CD Pipelines',
      'Node.js',
      'Express.js',
      'REST APIs',
      'Bash Scripting',
      'Infrastructure as Code',
    ],
    footer: 'Passionate about automation, reliability and continuous improvement.',
  },
]
