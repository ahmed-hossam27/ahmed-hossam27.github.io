import { useEffect, useMemo, useState } from 'react'
import { Send } from 'lucide-react'
import { profile } from '../data/profile.js'

const subjects = ['Web project', 'E-commerce', 'Internship or job', 'Other']
const initialValues = { name: '', email: '', subject: '', message: '' }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validate = (values) => {
  const errors = {}

  if (!values.name.trim()) errors.name = 'Please enter your name.'

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address, like name@example.com.'
  }

  if (!values.subject) errors.subject = 'Please choose a subject.'

  if (!values.message.trim()) {
    errors.message = 'Please enter a message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please add a little more detail (at least 10 characters).'
  }

  return errors
}

const fieldClass = (hasError) =>
  `w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm text-text placeholder:text-muted transition-colors focus:border-accent ${
    hasError ? 'border-red-400' : 'border-border'
  }`

const FieldError = ({ id, message }) =>
  message ? (
    <p id={id} className="mt-1.5 text-xs text-red-400">
      {message}
    </p>
  ) : null

const ContactForm = () => {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [gotcha, setGotcha] = useState('')
  const endpoint = (import.meta.env.VITE_FORM_ENDPOINT ?? '').trim()

  const composed = useMemo(() => {
    const subject = `Portfolio enquiry: ${values.subject || 'General'}`
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Subject: ${values.subject}`,
      '',
      values.message,
    ].join('\n')
    return { subject, body }
  }, [values])

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    composed.subject,
  )}&body=${encodeURIComponent(composed.body)}`

  const whatsappText = [
    `Hi Ahmed, I'm ${values.name || 'a visitor'}${values.email ? ` (${values.email})` : ''}.`,
    values.subject ? `Subject: ${values.subject}` : null,
    values.message,
  ]
    .filter(Boolean)
    .join('\n')

  const whatsappHref = `${profile.whatsapp}?text=${encodeURIComponent(whatsappText)}`

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => {
      if (!prev[name]) return prev
      const next = { ...prev }
      delete next[name]
      return next
    })
    if (status !== 'idle' && status !== 'submitting') setStatus('idle')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (gotcha.trim()) {
      setStatus('success')
      setValues(initialValues)
      setErrors({})
      setGotcha('')
      return
    }

    const nextErrors = validate(values)
    setErrors(nextErrors)

    const errorFields = Object.keys(nextErrors)
    if (errorFields.length > 0) {
      document.getElementById(errorFields[0])?.focus()
      return
    }

    if (!endpoint) {
      setStatus('mailto')
      window.location.href = mailtoHref
      return
    }

    setStatus('submitting')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject,
          message: values.message.trim(),
          _gotcha: gotcha,
        }),
      })
      if (!response.ok) throw new Error('Request failed')
      setStatus('success')
      setValues(initialValues)
      setErrors({})
    } catch {
      setStatus('error')
    }
  }

  const submitting = status === 'submitting'

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 md:p-8">
      <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
        <input
          type="text"
          name="_gotcha"
          value={gotcha}
          onChange={(event) => setGotcha(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className={fieldClass(Boolean(errors.name))}
            />
            <FieldError id="name-error" message={errors.name} />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={fieldClass(Boolean(errors.email))}
            />
            <FieldError id="email-error" message={errors.email} />
          </div>
        </div>

        <div className="mt-5">
          <label
            htmlFor="subject"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
          >
            Subject
          </label>
          <select
            id="subject"
            name="subject"
            value={values.subject}
            onChange={handleChange}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'subject-error' : undefined}
            className={fieldClass(Boolean(errors.subject))}
          >
            <option value="" className="bg-surface text-text">
              Choose a subject
            </option>
            {subjects.map((subject) => (
              <option key={subject} value={subject} className="bg-surface text-text">
                {subject}
              </option>
            ))}
          </select>
          <FieldError id="subject-error" message={errors.subject} />
        </div>

        <div className="mt-5">
          <label
            htmlFor="message"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={handleChange}
            placeholder="Tell me a little about the project, role or question."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className={`${fieldClass(Boolean(errors.message))} resize-y`}
          />
          <FieldError id="message-error" message={errors.message} />
        </div>

        {status === 'success' && (
          <p
            role="status"
            className="mt-5 rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-text"
          >
            Thanks, your message was sent. I&apos;ll get back to you as soon as I can.
          </p>
        )}

        {status === 'error' && (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-text"
          >
            <p>Your message couldn&apos;t be sent. Nothing was lost — reach me directly instead:</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href={mailtoHref}
                className="inline-flex items-center rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-text transition-colors hover:border-accent/50"
              >
                Email me directly
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-text transition-colors hover:border-accent/50"
              >
                Send on WhatsApp
              </a>
            </div>
          </div>
        )}

        {status === 'mailto' && (
          <div
            role="status"
            className="mt-5 rounded-lg border border-border bg-surface-2 px-4 py-3 text-sm text-muted"
          >
            <p>
              Your email app should be open with the message pre-filled. Nothing has been sent yet —
              if no email app opened, use one of these:
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href={mailtoHref}
                className="inline-flex items-center rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-text transition-colors hover:border-accent/50"
              >
                Open email app
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-text transition-colors hover:border-accent/50"
              >
                Send on WhatsApp
              </a>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send size={15} aria-hidden="true" />
          {submitting ? 'Sending…' : 'Send message'}
        </button>

        <p className="mt-3 text-xs text-muted">
          {endpoint
            ? 'Your details are sent only to the form endpoint configured for this site.'
            : 'This form opens your email app or WhatsApp with the message ready to send.'}
        </p>
      </form>
    </div>
  )
}

export default ContactForm
