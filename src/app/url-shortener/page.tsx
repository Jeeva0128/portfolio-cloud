import Link from 'next/link'
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  Github,
  Globe,
  Layers,
  ShieldCheck,
} from 'lucide-react'
import UrlShortenerArchitecture, {
  TerraformLayersSection,
} from '@/components/portfolio/UrlShortenerArchitecture'
import AnimatedText from '@/components/portfolio/AnimatedText'
import ScrollReveal from '@/components/portfolio/ScrollReveal'
import SmoothScroller from '@/components/portfolio/SmoothScroller'

export const metadata = {
  title: 'Serverless URL Shortener Architecture',
  description:
    'Zero-idle-cost URL shortener pairing a Rust & Leptos WebAssembly frontend on Vercel with AWS Lambda, HTTP API Gateway v2, and DynamoDB provisioned via Terraform.',
}

const LINKS = {
  demo: 'https://url-shortner-ui-8m49-woad.vercel.app/',
  endpoint: 'https://short.jeevanandan.me',
  frontendRepo: 'https://github.com/Jeeva0128/URL-SHORTNER-UI',
  backendRepo: 'https://github.com/Jeeva0128/URL-SHORTNER',
}

const TECH_TAGS = [
  'Rust',
  'Leptos',
  'WebAssembly',
  'Python 3.13',
  'AWS Lambda',
  'API Gateway v2',
  'DynamoDB',
  'Terraform',
  'ACM',
  'Vercel',
]

export default function UrlShortenerCaseStudy() {
  return (
    <SmoothScroller>
      <main className="min-h-screen bg-[#faf7f3]">
        <header className="border-b border-[#111]/10 px-6 py-5 md:px-12 lg:px-20">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111] transition-opacity hover:opacity-60"
            >
              <ArrowLeft size={16} /> Jeevanandan / Work
            </Link>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#111]/40">
              Case study 02
            </span>
          </div>
        </header>

        <ScrollReveal>
          <section className="px-6 pb-24 pt-20 md:px-12 md:pb-32 md:pt-32 lg:px-20">
            <div className="mx-auto max-w-7xl">
              <div className="max-w-4xl">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#eb4d6d]">
                  Serverless URL Shortener · Software Engineering · Serverless
                  &amp; Infrastructure as Code
                </p>
                <AnimatedText
                  as="h1"
                  className="text-5xl font-extrabold tracking-tight md:text-8xl"
                  text="Zero-idle-cost URL shortening on Rust, WASM, and AWS."
                />
                <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#111]/65">
                  Zero-idle-cost URL shortener pairing a client-side Rust &amp;
                  Leptos WebAssembly frontend on Vercel with a modular AWS
                  Lambda, HTTP API Gateway v2, and DynamoDB backend provisioned
                  via Terraform (<code>foundation/</code> and{' '}
                  <code>app/terraform/</code>) on{' '}
                  <code>short.jeevanandan.me</code>.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={LINKS.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111] px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                >
                  Live Demo / UI <ArrowUpRight size={15} />
                </a>
                <a
                  href={LINKS.endpoint}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#111]/15 px-5 py-3 text-sm font-semibold text-[#111] transition-colors hover:bg-[#111] hover:text-white"
                >
                  <Globe size={15} /> short.jeevanandan.me
                </a>
                <a
                  href={LINKS.frontendRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#111]/15 px-5 py-3 text-sm font-semibold text-[#111] transition-colors hover:bg-[#111] hover:text-white"
                >
                  <Github size={15} /> Frontend Repo
                </a>
                <a
                  href={LINKS.backendRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#111]/15 px-5 py-3 text-sm font-semibold text-[#111] transition-colors hover:bg-[#111] hover:text-white"
                >
                  <Github size={15} /> Backend &amp; Terraform Repo
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {TECH_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#111]/10 bg-white/60 px-3 py-1 text-xs font-medium text-[#111]/75"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-16 grid max-w-4xl gap-4 sm:grid-cols-3">
                <div className="case-stat">
                  <Code2 size={17} />
                  <strong>Rust + Leptos (CSR)</strong>
                  <span>Compiled to WebAssembly via Trunk</span>
                </div>
                <div className="case-stat">
                  <ShieldCheck size={17} />
                  <strong>Python 3.13 Lambdas</strong>
                  <span>Per-function least-privilege IAM</span>
                </div>
                <div className="case-stat">
                  <Layers size={17} />
                  <strong>Split Terraform IaC</strong>
                  <span>foundation/ &amp; app/terraform/</span>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <UrlShortenerArchitecture />
        </ScrollReveal>

        <ScrollReveal>
          <TerraformLayersSection />
        </ScrollReveal>

        <ScrollReveal>
          <section className="bg-[#111] px-6 py-24 text-white md:px-12 md:py-32 lg:px-20">
            <div className="mx-auto max-w-7xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#eb4d6d]">
                04 / Key Engineering &amp; Security Highlights
              </p>
              <div className="grid gap-10 md:grid-cols-3">
                <div>
                  <h2
                    className="text-2xl font-bold"
                    style={{ fontFamily: 'var(--font-archivo)' }}
                  >
                    Rust &amp; Leptos WebAssembly UI
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">
                    Built the UI in Rust with Leptos (CSR) compiled to
                    WebAssembly via Trunk and deployed on Vercel, handling
                    cross-origin preflight requests cleanly against{' '}
                    <code>short.jeevanandan.me</code>.
                  </p>
                </div>
                <div>
                  <h2
                    className="text-2xl font-bold"
                    style={{ fontFamily: 'var(--font-archivo)' }}
                  >
                    Least-Privilege Serverless Compute
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">
                    Implemented Python 3.13 Lambda handlers (
                    <code>create_url</code> and <code>redirect_url</code>)
                    behind HTTP API Gateway v2 with per-function least-privilege
                    IAM roles (<code>dynamodb:PutItem</code> vs.{' '}
                    <code>dynamodb:GetItem</code>) and{' '}
                    <code>PAY_PER_REQUEST</code> DynamoDB lookups.
                  </p>
                </div>
                <div>
                  <h2
                    className="text-2xl font-bold"
                    style={{ fontFamily: 'var(--font-archivo)' }}
                  >
                    Layered Terraform State
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">
                    Split Terraform into a persistent <code>foundation/</code>{' '}
                    layer (ACM TLS certificate, custom domain mapping, S3
                    state) and an ephemeral <code>app/terraform/</code>{' '}
                    application stack.
                  </p>
                </div>
              </div>

              <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8">
                <p className="text-sm text-white/50">
                  Live deployment, custom shortener domain, and both source
                  repositories.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={LINKS.frontendRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white hover:text-[#111]"
                  >
                    <Github size={15} /> Frontend Repo
                  </a>
                  <a
                    href={LINKS.backendRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white hover:text-[#111]"
                  >
                    <Github size={15} /> Backend Repo
                  </a>
                  <a
                    href={LINKS.endpoint}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white hover:text-[#111]"
                  >
                    <Globe size={15} /> short.jeevanandan.me
                  </a>
                  <a
                    href={LINKS.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#eb4d6d] px-4 py-2 text-sm font-semibold hover:bg-[#f26782]"
                  >
                    Live Demo <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>
      </main>
    </SmoothScroller>
  )
}
