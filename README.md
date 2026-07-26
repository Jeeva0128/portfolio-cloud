# Cloud Portfolio

A modern, high-fidelity portfolio website built with Next.js 16, featuring smooth scroll animations, responsive design, and a polished dark-theme aesthetic inspired by [majd-portfolio.framer.website](https://majd-portfolio.framer.website/).

## Features

- **Smooth Scrolling** — Lenis-powered smooth scroll for a premium browsing experience
- **Scroll-Triggered Animations** — Framer Motion scroll-reveal effects on every section
- **Responsive Design** — Mobile-first layout from 320px to 1920px
- **Dark Theme** — Sleek dark color palette with noise texture background
- **Sections** — Hero, About, Services, Projects, Testimonials, Blog, Contact, Footer
- **Animated Text** — Staggered letter/word animations in the hero section
- **Noise Overlay** — Subtle grain texture for visual depth
- **SEO Friendly** — Semantic HTML, proper meta tags, and accessibility support
- **Reduced Motion** — Respects `prefers-reduced-motion` user preference

## Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| Components | shadcn/ui (New York style) |
| Animations | Framer Motion 12 |
| Smooth Scroll | @studio-freight/lenis |
| Icons | Lucide React |
| ORM | Prisma (SQLite) |
| Package Manager | Bun |

## Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/cloud-portfolio.git
cd cloud-portfolio

# Install dependencies
bun install

# Set up the database
bun run db:push

# Start the development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Development Commands

```bash
bun run dev          # Start dev server on port 3000
bun run lint         # Run ESLint
bun run db:push      # Push Prisma schema to database
bun run db:generate  # Generate Prisma client
bun run db:migrate   # Run Prisma migrations
bun run db:reset     # Reset Prisma database
```

## Build Commands

```bash
bun run build        # Production build
bun run start        # Start production server
```

## Folder Structure

```
cloud-portfolio/
├── prisma/
│   └── schema.prisma          # Database schema
├── public/
│   ├── logo.svg               # Site logo
│   └── robots.txt             # Search engine directives
├── src/
│   ├── app/
│   │   ├── api/route.ts       # API routes
│   │   ├── globals.css        # Global styles & Tailwind
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Main page (all sections)
│   ├── components/
│   │   ├── portfolio/
│   │   │   ├── About.tsx      # About section
│   │   │   ├── AnimatedText.tsx # Text animation utility
│   │   │   ├── Blog.tsx       # Blog section
│   │   │   ├── Contact.tsx    # Contact form section
│   │   │   ├── Footer.tsx     # Sticky footer
│   │   │   ├── Hero.tsx       # Hero with animated title
│   │   │   ├── Navbar.tsx     # Navigation bar
│   │   │   ├── Projects.tsx   # Projects showcase
│   │   │   ├── ScrollReveal.tsx # Scroll-triggered reveal
│   │   │   ├── Services.tsx   # Services grid
│   │   │   ├── SmoothScroller.tsx # Lenis smooth scroll wrapper
│   │   │   └── Testimonials.tsx   # Testimonials section
│   │   └── ui/                # shadcn/ui components
│   ├── data/
│   │   ├── blog.ts            # Blog post data
│   │   ├── profile.ts         # Profile information
│   │   ├── projects.ts        # Project data
│   │   ├── services.ts        # Services data
│   │   ├── socials.ts         # Social links
│   │   └── testimonials.ts    # Testimonial data
│   ├── hooks/
│   │   ├── use-mobile.ts      # Mobile detection hook
│   │   └── use-toast.ts       # Toast notification hook
│   └── lib/
│       ├── db.ts              # Prisma database client
│       └── utils.ts           # Utility functions (cn, etc.)
├── .gitignore
├── components.json             # shadcn/ui configuration
├── eslint.config.mjs           # ESLint configuration
├── next.config.ts              # Next.js configuration
├── package.json                # Dependencies & scripts
├── postcss.config.mjs          # PostCSS configuration
├── tailwind.config.ts          # Tailwind CSS configuration
└── tsconfig.json               # TypeScript configuration
```

## Screenshots

<!-- Add screenshots here -->
<!-- ![Desktop View](screenshots/desktop.png) -->
<!-- ![Mobile View](screenshots/mobile.png) -->

## Customization

All portfolio content is stored in `src/data/` files:

- **Profile** — `src/data/profile.ts` — Name, role, description, email
- **Projects** — `src/data/projects.ts` — Portfolio project entries
- **Services** — `src/data/services.ts` — Service offerings
- **Testimonials** — `src/data/testimonials.ts` — Client testimonials
- **Blog** — `src/data/blog.ts` — Blog post entries
- **Socials** — `src/data/socials.ts` — Social media links

Edit these files to customize the content to your own portfolio.

## License

MIT License — see [LICENSE](LICENSE) for details.
