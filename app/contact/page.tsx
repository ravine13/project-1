import type { Metadata } from 'next'
import { ArrowUpRight, BriefcaseBusiness, Code2, Download, Mail, MessageCircle } from 'lucide-react'
import { ContactForm } from '@/components/portfolio/contact-form'

export const metadata: Metadata = {
  title: 'Contact | Derick Kuria | Software Developer',
  description: 'Get in touch with Derick Kuria to talk about your next software project.',
}

const contacts = [
  { label: 'Email', value: 'kuriaderek@gmail.com', href: 'mailto:kuriaderek@gmail.com', icon: Mail },
  { label: 'WhatsApp', value: '+254 725 575 515', href: 'https://wa.me/254725575515?text=Hello%20Derick%2C%20I%27m%20interested%20in%20your%20services.', icon: MessageCircle },
  { label: 'GitHub', value: 'Explore my code', href: 'https://github.com/ravine13', icon: Code2 },
  { label: 'LinkedIn', value: 'Let’s connect', href: 'https://www.linkedin.com/in/derick-kuria/', icon: BriefcaseBusiness },
]

export default function ContactPage() {
  return (
    <main className="contact-page page-width">
      <section className="contact-page-intro"><p className="eyebrow">OPEN FOR A CONVERSATION</p><h1>Big ideas start with a <span className="accent-text">simple message.</span></h1><p>I’m here to help you turn bold ideas into reliable, scalable software.</p><div className="contact-page-actions"><a className="button button-outline" href="/Derick-Kuria-CV.pdf" download>Download CV <Download aria-hidden="true" size={16} /></a></div></section>
      <div className="contact-layout">
        <section className="contact-options" aria-label="Other ways to get in touch">
          <p className="eyebrow">FIND ME HERE</p>
          {contacts.map(({ label, value, href, icon: Icon }) => <a className="contact-option" href={href} key={label} rel={href.startsWith('http') ? 'noreferrer' : undefined} target={href.startsWith('http') ? '_blank' : undefined}><span className="contact-option-icon"><Icon aria-hidden="true" size={19} /></span><span className="contact-option-copy"><span>{label}</span><strong>{value}</strong></span><ArrowUpRight aria-hidden="true" className="contact-option-arrow" size={17} /></a>)}
          <p className="contact-note">Usually reply within a couple of days.</p>
        </section>
        <section className="form-panel"><div className="form-heading"><p className="eyebrow">OR SEND A NOTE</p><h2>Tell me what you’re building.</h2></div><ContactForm /></section>
      </div>
    </main>
  )
}
