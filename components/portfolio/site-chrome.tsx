'use client'

import Link from 'next/link'
import { ArrowUpRight, BriefcaseBusiness, Mail, Moon, Sun } from 'lucide-react'
import { useTheme } from '@/components/portfolio/theme-provider'

export function Header() {
  const { isDark, toggle } = useTheme()
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link aria-label="Derick Kuria, home" className="wordmark" href="/">DK<span>.</span></Link>
        <nav aria-label="Main navigation" className="header-nav">
          <Link className="header-link" href="/#projects">Work</Link>
          <Link className="header-link" href="/#about">About</Link>
          <Link className="header-link" href="/contact">Contact <span aria-hidden="true">↗</span></Link>
          <button aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`} className="theme-toggle" onClick={toggle} type="button">
            {isDark ? <Sun aria-hidden="true" size={17} /> : <Moon aria-hidden="true" size={17} />}
          </button>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <p>© 2026 Derick Kuria</p>
      <nav aria-label="Social links" className="footer-links">
        <a aria-label="GitHub" href="https://github.com/ravine13" rel="noreferrer" target="_blank"><ArrowUpRight size={17} /></a>
        <a aria-label="LinkedIn" href="https://www.linkedin.com/in/derick-kuria/" rel="noreferrer" target="_blank"><BriefcaseBusiness size={17} /></a>
        <a aria-label="Email Derick Kuria" href="mailto:kuriaderek@gmail.com"><Mail size={17} /></a>
      </nav>
    </footer>
  )
}
