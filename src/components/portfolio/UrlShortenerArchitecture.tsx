'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  Boxes,
  CheckCircle2,
  CircleDot,
  Cloud,
  Code2,
  Database,
  Globe2,
  KeyRound,
  Layers,
  LockKeyhole,
  Network,
  ShieldCheck,
  UserRound,
  Zap,
} from 'lucide-react'

type NodeKind = 'runtime' | 'managed' | 'container' | 'external'

type DiagramNodeProps = {
  id: string
  eyebrow: string
  title: string
  detail: string
  icon: typeof Cloud
  kind: NodeKind
  status: 'current' | 'persistent'
  onHover: (id: string | null) => void
  tooltip: string
}

const tooltipCopy: Record<string, string> = {
  user: 'Browser client sending HTTPS requests and CORS preflights from the Leptos WASM app or directly hitting short.jeevanandan.me.',
  vercel: 'Rust + Leptos (CSR) compiled to WebAssembly via Trunk and served statically on Vercel.',
  apigw: 'HTTP API Gateway v2 mapped to custom domain short.jeevanandan.me with ACM TLS.',
  create: 'Python 3.13 Lambda handler (create_url) scoped strictly to dynamodb:PutItem.',
  redirect: 'Python 3.13 Lambda handler (redirect_url) scoped strictly to dynamodb:GetItem.',
  dynamodb: 'Amazon DynamoDB in PAY_PER_REQUEST mode for zero-idle-cost short-code lookups.',
  acm: 'ACM TLS certificate and custom domain mapping for short.jeevanandan.me.',
  s3state: 'Remote Terraform S3 state backend keeping foundation/ and app/terraform/ decoupled.',
}

function DiagramNode({
  id,
  eyebrow,
  title,
  detail,
  icon: Icon,
  kind,
  status,
  onHover,
  tooltip,
}: DiagramNodeProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      className="relative group"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-50px' }}
      transition={{ duration: 0.65, ease: [0.25, 1, 0.5, 1] }}
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
    >
      <motion.div
        className={`diagram-node diagram-node-${kind}`}
        tabIndex={0}
        aria-describedby={`${id}-tooltip`}
        animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <div className="flex items-start justify-between gap-3">
          <span className="diagram-icon">
            <Icon size={19} strokeWidth={1.8} />
          </span>
          <span
            className={`diagram-status ${
              status === 'current'
                ? 'diagram-status-current'
                : 'diagram-status-explored'
            }`}
          >
            {status === 'current' ? 'Live' : 'Persistent'}
          </span>
        </div>
        <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
          {eyebrow}
        </p>
        <h3 className="mt-1 text-sm font-semibold text-white">{title}</h3>
        <p className="mt-2 text-xs leading-relaxed text-white/55">{detail}</p>
      </motion.div>
      <div id={`${id}-tooltip`} role="tooltip" className="diagram-tooltip">
        {tooltip}
      </div>
    </motion.div>
  )
}

function FlowArrow({
  label,
  dashed = false,
  vertical = false,
}: {
  label?: string
  dashed?: boolean
  vertical?: boolean
}) {
  return (
    <div
      className={`flow-arrow ${vertical ? 'flow-arrow-vertical' : ''} ${
        dashed ? 'flow-arrow-dashed' : ''
      }`}
      aria-hidden="true"
    >
      {label && <span>{label}</span>}
      {vertical ? <ArrowDown size={18} /> : <ArrowRight size={18} />}
    </div>
  )
}

