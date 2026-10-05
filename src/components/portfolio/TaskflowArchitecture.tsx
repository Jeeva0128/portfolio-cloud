'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  Boxes,
  Box,
  CheckCircle2,
  CircleDot,
  Cloud,
  Code2,
  Container,
  Database,
  Github,
  Globe2,
  KeyRound,
  LockKeyhole,
  Network,
  Package,
  Server,
  UserRound,
} from 'lucide-react'

type NodeKind = 'runtime' | 'managed' | 'container' | 'external'

type DiagramNodeProps = {
  id: string
  eyebrow: string
  title: string
  detail: string
  icon: typeof Server
  kind: NodeKind
  status: 'current' | 'explored'
  onHover: (id: string | null) => void
  tooltip: string
}

const tooltipCopy: Record<string, string> = {
  vercel: 'Hosts the React / Next.js frontend and serves the browser experience.',
  ec2: 'Documented backend host. The current deployment runs the API through Docker on EC2.',
  docker: 'Packages the API and its runtime dependencies into a repeatable container.',
  api: 'Node.js + Express REST API on port 3000 for auth and task CRUD operations.',
  atlas: 'Managed external database for users and tasks. It is outside the AWS boundary.',
  ecr: 'Configured registry path for publishing the Docker image during AWS exploration.',
  ecs: 'Container orchestration experiment; not presented as the current serving path.',
  fargate: 'Serverless ECS compute option explored for running the image without managing hosts.',
}

function DiagramNode({ id, eyebrow, title, detail, icon: Icon, kind, status, onHover, tooltip }: DiagramNodeProps) {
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
        transition={prefersReducedMotion ? undefined : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex items-start justify-between gap-3">
          <span className="diagram-icon"><Icon size={19} strokeWidth={1.8} /></span>
          <span className={`diagram-status ${status === 'current' ? 'diagram-status-current' : 'diagram-status-explored'}`}>
            {status === 'current' ? 'Current' : 'Explored'}
          </span>
        </div>
        <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">{eyebrow}</p>
        <h3 className="mt-1 text-sm font-semibold text-white">{title}</h3>
        <p className="mt-2 text-xs leading-relaxed text-white/55">{detail}</p>
      </motion.div>
      <div id={`${id}-tooltip`} role="tooltip" className="diagram-tooltip">{tooltip}</div>
    </motion.div>
  )
}

function FlowArrow({ label, dashed = false, vertical = false }: { label?: string; dashed?: boolean; vertical?: boolean }) {
  return (
    <div className={`flow-arrow ${vertical ? 'flow-arrow-vertical' : ''} ${dashed ? 'flow-arrow-dashed' : ''}`} aria-hidden="true">
      {label && <span>{label}</span>}
      {vertical ? <ArrowDown size={18} /> : <ArrowRight size={18} />}
    </div>
  )
}

