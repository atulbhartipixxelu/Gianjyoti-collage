import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'

const PROGRAMMES = [
  { to: '/courses/bed', label: 'B.Ed. — Bachelor of Education' },
  { to: '/courses/jbt', label: 'J.B.T. — Elementary training' },
  { to: '/courses/bca', label: 'BCA — Computer applications' },
  { to: '/courses/bba', label: 'BBA — Business administration' },
]

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  )
}

export function InnerCta({ to, href, children }) {
  const content = (
    <>
      {children}
      <ArrowIcon />
    </>
  )
  if (href) return <a className="ab-cta" href={href}>{content}</a>
  return <Link className="ab-cta" to={to}>{content}</Link>
}

export function ProgrammeCard() {
  return (
    <aside className="ab-apply">
      <p>Apply today for</p>
      <h2>Gian Jyoti programmes</h2>
      <ul>
        {PROGRAMMES.map((item) => (
          <li key={item.to}>
            <Link to={item.to}>{item.label}</Link>
          </li>
        ))}
      </ul>
      <Link className="ab-cta ab-cta-block" to="/admission">
        Apply now
        <ArrowIcon />
      </Link>
    </aside>
  )
}

export function InnerHero({ image, position = '72% center', eyebrow, title, lede, action, children }) {
  return (
    <section
      className="ab-hero is-inner"
      style={{ backgroundImage: `url('${image}')`, backgroundPosition: position }}
    >
      <div className="ab-hero-shade" />
      <div className="wrap ab-hero-grid">
        <div className="ab-hero-copy">
          <span className="ab-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          {lede ? <p>{lede}</p> : null}
          {action}
        </div>
        {children}
      </div>
    </section>
  )
}

export function PageHero({ kicker, title, lede, className = '' }) {
  return (
    <header className={`page-hero${className ? ` ${className}` : ''}`}>
      <div className="wrap">
        <p className="eyebrow">{kicker}</p>
        <h1>{title}</h1>
        {lede ? <p className="lede">{lede}</p> : null}
      </div>
    </header>
  )
}

export function Status({ loading, error, children }) {
  if (loading) return null
  if (error) {
    return (
      <div className="status error">
        The college API is not running. Start Laravel with <code>php artisan serve</code> in the backend folder, then refresh.
      </div>
    )
  }
  return children
}

export function Stars({ value }) {
  return (
    <span className="stars" aria-label={`${value} out of 5`}>
      {'★★★★★'.slice(0, value)}
      <span>{'★★★★★'.slice(value)}</span>
    </span>
  )
}

export function EnquiryForm({ type, courses = [], submitLabel = 'Send message', variant }) {
  const reach = variant === 'reach'
  const blankCourse = reach ? '' : (courses[0] || '')
  const [form, setForm] = useState({
    name: '', email: '', phone: '', course: blankCourse, message: '', website: '',
  })
  const [errors, setErrors] = useState({})
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  async function onSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setNote('')
    setErrors({})
    try {
      const result = await api('/api/enquiries', {
        method: 'POST',
        body: JSON.stringify({ ...form, type, course: form.course || null }),
      })
      setNote(result.message)
      setForm({ name: '', email: '', phone: '', course: blankCourse, message: '', website: '' })
    } catch (error) {
      setErrors(error.errors || {})
      setNote(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className={reach ? 'form is-reach' : 'form'} onSubmit={onSubmit}>
      <label className="hp" aria-hidden="true">
        Website
        <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set('website', e.target.value)} />
      </label>
      <label>
        {reach ? <span className="reach-name">Full name<em>*</em></span> : 'Full name'}
        <span className="reach-field">
          {reach ? <FieldMark name="user" /> : null}
          <input required placeholder={reach ? 'Enter your full name' : undefined} value={form.name} onChange={(e) => set('name', e.target.value)} />
        </span>
        <FieldError errors={errors.name} />
      </label>
      <div className="form-row">
        <label>
          {reach ? <span className="reach-name">Email<em>*</em></span> : 'Email'}
          <span className="reach-field">
            {reach ? <FieldMark name="mail" /> : null}
            <input required type="email" placeholder={reach ? 'Enter your email' : undefined} value={form.email} onChange={(e) => set('email', e.target.value)} />
          </span>
          <FieldError errors={errors.email} />
        </label>
        <label>
          {reach ? <span className="reach-name">Phone<em>*</em></span> : 'Phone'}
          <span className="reach-field">
            {reach ? <FieldMark name="phone" /> : null}
            <input required placeholder={reach ? 'Enter phone number' : undefined} value={form.phone} onChange={(e) => set('phone', e.target.value)} />
          </span>
          <FieldError errors={errors.phone} />
        </label>
      </div>
      {courses.length > 0 && (
        <label>
          {reach ? <span className="reach-name">Programme<em>*</em></span> : 'Programme'}
          <span className="reach-field">
            {reach ? <FieldMark name="book" /> : null}
            <select value={form.course} onChange={(e) => set('course', e.target.value)} required={reach}>
              {reach ? <option value="">Select programme</option> : null}
              {courses.map((course) => <option key={course}>{course}</option>)}
            </select>
          </span>
        </label>
      )}
      <label>
        Message
        <span className="reach-field is-top">
          {reach ? <FieldMark name="note" /> : null}
          <textarea required rows={reach ? 4 : 5} placeholder={reach ? 'Write your message here…' : undefined} value={form.message} onChange={(e) => set('message', e.target.value)} />
        </span>
        <FieldError errors={errors.message} />
      </label>
      <button className="btn btn-red" type="submit" disabled={busy}>
        {reach && !busy ? <FieldMark name="send" /> : null}
        {busy ? 'Sending…' : submitLabel}
      </button>
      {note ? <p className="form-note">{note}</p> : null}
    </form>
  )
}

function FieldMark({ name }) {
  const paths = {
    user: 'M12 12a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM5.5 19.2c.6-2.6 3-4 6.5-4s5.9 1.4 6.5 4',
    mail: 'M4 6.5h16v11H4zM4 7.5l8 6 8-6',
    phone: 'M8 4h2.4l1 2.6-1.5.9a10 10 0 0 0 4.6 4.6l.9-1.5L18.1 12V14.5A1.4 1.4 0 0 1 16.6 16 13 13 0 0 1 8 7.4 1.4 1.4 0 0 1 8 4z',
    book: 'M5 5.2h6.2A2.8 2.8 0 0 1 14 8v11H7.2A2.2 2.2 0 0 0 5 21.2zM19 5.2h-6.2A2.8 2.8 0 0 0 10 8v11h6.8A2.2 2.2 0 0 1 19 21.2z',
    note: 'M7 5.5h10v13H7zM9 9h6M9 12.2h6M9 15.4h3.5',
    send: 'M4 12 20 5l-6 14-2.2-5.2z',
  }
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d={paths[name]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function FieldError({ errors }) {
  if (!errors?.length) return null
  return <small className="field-error">{errors[0]}</small>
}