export default function UrlShortenerArchitecture() {
  const [activeNode, setActiveNode] = useState<string | null>(null)

  return (
    <section
      id="architecture"
      className="taskflow-architecture relative overflow-hidden bg-[#111] px-6 py-24 text-white md:px-12 md:py-32 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#eb4d6d]">
              02 / System Architecture
            </p>
            <h2
              className="text-4xl font-extrabold tracking-tight md:text-6xl"
              style={{ fontFamily: 'var(--font-archivo)' }}
            >
              Serverless request path, end to end.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/55">
              A client-side Rust &amp; Leptos WebAssembly frontend on Vercel
              communicates over HTTPS with HTTP API Gateway v2 on{' '}
              <span className="font-mono text-white/80">
                short.jeevanandan.me
              </span>
              , routing to least-privilege Python 3.13 Lambda functions backed
              by on-demand DynamoDB.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/45">
            <CircleDot size={13} className="text-[#eb4d6d]" /> Zero-idle-cost
            production path
          </div>
        </div>

        <div className="architecture-board">
          <div
            className="architecture-grid"
            aria-label="Serverless URL Shortener production architecture"
          >
            <div className="boundary boundary-client">
              <span className="boundary-label">Client</span>
              <DiagramNode
                id="user"
                eyebrow="Internet"
                title="User browser"
                detail="HTTPS & CORS preflight"
                icon={UserRound}
                kind="external"
                status="current"
                onHover={setActiveNode}
                tooltip={tooltipCopy.user}
              />
            </div>

            <FlowArrow label="HTTPS" />

            <div className="boundary boundary-vercel">
              <span className="boundary-label">Vercel</span>
              <DiagramNode
                id="vercel"
                eyebrow="WASM CSR · Trunk"
                title="Rust + Leptos UI"
                detail="url-shortner-ui-8m49-woad.vercel.app"
                icon={Globe2}
                kind="managed"
                status="current"
                onHover={setActiveNode}
                tooltip={tooltipCopy.vercel}
              />
            </div>

            <FlowArrow label="CORS + HTTPS" />

            <div className="boundary boundary-aws">
              <span className="boundary-label">AWS Cloud</span>
              <div className="aws-host">
                <DiagramNode
                  id="apigw"
                  eyebrow="Custom Domain · ACM TLS"
                  title="HTTP API Gateway v2"
                  detail="short.jeevanandan.me"
                  icon={Cloud}
                  kind="runtime"
                  status="current"
                  onHover={setActiveNode}
                  tooltip={tooltipCopy.apigw}
                />
                <div className="docker-boundary">
                  <span className="nested-label">
                    <Zap size={12} /> Python 3.13 Lambdas · Least-Privilege IAM
                  </span>
                  <div className="api-stack grid gap-2 sm:grid-cols-2">
                    <div>
                      <DiagramNode
                        id="create"
                        eyebrow="POST /"
                        title="create_url"
                        detail="IAM: dynamodb:PutItem"
                        icon={Code2}
                        kind="container"
                        status="current"
                        onHover={setActiveNode}
                        tooltip={tooltipCopy.create}
                      />
                    </div>
                    <div>
                      <DiagramNode
                        id="redirect"
                        eyebrow="GET /{id}"
                        title="redirect_url"
                        detail="IAM: dynamodb:GetItem"
                        icon={ShieldCheck}
                        kind="container"
                        status="current"
                        onHover={setActiveNode}
                        tooltip={tooltipCopy.redirect}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-[10px] text-white/40">
                <span className="infra-chip">Per-function IAM</span>
                <span className="infra-chip">CORS preflight</span>
              </div>
            </div>

            <FlowArrow label="PutItem / GetItem" />

            <div className="boundary boundary-atlas">
              <span className="boundary-label">AWS Persistence</span>
              <DiagramNode
                id="dynamodb"
                eyebrow="PAY_PER_REQUEST"
                title="DynamoDB"
                detail="Zero provisioned capacity"
                icon={Database}
                kind="managed"
                status="current"
                onHover={setActiveNode}
                tooltip={tooltipCopy.dynamodb}
              />
              <div className="mt-3 border-t border-white/10 pt-3 text-[11px] text-white/50">
                <div className="mb-2 flex items-center gap-2 text-white/70">
                  <LockKeyhole size={12} /> Scoped table access
                </div>
                <span className="mr-2">PutItem (write)</span>
                <span>GetItem (read)</span>
              </div>
            </div>
          </div>

          <div
            className="mobile-architecture"
            aria-label="Serverless URL Shortener architecture on mobile"
          >
            <div className="mobile-boundary">
              <span className="boundary-label">Client</span>
              <DiagramNode
                id="mobile-user"
                eyebrow="Internet"
                title="User browser"
                detail="HTTPS & CORS preflight"
                icon={UserRound}
                kind="external"
                status="current"
                onHover={setActiveNode}
                tooltip={tooltipCopy.user}
              />
            </div>
            <FlowArrow label="HTTPS" vertical />
            <div className="mobile-boundary">
              <span className="boundary-label">Vercel · WASM CSR</span>
              <DiagramNode
                id="mobile-vercel"
                eyebrow="Rust + Leptos"
                title="Frontend UI"
                detail="Compiled via Trunk"
                icon={Globe2}
                kind="managed"
                status="current"
                onHover={setActiveNode}
                tooltip={tooltipCopy.vercel}
              />
            </div>
            <FlowArrow label="CORS + HTTPS" vertical />
            <div className="mobile-boundary">
              <span className="boundary-label">AWS Cloud · API Gateway v2</span>
              <DiagramNode
                id="mobile-apigw"
                eyebrow="short.jeevanandan.me"
                title="Python 3.13 Lambdas"
                detail="create_url (PutItem) · redirect_url (GetItem)"
                icon={Zap}
                kind="container"
                status="current"
                onHover={setActiveNode}
                tooltip={tooltipCopy.apigw}
              />
            </div>
            <FlowArrow label="PutItem / GetItem" vertical />
            <div className="mobile-boundary">
              <span className="boundary-label">AWS Persistence</span>
              <DiagramNode
                id="mobile-dynamodb"
                eyebrow="PAY_PER_REQUEST"
                title="DynamoDB"
                detail="Zero-idle-cost lookups"
                icon={Database}
                kind="managed"
                status="current"
                onHover={setActiveNode}
                tooltip={tooltipCopy.dynamodb}
              />
            </div>
          </div>

          <div className="architecture-note">
            <CheckCircle2 size={15} className="text-emerald-400" />
            <span>
              Hover or focus any node to inspect its role. Write and read
              paths are isolated with per-function IAM policies.
            </span>
          </div>
          {activeNode && (
            <span className="sr-only" aria-live="polite">
              Focused architecture component: {activeNode}
            </span>
          )}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <motion.div
            className="subflow-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
          >
            <div className="subflow-title">
              <KeyRound size={15} /> Create Short URL Flow (POST /)
            </div>
            <div className="subflow-steps">
              <span>1 Browser</span>
              <ArrowRight size={13} />
              <span>2 Leptos WASM</span>
              <ArrowRight size={13} />
              <span>3 CORS Preflight</span>
              <ArrowRight size={13} />
              <span>4 API Gateway v2</span>
              <ArrowRight size={13} />
              <span>5 create_url (PutItem)</span>
              <ArrowRight size={13} />
              <span>6 DynamoDB</span>
            </div>
          </motion.div>

          <motion.div
            className="subflow-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 1, 0.5, 1] }}
          >
            <div className="subflow-title">
              <Network size={15} /> Redirect Resolution Flow (GET /&#123;id&#125;)
            </div>
            <div className="subflow-steps">
              <span>1 short.jeevanandan.me/&#123;id&#125;</span>
              <ArrowRight size={13} />
              <span>2 ACM TLS + API GW</span>
              <ArrowRight size={13} />
              <span>3 redirect_url (GetItem)</span>
              <ArrowRight size={13} />
              <span>4 DynamoDB</span>
              <ArrowRight size={13} />
              <span>5 HTTP Redirect</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export function TerraformLayersSection() {
  const [, setActiveNode] = useState<string | null>(null)

  return (
    <section className="bg-[#faf7f3] px-6 py-24 text-[#111] md:px-12 md:py-32 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#eb4d6d]">
            03 / Infrastructure as Code
          </p>
          <h2
            className="text-4xl font-extrabold tracking-tight md:text-5xl"
            style={{ fontFamily: 'var(--font-archivo)' }}
          >
            Split Terraform state: persistent foundation, ephemeral app.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#111]/65">
            Infrastructure is separated into a long-lived{' '}
            <span className="font-mono text-sm text-[#111]">foundation/</span>{' '}
            layer and an independently deployable{' '}
            <span className="font-mono text-sm text-[#111]">
              app/terraform/
            </span>{' '}
            stack so tearing down or iterating on compute never risks TLS
            certificates or custom domain DNS mappings.
          </p>
        </div>

        <div className="deployment-board">
          <div className="deployment-header">
            <span>
              <Layers size={15} /> Modular Terraform Topology
            </span>
            <span>
              Remote State: <strong>S3 Backend</strong>
            </span>
          </div>

          <div
            className="deployment-flow"
            aria-label="Terraform foundation and application layers"
          >
            <DiagramNode
              id="tf-s3"
              eyebrow="Remote State"
              title="S3 State Backend"
              detail="Isolated state files per layer"
              icon={Database}
              kind="managed"
              status="persistent"
              onHover={setActiveNode}
              tooltip={tooltipCopy.s3state}
            />
            <FlowArrow label="Provisions" dashed />
            <DiagramNode
              id="tf-foundation"
              eyebrow="foundation/"
              title="ACM + Domain"
              detail="TLS cert & short.jeevanandan.me"
              icon={LockKeyhole}
              kind="runtime"
              status="persistent"
              onHover={setActiveNode}
              tooltip={tooltipCopy.acm}
            />
            <FlowArrow label="Outputs" dashed />
            <DiagramNode
              id="tf-app"
              eyebrow="app/terraform/"
              title="App Stack"
              detail="Ephemeral serverless compute"
              icon={Boxes}
              kind="container"
              status="current"
              onHover={setActiveNode}
              tooltip="Reads foundation outputs to attach API Gateway v2 routes to the custom domain."
            />
            <FlowArrow label="Manages" dashed />
            <div className="explored-cluster">
              <span className="nested-label">
                <Cloud size={12} /> Ephemeral AWS Resources
              </span>
              <div className="grid gap-3 sm:grid-cols-2">
                <DiagramNode
                  id="tf-lambdas"
                  eyebrow="Compute + IAM"
                  title="Lambdas & Roles"
                  detail="create_url + redirect_url"
                  icon={ShieldCheck}
                  kind="container"
                  status="current"
                  onHover={setActiveNode}
                  tooltip="Separate least-privilege IAM roles for PutItem vs GetItem."
                />
                <DiagramNode
                  id="tf-ddb"
                  eyebrow="Data"
                  title="DynamoDB Table"
                  detail="PAY_PER_REQUEST billing"
                  icon={Database}
                  kind="managed"
                  status="current"
                  onHover={setActiveNode}
                  tooltip={tooltipCopy.dynamodb}
                />
              </div>
            </div>
          </div>

          <div className="deployment-warning">
            <ShieldCheck size={15} />
            <span>
              <strong>foundation/</strong> persists across{' '}
              <code>terraform destroy</code> runs on{' '}
              <strong>app/terraform/</strong>, preventing ACM certificate
              re-validation delays.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