export default function TaskflowArchitecture() {
  const [activeNode, setActiveNode] = useState<string | null>(null)

  return (
    <section id="architecture" className="taskflow-architecture relative overflow-hidden bg-[#111] px-6 py-24 text-white md:px-12 md:py-32 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#eb4d6d]">02 / System Design</p>
            <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl" style={{ fontFamily: 'var(--font-archivo)' }}>Architecture, with the edges left visible.</h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/55">TaskFlow separates the browser experience, API runtime, managed persistence, and deployment experiments so the running path stays legible.</p>
          </div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/45"><CircleDot size={13} className="text-[#eb4d6d]" /> Current application architecture</div>
        </div>

        <div className="architecture-board">
          <div className="architecture-grid" aria-label="Current TaskFlow application architecture">
            <div className="boundary boundary-client">
              <span className="boundary-label">Client</span>
              <DiagramNode id="user" eyebrow="Internet" title="User browser" detail="HTTPS entry point" icon={UserRound} kind="external" status="current" onHover={setActiveNode} tooltip="The person using TaskFlow from a browser." />
            </div>
            <FlowArrow label="HTTPS" />
            <div className="boundary boundary-vercel">
              <span className="boundary-label">Vercel</span>
              <DiagramNode id="vercel" eyebrow="Frontend" title="TaskFlow Web" detail="React / Next.js" icon={Globe2} kind="managed" status="current" onHover={setActiveNode} tooltip={tooltipCopy.vercel} />
            </div>
            <FlowArrow label="HTTPS REST API" />
            <div className="boundary boundary-aws">
              <span className="boundary-label">AWS Cloud</span>
              <div className="aws-host">
                <DiagramNode id="ec2" eyebrow="Compute" title="AWS EC2" detail="Elastic IP · port 3000" icon={Server} kind="runtime" status="current" onHover={setActiveNode} tooltip={tooltipCopy.ec2} />
                <div className="docker-boundary">
                  <span className="nested-label"><Container size={12} /> Docker Engine</span>
                  <div className="api-stack">
                    <DiagramNode id="docker" eyebrow="Container" title="TaskFlow API" detail="Node.js + Express · :3000" icon={Container} kind="container" status="current" onHover={setActiveNode} tooltip={tooltipCopy.docker} />
                    <div className="api-runtime"><Code2 size={13} /> REST API <span>JWT auth · task CRUD</span></div>
                  </div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-[10px] text-white/40"><span className="infra-chip">Security Group</span><span className="infra-chip">Elastic IP: 18.60.20.233</span></div>
            </div>
            <FlowArrow label="MongoDB connection" />
            <div className="boundary boundary-atlas">
              <span className="boundary-label">MongoDB Cloud</span>
              <DiagramNode id="atlas" eyebrow="Managed database" title="MongoDB Atlas" detail="TaskFlow data layer" icon={Database} kind="managed" status="current" onHover={setActiveNode} tooltip={tooltipCopy.atlas} />
              <div className="mt-3 border-t border-white/10 pt-3 text-[11px] text-white/50"><div className="mb-2 flex items-center gap-2 text-white/70"><Database size={12} /> Verified application data</div><span className="mr-2">Users</span><span className="mr-2">Tasks</span><span>Projects reserved</span></div>
            </div>
          </div>

          <div className="mobile-architecture" aria-label="Current TaskFlow application architecture on mobile">
            <div className="mobile-boundary"><span className="boundary-label">Client</span><DiagramNode id="mobile-user" eyebrow="Internet" title="User browser" detail="HTTPS entry point" icon={UserRound} kind="external" status="current" onHover={setActiveNode} tooltip="The person using TaskFlow from a browser." /></div>
            <FlowArrow label="HTTPS" vertical />
            <div className="mobile-boundary"><span className="boundary-label">Vercel · Frontend</span><DiagramNode id="mobile-vercel" eyebrow="React / Next.js" title="TaskFlow Web" detail="Hosted frontend" icon={Globe2} kind="managed" status="current" onHover={setActiveNode} tooltip={tooltipCopy.vercel} /></div>
            <FlowArrow label="HTTPS REST API" vertical />
            <div className="mobile-boundary"><span className="boundary-label">AWS Cloud</span><DiagramNode id="mobile-ec2" eyebrow="EC2 · Docker" title="TaskFlow API" detail="Node.js + Express · port 3000" icon={Container} kind="container" status="current" onHover={setActiveNode} tooltip={tooltipCopy.api} /></div>
            <FlowArrow label="MongoDB connection" vertical />
            <div className="mobile-boundary"><span className="boundary-label">MongoDB Cloud</span><DiagramNode id="mobile-atlas" eyebrow="Managed database" title="MongoDB Atlas" detail="Users · Tasks" icon={Database} kind="managed" status="current" onHover={setActiveNode} tooltip={tooltipCopy.atlas} /></div>
          </div>

          <div className="architecture-note"><CheckCircle2 size={15} className="text-emerald-400" /><span>Solid path = current / intended application route. MongoDB Atlas remains outside the AWS boundary.</span></div>
          {activeNode && <span className="sr-only" aria-live="polite">Focused architecture component: {activeNode}</span>}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <motion.div className="subflow-panel" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: '-50px' }} transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}><div className="subflow-title"><KeyRound size={15} /> JWT authentication flow</div><div className="subflow-steps"><span>1 Credentials</span><ArrowRight size={13} /><span>2 Frontend</span><ArrowRight size={13} /><span>3 API validates</span><ArrowRight size={13} /><span>4 Atlas</span><ArrowRight size={13} /><span>5 JWT session</span></div></motion.div>
          <motion.div className="subflow-panel" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: '-50px' }} transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 1, 0.5, 1] }}><div className="subflow-title"><Network size={15} /> Task CRUD request flow</div><div className="subflow-steps"><span>User</span><ArrowRight size={13} /><span>REST API</span><ArrowRight size={13} /><span>Task routes</span><ArrowRight size={13} /><span>Atlas</span><ArrowRight size={13} /><span>Response</span></div></motion.div>
        </div>

        <div className="mt-10 grid gap-10 border-t border-white/10 pt-8 md:grid-cols-[1fr_auto] md:items-start">
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/45"><span className="flex items-center gap-2"><span className="legend-line" /> Active application flow</span><span className="flex items-center gap-2"><span className="legend-dashed" /> Deployment / exploration</span><span className="flex items-center gap-2"><span className="legend-boundary" /> Infrastructure boundary</span></div>
          <div className="flex flex-wrap gap-4 text-[10px] uppercase tracking-[0.16em] text-white/40"><span><i className="legend-dot bg-[#eb4d6d]" /> Runtime</span><span><i className="legend-dot bg-sky-400" /> Managed</span><span><i className="legend-dot bg-amber-400" /> Container</span><span><i className="legend-dot bg-white/40" /> External</span></div>
        </div>
      </div>
    </section>
  )
}

