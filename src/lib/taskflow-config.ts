const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim() || process.env.NEXT_PUBLIC_TASKFLOW_API_URL?.trim();

export const taskflowConfig = {
  apiBaseUrl: configuredApiUrl || '',
  demoUrl: 'https://docker-ecs-app.vercel.app/',
  githubUrl: 'https://github.com/Jeeva0128/Docker-ECS-App',
}
