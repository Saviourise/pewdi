import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Send } from 'lucide-react'
import { org } from '../data/organization'

interface ContactFormProps {
  defaultSubject?: string
}

const inputClass =
  'w-full rounded-lg border border-black/10 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate/60 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20'

const labelClass = 'mb-1.5 block text-sm font-semibold text-forest-dark'

export default function ContactForm({ defaultSubject = '' }: ContactFormProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: defaultSubject,
    message: '',
  })

  const update =
    (key: keyof typeof form) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(form.subject || 'Website enquiry')
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`,
    )
    window.location.href = `mailto:${org.email}?subject=${subject}&body=${body}`
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelClass}>
            Full name <span className="text-crimson">*</span>
          </label>
          <input
            id="cf-name"
            type="text"
            required
            value={form.name}
            onChange={update('name')}
            className={inputClass}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="cf-email" className={labelClass}>
            Email <span className="text-crimson">*</span>
          </label>
          <input
            id="cf-email"
            type="email"
            required
            value={form.email}
            onChange={update('email')}
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-phone" className={labelClass}>
            Phone
          </label>
          <input
            id="cf-phone"
            type="tel"
            value={form.phone}
            onChange={update('phone')}
            className={inputClass}
            placeholder="Optional"
          />
        </div>
        <div>
          <label htmlFor="cf-subject" className={labelClass}>
            Subject
          </label>
          <input
            id="cf-subject"
            type="text"
            value={form.subject}
            onChange={update('subject')}
            className={inputClass}
            placeholder="How can we help?"
          />
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className={labelClass}>
          Message <span className="text-crimson">*</span>
        </label>
        <textarea
          id="cf-message"
          required
          rows={5}
          value={form.message}
          onChange={update('message')}
          className={inputClass}
          placeholder="Write your message..."
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Send Message
      </button>
      <p className="text-xs text-slate">
        This form opens your email app to send your message to {org.email}.
      </p>
    </form>
  )
}