export function TaskflowDeploymentSection() {
  const [activeNode, setActiveNode] = useState<string | null>(null)
  return (
    <section className="bg-[#faf7f3] px-6 py-24 text-[#111] md:px-12 md:py-32 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl"><p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#eb4d6d]">05 / Deployment Journey</p><h2 className="text-4xl font-extrabold tracking-tight md:text-5xl" style={{ fontFamily: 'var(--font-archivo)' }}>Cloud deployment & AWS exploration</h2><p className="mt-5 text-base leading-relaxed text-[#111]/60">The registry and ECS/Fargate path was configured and explored as a deployment option. It is intentionally separated from the current EC2 runtime path.</p></div>
        <div className="deployment-board">
          <div className="deployment-header"><span><Cloud size={15} /> Deployment / cloud exploration</span><strong>Configured / experimented</strong></div>
          <div className="deployment-flow">
            <DiagramNode id="github" eyebrow="Source" title="GitHub" detail="Docker-ECS-App" icon={Github} kind="external" status="explored" onHover={setActiveNode} tooltip="Source-code origin, not a runtime dependency." />
            <FlowArrow label="source code" dashed />
            <DiagramNode id="build" eyebrow="Build" title="Docker build" detail="Repeatable image" icon={Box} kind="container" status="explored" onHover={setActiveNode} tooltip="Build step that packages the API for registry publishing." />
            <FlowArrow label="Docker image" dashed />
            <DiagramNode id="ecr" eyebrow="Registry" title="Amazon ECR" detail="Image repository" icon={Package} kind="managed" status="explored" onHover={setActiveNode} tooltip={tooltipCopy.ecr} />
            <FlowArrow label="container image" dashed />
            <div className="explored-cluster"><span className="nested-label"><Boxes size={12} /> AWS ECS / Fargate</span><div className="grid gap-3 sm:grid-cols-2"><DiagramNode id="ecs" eyebrow="Orchestration" title="AWS ECS" detail="Service experiment" icon={Boxes} kind="managed" status="explored" onHover={setActiveNode} tooltip={tooltipCopy.ecs} /><DiagramNode id="fargate" eyebrow="Compute" title="Fargate" detail="Serverless option" icon={Cloud} kind="managed" status="explored" onHover={setActiveNode} tooltip={tooltipCopy.fargate} /></div></div>
          </div>
          <div className="deployment-warning"><LockKeyhole size={15} /> This path is documented as exploration, not the live production serving path.</div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-7">
          {[['01', 'Development', 'Build the API and frontend'], ['02', 'Dockerization', 'Package the backend'], ['03', 'Docker Hub', 'Share image artifacts'], ['04', 'Amazon ECR', 'Explore AWS registry'], ['05', 'ECS / Fargate', 'Evaluate managed compute'], ['06', 'EC2 Docker', 'Current API host'], ['07', 'Vercel', 'Current frontend host']].map(([step, title, copy], index) => <motion.div key={step} className="journey-step" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: '-30px' }} transition={{ duration: 0.6, delay: index * 0.06, ease: [0.25, 1, 0.5, 1] }}><span>{step}</span><div><h3>{title}</h3><p>{copy}</p></div>{index < 6 && <ArrowRight size={14} className="journey-arrow" />}</motion.div>)}
        </div>
        {activeNode && <span className="sr-only" aria-live="polite">Focused deployment component: {activeNode}</span>}
      </div>
    </section>
  )
}