'use server'

export type ContactState = { status: 'idle' | 'success' | 'error'; message: string }

export async function submitContact(_previousState: ContactState, formData: FormData): Promise<ContactState> {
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

  return { status: 'success', message: 'Thanks for reaching out. The form is ready, but email delivery is not connected yet. Please use the direct email link.' }
}
