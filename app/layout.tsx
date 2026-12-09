import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Footer, Header } from '@/components/portfolio/site-chrome'
import { ThemeProvider } from '@/components/portfolio/theme-provider'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Derick Kuria | Software Developer',
  description: 'Derick Kuria is a full stack software developer specializing in Java, Spring Boot, Python, Flask, APIs, and practical data solutions.',
  keywords: ['Derick Kuria', 'Software Developer', 'Java', 'Spring Boot', 'Python', 'Flask', 'Full Stack Developer'],
  openGraph: { title: 'Derick Kuria | Software Developer', description: 'Building useful things for the real world.', type: 'website' },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f7f8f7' }, { media: '(prefers-color-scheme: dark)', color: '#111918' }],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className={`${geistSans.variable} ${geistMono.variable} bg-background`} lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider><Header />{children}<Footer /></ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
