'use client'

import { useActionState } from 'react'
import { ArrowUpRight, Send } from 'lucide-react'
import { submitContact, type ContactState } from '@/app/contact/actions'

const initialState: ContactState = { status: 'idle', message: '' }

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initialState)
  return (
    <form action={action} className="contact-form">
      <label htmlFor="name">Your name</label>
      <input autoComplete="name" id="name" maxLength={100} minLength={2} name="name" placeholder="Jane Smith" required />
      <label htmlFor="email">Email address</label>
      <input autoComplete="email" id="email" maxLength={254} name="email" placeholder="jane@example.com" required type="email" />
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true"
               style={{ position: 'absolute', left: '-9999px' }} />
        <label htmlFor="message">What are you thinking about?</label>
      <textarea id="message" maxLength={5000} minLength={10} name="message" placeholder="A little about your project..." required rows={5} />
      {state.message && <p aria-live="polite" className={`form-feedback ${state.status === 'error' ? 'form-error' : 'form-success'}`} role={state.status === 'error' ? 'alert' : 'status'}>{state.message}</p>}
      <button className="button button-primary form-submit" disabled={pending} type="submit">{pending ? 'Sending…' : 'Send message'} {pending ? <Send aria-hidden="true" size={16} /> : <ArrowUpRight aria-hidden="true" size={16} />}</button>
    </form>
  )
}
