import type { ReactNode } from 'react'

type BrowserFrameProps = {
  children: ReactNode
  label?: string
  className?: string
}

export function BrowserFrame({ children, label = 'Project preview', className = '' }: BrowserFrameProps) {
  return (
    <div className={`browser-frame ${className}`}>
      <div aria-hidden="true" className="browser-frame-toolbar">
        <span className="browser-frame-dot browser-frame-dot-primary" />
        <span className="browser-frame-dot" />
        <span className="browser-frame-dot" />
        <span className="browser-frame-address">{label}</span>
      </div>
      <div className="browser-frame-screen">{children}</div>
    </div>
  )
}
