import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects } from '@/data/projects'
import { BrowserFrame } from '@/components/portfolio/browser-frame'

type ProjectPageProps = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { id } = await params
  const project = projects.find((item) => item.id === id)
  return { title: project ? `${project.name} | Derick Kuria` : 'Project | Derick Kuria', description: project?.summary ?? 'Project case study by Derick Kuria.' }
}

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }))
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params
  const projectIndex = projects.findIndex((item) => item.id === id)
  if (projectIndex < 0) notFound()
  const project = projects[projectIndex]
  const nextProject = projects[(projectIndex + 1) % projects.length]

  return (
    <main className="detail-page page-width">
      <Link className="back-link" href="/#projects"><ArrowLeft aria-hidden="true" size={16} /> Back to projects</Link>
      <section className="detail-intro">
        <p className="eyebrow">CASE STUDY <span className="eyebrow-divider">/</span> {project.number}</p>
        <h1>{project.name}<span className="accent-text">.</span></h1>
        <p className="detail-summary">{project.summary}</p>
        <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
      </section>
      <section aria-label={`${project.name} screenshots`} className="detail-gallery">
        <figure className="detail-image-main"><BrowserFrame label={project.name}><Image alt={project.imageAlt} fill priority sizes="(max-width: 900px) 100vw, 1120px" src={project.image} /></BrowserFrame></figure>
        <div className="detail-image-notes"><div><span className="eyebrow">01 / OVERVIEW</span><p>Designed around clarity, reliability, and the people using it every day.</p></div><div><span className="eyebrow">02 / IMPLEMENTATION</span><p>Practical engineering choices bring the core workflow into focus.</p></div><span className="detail-index">{project.number} <span>/ 03</span></span></div>
        <div className="detail-gallery-shots">
          {project.screenshots.map((screenshot, index) => (
            <figure className="detail-image-secondary" key={screenshot.src}>
              <BrowserFrame label={project.name}><Image alt={screenshot.alt} fill sizes="(max-width: 900px) 100vw, 1120px" src={screenshot.src} /></BrowserFrame>
              <figcaption><span className="eyebrow">0{index + 2} / {screenshot.caption}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="detail-body">
        <div><p className="eyebrow">THE PROJECT</p><h2>From challenge<br />to useful software.</h2></div>
        <div><p className="detail-description">{project.description}</p><ul className="highlight-list">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><div className="detail-actions"><a className="button button-primary" href={project.demoUrl} rel="noreferrer" target="_blank">Live Demo <ArrowUpRight aria-hidden="true" size={16} /></a><a className="button button-outline" href={project.githubUrl} rel="noreferrer" target="_blank">GitHub <ArrowUpRight aria-hidden="true" size={16} /></a></div></div>
      </section>
      <nav aria-label="Project navigation" className="project-pagination"><Link className="back-link" href="/#projects"><ArrowLeft aria-hidden="true" size={16} /> All projects</Link><Link className="next-project" href={`/projects/${nextProject.id}`}><span className="eyebrow">NEXT PROJECT</span><span>{nextProject.name} <ArrowRight aria-hidden="true" size={17} /></span></Link></nav>
    </main>
  )
}
