import { useState } from 'react'
import { api, useApi, useTitle } from '../api'
import { InnerCta, InnerHero, ProgrammeCard, Stars, Status } from '../components/ui'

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
    <div className="ab-page in-page">
      <InnerHero
        image="/banner/class.jpg"
        eyebrow="Student reviews"
        title="Honest words help the next student decide."
        lede="Published reviews are checked by the college. A new review stays private until it is approved."
        action={<InnerCta href="#write-review">Write a review</InnerCta>}
      >
        <ProgrammeCard />
      </InnerHero>
      <section className="ab-story">
        <div className="wrap in-review-grid">
          <div>
            <div className="ab-story-copy">
              <h2>Published reviews</h2>
              <p className="ab-lead">Checked by the college before they appear here.</p>
            </div>
            <Status loading={loading} error={error}>
              {reviews.length === 0 ? <p className="in-note">No published reviews yet. Be the first to write one.</p> : (
                <div className="in-reviews">
                  {reviews.map((review) => (
                    <article key={review.id}>
                      <Stars value={review.rating} />
                      <h3>{review.title}</h3>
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
          <aside className="ab-apply" id="write-review">
            <p>Write a review</p>
            <h2>Tell the next student.</h2>
            <form className="form" onSubmit={onSubmit}>
              <label className="hp">
                Website
                <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set('website', e.target.value)} />
              </label>
              <label>
                Full name
                <input required placeholder="Your name" value={form.name} onChange={(e) => set('name', e.target.value)} />
                <Err errors={errors.name} />
              </label>
              <label>
                Email
                <input required type="email" placeholder="you@email.com" value={form.email} onChange={(e) => set('email', e.target.value)} />
                <Err errors={errors.email} />
              </label>
              <div className="form-row">
                <label>
                  Course
                  <select value={form.course} onChange={(e) => set('course', e.target.value)}>
                    {courses.map((course) => <option key={course}>{course}</option>)}
                  </select>
                </label>
                <label>
                  Year
                  <select value={form.academic_year} onChange={(e) => set('academic_year', e.target.value)}>
                    {years.map((year) => <option key={year}>{year}</option>)}
                  </select>
                </label>
              </div>
              <label>
                Rating
                <select value={form.rating} onChange={(e) => set('rating', e.target.value)}>
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} star{n > 1 ? 's' : ''}</option>)}
                </select>
              </label>
              <label>
                Title
                <input required placeholder="A short heading" value={form.title} onChange={(e) => set('title', e.target.value)} />
                <Err errors={errors.title} />
              </label>
              <label>
                Your review
                <textarea required rows={5} placeholder="What should the next student know?" value={form.body} onChange={(e) => set('body', e.target.value)} />
                <Err errors={errors.body} />
              </label>
              <button className="btn btn-red" disabled={busy} type="submit">{busy ? 'Sending…' : 'Submit review'}</button>
              {note ? <p className="form-note">{note}</p> : null}
            </form>
          </aside>
        </div>
      </section>
    </div>
  )
}

function Err({ errors }) {
  if (!errors?.length) return null
  return <small className="field-error">{errors[0]}</small>
}
