'use server'

import { Resend } from 'resend'

export type ContactState = { status: 'idle' | 'success' | 'error'; message: string }

export async function submitContact(_previousState: ContactState, formData: FormData): Promise<ContactState> {
  // Hidden honeypot: if a bot fills this in, pretend it worked and send nothing
  if (formData.get('company')) {
    return { status: 'success', message: 'Thanks for reaching out.' }
  }

  const name = formData.get('name')
  const email = formData.get('email')
  const message = formData.get('message')
  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
    return { status: 'error', message: 'Please enter a name between 2 and 100 characters.' }
  }
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return { status: 'error', message: 'Please enter a valid email address.' }
  }
  if (typeof message !== 'string' || message.trim().length < 10 || message.trim().length > 5000) {
    return { status: 'error', message: 'Your message should be between 10 and 5,000 characters.' }
  }

  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set')
    return { status: 'error', message: 'Email is not configured yet. Please use the direct email link.' }
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const { error } = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: 'kuriaderek@gmail.com',
      replyTo: email.trim(),
      subject: `New portfolio message from ${name.trim()}`,
      text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    })

    if (error) {
      console.error('Resend error:', error)
      return { status: 'error', message: 'Could not send your message. Please use the direct email link.' }
    }

    return { status: 'success', message: "Thanks for reaching out. I'll reply within a couple of days." }
  } catch (err) {
    console.error(err)
    return { status: 'error', message: 'Something went wrong. Please use the direct email link.' }
  }
}