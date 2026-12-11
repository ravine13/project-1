import Image from 'next/image'
import Link from 'next/link'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Download } from 'lucide-react'
import { projects } from '@/data/projects'
import { BrowserFrame } from '@/components/portfolio/browser-frame'

const services = ['Backend Development', 'REST & SOAP API Development', 'Full Stack Web Development', 'Authentication & Security (JWT)', 'Database Design (SQL, MySQL/TiDB)']
const experience = [
    { role: 'Technical Mentor', company: 'SOMA KODI', dates: 'Sep 2024 — May 2025', items: ['Led quarterly projects delivering major application enhancements.', 'Kept learner retention high through tailored instruction.', 'Updated curriculum to industry standards, improving job readiness and completion rates.'] },
    { role: 'Junior Developer', company: 'STUDY BUDY AFRICA', dates: 'Apr 2024 — Oct 2024', items: ['Built and maintained responsive full-stack web applications.', 'Developed and consumed RESTful APIs.', 'Used Docker and Jenkins to support CI/CD workflows.'] },
    { role: 'Student Intern', company: 'NEXTCH ACADEMY', dates: 'May 2024 — Oct 2024', items: ['Cleaned and analyzed large datasets with SQL and Excel.', 'Built Power BI dashboards and optimized SQL queries.'] },
]
const skills = [
    { group: 'Backend', list: ['Java', 'Spring Boot', 'Python', 'Flask', 'REST APIs', 'SOAP APIs', 'JWT'] },
    { group: 'Frontend', list: ['Next.js'] },
    { group: 'Data', list: ['SQL', 'MySQL / TiDB', 'Power BI', 'Excel'] },
]
const education = [
    { school: 'Zetech University', course: 'Diploma in Information Technology', year: 'Sept 2025 - 2026 Dec' },
    { school: 'Moringa School', course: 'Software Engineering', year: 'August 2023 - April 2024' },
    { school: 'ALX', course: 'Data Science', year: 'Jan 2024 - 2025 Oct' },
]

export function Hero() {
    return (
        <section className="hero page-width">
            <p className="eyebrow"><span className="status-dot" /> Derick Kuria <span className="eyebrow-divider">/</span> Software Developer</p>
            <h1>Building useful<br className="desktop-break" /> things for <span className="accent-text">the real world.</span></h1>
            <div className="hero-bottom">
                <p className="hero-copy">Full Stack Developer specializing in backend development with Java (Spring Boot) and Python (Flask). I design API-driven, scalable applications and turn data into practical business solutions.</p>
                <div className="hero-actions">
                    <a className="button button-primary" href="#projects">View projects <ArrowDownRight aria-hidden="true" size={16} /></a>
                    <Link className="button button-quiet" href="/contact">Contact me <ArrowUpRight aria-hidden="true" size={16} /></Link>
                    <a className="button button-outline" href="/Derick-Kuria-CV.pdf" download>Download CV <Download aria-hidden="true" size={16} /></a>
                </div>
            </div>
        </section>
    )
}

export function ProjectsSection() {
    return (
        <section className="section section-border page-width" id="projects">
            <div className="section-heading"><div><p className="eyebrow">SELECTED WORK <span className="eyebrow-divider">/</span> 2024—26</p><h2>Sample projects<span className="accent-text">.</span></h2></div><span className="section-count">{String(projects.length).padStart(2, '0')} PROJECTS</span></div>
            <div className="project-grid">
                {projects.map((project) => (
                    <Link className="project-card" href={`/projects/${project.id}`} key={project.id}>
                        {project.image && (
                            <div className="project-image-wrap"><BrowserFrame label={project.name}><Image alt={project.imageAlt} className="project-image" fill sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw" src={project.image} /></BrowserFrame><span className="project-open" aria-hidden="true"><ArrowUpRight size={19} /></span></div>
                        )}
                        <div className="project-card-meta"><span>{project.number} <span className="eyebrow-divider">/</span> CASE STUDY</span><ArrowUpRight aria-hidden="true" size={15} /></div>
                        <h3>{project.name}</h3><p className="project-summary">{project.summary}</p>
                        <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                    </Link>
                ))}
            </div>
        </section>
    )
}

export function ServicesSection() {
    return (
        <section className="section section-border page-width">
            <div className="section-heading"><div><p className="eyebrow">WHAT I DO</p><h2>Services<span className="accent-text">.</span></h2></div><p className="section-intro">Great software needs both solid engineering and a clear purpose. I build reliable, scalable solutions that solve real business problems.</p></div>
            <ul className="services-list">{services.map((service) => <li key={service}><span className="service-star" aria-hidden="true">✳</span>{service}<ArrowUpRight aria-hidden="true" className="service-arrow" size={16} /></li>)}</ul>
        </section>
    )
}

export function ExperienceSection() {
    return (
        <section className="section section-border page-width">
            <div className="section-heading"><div><p className="eyebrow">WHERE I’VE BEEN</p><h2>Experience<span className="accent-text">.</span></h2></div><span className="section-count">2024 — 2025</span></div>
            <div className="timeline">{experience.map((job) => <article className="timeline-item" key={job.company}><div className="timeline-date">{job.dates}</div><div className="timeline-content"><span className="timeline-marker" aria-hidden="true" /><h3>{job.role}</h3><p className="timeline-company">{job.company}</p><ul>{job.items.map((item) => <li key={item}>{item}</li>)}</ul></div></article>)}</div>
        </section>
    )
}

export function SkillsSection() {
    return (
        <section className="section section-border page-width">
            <div className="section-heading"><div><p className="eyebrow">TOOLS OF THE TRADE</p><h2>Skills<span className="accent-text">.</span></h2></div><span className="section-count">ALWAYS LEARNING</span></div>
            <div className="skills-grid">{skills.map((category) => <div className="skill-group" key={category.group}><h3>{category.group}</h3><div className="tag-list">{category.list.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div></div>)}</div>
        </section>
    )
}

export function EducationSection() {
    return (
        <section className="section section-border page-width">
            <div className="section-heading"><div><p className="eyebrow">FOUNDATIONS</p><h2>Education<span className="accent-text">.</span></h2></div></div>
            <div className="education-list">{education.map((item) => <article className="education-item" key={item.school}><div><h3>{item.school}</h3><p>{item.course}</p></div><span>{item.year}</span></article>)}</div>
            <div className="community-block"><h3>Community</h3><p>Rotaract Club of Westlands: planned community projects for social benefit.</p></div>
        </section>
    )
}

export function ContactCta() {
    return (
        <section className="contact-cta page-width"><p className="eyebrow">HAVE A GOOD ONE IN MIND?</p><div className="cta-content"><h2>Let’s work together and build something <span className="accent-text">amazing.</span></h2><Link className="button button-primary" href="/contact">Reach out <ArrowRight aria-hidden="true" size={17} /></Link></div></section>
    )
}