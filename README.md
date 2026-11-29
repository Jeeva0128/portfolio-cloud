# Jeevanandan — Cloud Engineering Portfolio

**Live Demo**: [https://jeevanandan.me](https://jeevanandan.me)

A modern, high-fidelity portfolio website built from the ground up to showcase my skills, projects, and experience as a Cloud Engineer. Designed with a sleek, minimalist dark aesthetic to reflect modern cloud infrastructure and DevOps principles.

## Features

- **Custom Built** — Fully custom React components with zero reliance on drag-and-drop website builders
- **Performance Optimized** — Next.js 16 App Router for blazing-fast load times and SEO
- **Dynamic Animations** — Framer Motion for buttery-smooth scroll reveals and complex staggered character decoding effects
- **Editorial About Section** — Responsive profile layout with a portrait, animated scroll reveals, and a call to action linking to Contact
- **Smart Contact Form** — Built-in DNS MX record validation to stop spam at the source without forcing user friction
- **Responsive Architecture** — Mobile-first, fully fluid layout scaling gracefully from 320px to ultra-wide 4K displays
- **Premium Aesthetics** — Glassmorphism, noise overlays, and a curated high-contrast typography system

## Tech Stack

- **Framework**: Next.js 16 (React)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Validation**: Node.js Native DNS (MX checking)
- **Deployment**: Vercel / GoDaddy

## Getting Started

First, install the dependencies:

```bash
npm install
```

Next, set up your local environment variables:
1. Copy `.env.example` to `.env.local`
2. Add your FormSubmit API endpoint to `NEXT_PUBLIC_FORMSUBMIT_URL`

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Structure Highlights

- `/src/app`: Next.js App Router layout and pages
- `/src/components/portfolio`: All custom UI components (Hero, Navbar, About, Projects, Contact, etc.)
- `/src/data`: Centralized content files allowing easy updates to projects, blogs, and profile data without touching UI code; the About section's greeting and copy are configured in `profile.ts`
- `/src/app/actions`: Backend Server Actions for secure processing (like email domain validation)

## License

© 2026 Jeevanandan. All rights reserved.
