import { useState } from 'react'
import { api, useApi, useTitle } from '../api'
import { PageHero, Stars, Status } from '../components/ui'

const years = ['2024-25', '2025-26', '2026-27']
const courses = ['B.Ed.', 'J.B.T.', 'BCA', 'BBA', 'Other']

export default function Reviews() {
  useTitle('Reviews')
  const { data, loading, error } = useApi('/api/reviews')
  const reviews = data || []
  const [form, setForm] = useState({
    name: '', email: '', course: 'B.Ed.', academic_year: '2025-26', title: '', body: '', rating: 5, website: '',
  })
  const [note, setNote] = useState('')
  const [errors, setErrors] = useState({})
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
      const result = await api('/api/reviews', {
        method: 'POST',
        body: JSON.stringify({ ...form, rating: Number(form.rating) }),
      })
      setNote(result.message)
      setForm({ ...form, name: '', email: '', title: '', body: '', website: '' })
    } catch (err) {
      setErrors(err.errors || {})
      setNote(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <PageHero
        className="is-light"
        kicker="Student reviews"
        title="Honest words help the next student decide."
        lede="Published reviews are checked by the college. A new review stays private until it is approved."
      />
      <section className="voice-desk">
        <div className="wrap voice-grid">
          <div>
            <Status loading={loading} error={error}>
              {reviews.length === 0 ? <p className="voice-empty">No published reviews yet. Be the first to write one.</p> : (
                <div className="review-list">
                  {reviews.map((review) => (
                    <article key={review.id}>
                      <Stars value={review.rating} />
                      <h2>{review.title}</h2>
                      <p>{review.body}</p>
                      <footer>
                        <strong>{review.name}</strong>
                        <span>{[review.course, review.academic_year].filter(Boolean).join(' · ')}</span>
                      </footer>
                    </article>
                  ))}
                </div>
              )}
            </Status>
          </div>
          <aside className="say-card">
            <header className="say-head">
              <p>Write a review</p>
              <h2>Tell the next student.</h2>
            </header>
            <form className="form is-voice" onSubmit={onSubmit}>
              <label className="hp">
                Website
                <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set('website', e.target.value)} />
              </label>
              <label>
                <span className="voice-name">Full name<em>*</em></span>
                <span className="say-field">
                  <Mark name="user" />
                  <input required placeholder="Your name" value={form.name} onChange={(e) => set('name', e.target.value)} />
                </span>
                <Err errors={errors.name} />
              </label>
              <label>
                <span className="voice-name">Email<em>*</em></span>
                <span className="say-field">
                  <Mark name="mail" />
                  <input required type="email" placeholder="you@email.com" value={form.email} onChange={(e) => set('email', e.target.value)} />
                </span>
                <Err errors={errors.email} />
              </label>
              <div className="form-row">
                <label>
                  <span className="voice-name">Course</span>
                  <span className="say-field">
                    <Mark name="book" />
                    <select value={form.course} onChange={(e) => set('course', e.target.value)}>
                      {courses.map((course) => <option key={course}>{course}</option>)}
                    </select>
                  </span>
                </label>
                <label>
                  <span className="voice-name">Year</span>
                  <span className="say-field">
                    <Mark name="year" />
                    <select value={form.academic_year} onChange={(e) => set('academic_year', e.target.value)}>
                      {years.map((year) => <option key={year}>{year}</option>)}
                    </select>
                  </span>
                </label>
              </div>
              <label>
                <span className="voice-name">Rating</span>
                <span className="say-field">
                  <Mark name="star" />
                  <select value={form.rating} onChange={(e) => set('rating', e.target.value)}>
                    {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} star{n > 1 ? 's' : ''}</option>)}
                  </select>
                </span>
              </label>
              <label>
                <span className="voice-name">Title<em>*</em></span>
                <span className="say-field">
                  <Mark name="pen" />
                  <input required placeholder="A short heading" value={form.title} onChange={(e) => set('title', e.target.value)} />
                </span>
                <Err errors={errors.title} />
              </label>
              <label>
                <span className="voice-name">Your review<em>*</em></span>
                <span className="say-field is-top">
                  <Mark name="note" />
                  <textarea required rows={5} placeholder="What should the next student know?" value={form.body} onChange={(e) => set('body', e.target.value)} />
                </span>
                <Err errors={errors.body} />
              </label>
              <button className="btn btn-red" disabled={busy} type="submit">{busy ? 'Sending…' : 'Submit review'}</button>
              {note ? <p className="form-note">{note}</p> : null}
            </form>
          </aside>
        </div>
      </section>
    </>
  )
}

function Err({ errors }) {
  if (!errors?.length) return null
  return <small className="field-error">{errors[0]}</small>
}

function Mark({ name }) {
  const paths = {
    user: 'M12 12a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM5.5 19.2c.6-2.6 3-4 6.5-4s5.9 1.4 6.5 4',
    mail: 'M4 6.5h16v11H4zM4 7.5l8 6 8-6',
    book: 'M5 5.2h6.2A2.8 2.8 0 0 1 14 8v11H7.2A2.2 2.2 0 0 0 5 21.2zM19 5.2h-6.2A2.8 2.8 0 0 0 10 8v11h6.8A2.2 2.2 0 0 1 19 21.2z',
    year: 'M7 4.5v2.2M17 4.5v2.2M5 9h14M6 5.8h12a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6.8a1 1 0 0 1 1-1z',
    star: 'M12 4.2 13.8 8.8 18.7 9.2 15 12.4 16.1 17.2 12 14.8 7.9 17.2 9 12.4 5.3 9.2 10.2 8.8z',
    pen: 'M5 19.2h4.2L18.6 9.8a1.6 1.6 0 0 0 0-2.3l-.9-.9a1.6 1.6 0 0 0-2.3 0L5 15z',
    note: 'M7 5.5h10v13H7zM9 9h6M9 12.2h6M9 15.4h3.5',
  }
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d={paths[name]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
