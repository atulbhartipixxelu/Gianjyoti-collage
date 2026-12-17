import { useEffect, useRef, useState } from 'react'
import { api, useTitle } from '../api'

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: 'grid' },
  { id: 'enquiries', label: 'Enquiries', icon: 'mail' },
  { id: 'reviews', label: 'Testimonials', icon: 'star' },
  { id: 'gallery', label: 'Gallery', icon: 'image' },
  { id: 'videos', label: 'Videos', icon: 'play' },
  { id: 'teachers', label: 'Teachers', icon: 'users' },
  { id: 'courses', label: 'Programmes', icon: 'book' },
]

const DEPARTMENTS = [
  { key: 'bba', label: 'BBA' },
  { key: 'bca', label: 'BCA' },
  { key: 'bed', label: 'B.Ed.' },
  { key: 'jbt', label: 'J.B.T.' },
  { key: 'teaching', label: 'Teaching department' },
  { key: 'office', label: 'Non-teaching' },
]

export default function Office() {
  useTitle('Office desk')
  const [token, setToken] = useState(() => sessionStorage.getItem('gj-office') || '')
  const [draft, setDraft] = useState('')
  const [summary, setSummary] = useState(null)
  const [panel, setPanel] = useState('dashboard')
  const [query, setQuery] = useState('')
  const [note, setNote] = useState('')

  async function load(nextToken) {
    const data = await api('/api/office/summary', { headers: { 'X-Office-Token': nextToken } })
    setSummary(data)
  }

  useEffect(() => {
    if (!token) return undefined
    let live = true
    load(token).catch((error) => {
      if (!live) return
      sessionStorage.removeItem('gj-office')
      setToken('')
      setNote(error.message)
    })
    return () => {
      live = false
    }
  }, [token])

  async function unlock(event) {
    event.preventDefault()
    setNote('')
    try {
      await load(draft.trim())
      sessionStorage.setItem('gj-office', draft.trim())
      setToken(draft.trim())
    } catch (error) {
      setNote(error.message)
    }
  }

  function leave() {
    sessionStorage.removeItem('gj-office')
    setToken('')
    setSummary(null)
    setDraft('')
  }

  async function setStatus(id, action) {
    await api(`/api/office/reviews/${id}/${action}`, {
      method: 'POST',
      headers: { 'X-Office-Token': token },
    })
    await load(token)
  }

  if (!token) {
    return (
      <div className="desk-lock">
        <form className="desk-lock-card" onSubmit={unlock}>
          <img className="desk-lock-logo" src="/logo-header.png" alt="Gian Jyoti Institute of Bachelor Education" />
          <h1>Office desk</h1>
          <p>This page is not in the public menu. Use the office token from the backend environment file.</p>
          <label>
            Office token
            <input value={draft} onChange={(event) => setDraft(event.target.value)} autoComplete="off" />
          </label>
          <button type="submit">Open the desk</button>
          {note ? <p className="desk-note">{note}</p> : null}
        </form>
      </div>
    )
  }

  const counts = summary?.counts
  const needle = query.trim().toLowerCase()
  const enquiries = (summary?.enquiries || []).filter((row) => matches(row, needle, ['name', 'email', 'phone', 'course', 'message', 'type']))
  const reviews = (summary?.reviews || []).filter((row) => matches(row, needle, ['name', 'course', 'title', 'body', 'status']))
  const courses = (summary?.courses || []).filter((row) => matches(row, needle, ['name', 'code', 'seats']))
  const gallery = (summary?.gallery || []).filter((row) => matches(row, needle, ['title', 'category']))
  const videos = (summary?.videos || []).filter((row) => matches(row, needle, ['title']))
  const teachers = (summary?.teachers || []).filter((row) => matches(row, needle, ['name', 'designation', 'subject', 'department', 'qualification']))

  return (
    <div className="desk">
      <header className="desk-top">
        <img className="desk-top-logo" src="/logo-header.png" alt="Gian Jyoti Institute of Bachelor Education" />
        <label className="desk-search">
          <span className="sr-only">Search the desk</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" />
        </label>
        <div className="desk-top-actions">
          <time dateTime={new Date().toISOString().slice(0, 10)}>
            {new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
          </time>
          <button type="button" className="desk-export" onClick={() => exportEnquiries(summary?.enquiries || [])}>Export</button>
        </div>
      </header>
      <div className="desk-frame">
      <aside className="desk-side">
        <p className="desk-nav-label">Menu</p>
        <nav className="desk-nav" aria-label="Office">
          {NAV.map((item) => (
            <button key={item.id} type="button" className={panel === item.id ? 'is-on' : undefined} onClick={() => setPanel(item.id)}>
              <StatIcon name={item.icon} />
              {item.label}
            </button>
          ))}
        </nav>
        <button className="desk-leave" type="button" onClick={leave}>Sign out</button>
      </aside>

      <div className="desk-main">

        {!summary ? <p className="desk-note">Loading the desk…</p> : (
          <>
            {panel === 'dashboard' && (
              <Dashboard counts={counts} months={summary.months} courses={courses} enquiries={enquiries} onOpen={setPanel} />
            )}
            {panel === 'enquiries' && <EnquiryPanel rows={enquiries} token={token} onSaved={() => load(token)} />}
            {panel === 'reviews' && <ReviewPanel rows={reviews} token={token} onSaved={() => load(token)} onStatus={setStatus} />}
            {panel === 'gallery' && <GalleryPanel rows={gallery} token={token} onSaved={() => load(token)} />}
            {panel === 'videos' && <VideoPanel rows={videos} token={token} onSaved={() => load(token)} />}
            {panel === 'teachers' && <TeacherPanel rows={teachers} token={token} onSaved={() => load(token)} />}
            {panel === 'courses' && <CourseTable rows={courses} />}
          </>
        )}
      </div>
      </div>
    </div>
  )
}

const ENQUIRY_TYPES = [
  { key: 'contact', label: 'Contact', color: '#100f12' },
  { key: 'admission', label: 'Admission', color: '#8e0710' },
  { key: 'visit', label: 'Visit', color: '#e2b04a' },
  { key: 'notice', label: 'Notice', color: '#e10613' },
]

function Dashboard({ counts, months, courses, enquiries, onOpen }) {
  const [openEnquiry, setOpenEnquiry] = useState(null)
  const monthShare = counts.enquiries ? Math.round((counts.enquiries_month / counts.enquiries) * 100) : 0
  const typeCounts = ENQUIRY_TYPES.map((type) => ({
    ...type,
    count: enquiries.filter((row) => row.type === type.key).length,
  }))
  const seatValues = courses.map((row) => Number(String(row.seats).replace(/[^\d.]/g, '')) || 0)

  return (
    <>
      <div className="desk-stats">
        <Stat label="Enquiries" value={counts.enquiries} hint={`${counts.enquiries_month ? '+' : ''}${counts.enquiries_month} this month`} up={counts.enquiries_month > 0} tone="red" color="#e10613" values={months.map((month) => month.count)} onOpen={() => onOpen('enquiries')} icon="mail" />
        <Stat label="Reviews" value={counts.reviews} hint={`${counts.approved} on the homepage`} tone="amber" color="#f0a020" values={[counts.approved, counts.pending, counts.hidden]} onOpen={() => onOpen('reviews')} icon="star" />
        <Stat label="Programmes" value={counts.courses} hint="Live on the homepage" tone="gold" color="#e2b04a" values={seatValues} onOpen={() => onOpen('courses')} icon="book" />
        <Stat label="Gallery" value={counts.gallery} hint={`${counts.teachers} teachers · ${counts.videos} videos`} tone="rose" color="#e25b86" values={[counts.gallery, counts.teachers, counts.videos, counts.facilities || 0]} onOpen={() => onOpen('gallery')} icon="image" />
      </div>

      <div className="desk-split">
        <section className="desk-card">
          <div className="desk-card-head">
            <h2><span className="desk-card-mark"><StatIcon name="mail" /></span>Enquiry mix</h2>
            <button type="button" onClick={() => onOpen('enquiries')}>View all</button>
          </div>
          <div className="desk-mix">
            <div className="desk-donut-ring">
              <MiniDonut parts={typeCounts} label="Enquiries by type" />
              <strong>{monthShare}%<small>this month</small></strong>
            </div>
            <ul className="desk-facts">
              <li><span>Total</span><b>{counts.enquiries}</b></li>
              <li><span>This month</span><b>{counts.enquiries_month}</b></li>
              {typeCounts.map((type) => (
                <li key={type.key}>
                  <span><i style={{ background: type.color }} />{type.label}</span>
                  <b>{type.count}</b>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="desk-card">
          <div className="desk-card-head">
            <h2><span className="desk-card-mark is-gold"><StatIcon name="book" /></span>Programme seats</h2>
            <button type="button" onClick={() => onOpen('courses')}>View all</button>
          </div>
          <SeatBars rows={courses} />
        </section>
      </div>

      <div className="desk-split is-board">
        <section className="desk-card">
          <div className="desk-card-head">
            <h2><span className="desk-card-mark"><StatIcon name="mail" /></span>Enquiries</h2>
            <button type="button" onClick={() => onOpen('enquiries')}>{enquiries.length} saved</button>
          </div>
          {enquiries.length === 0 ? <p className="desk-empty">No enquiries yet.</p> : (
            <table className="desk-table">
              <thead>
                <tr>
                  <th>From</th>
                  <th>Type</th>
                  <th>Course</th>
                  <th>Received</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.map((row) => (
                  <tr
                    key={row.id}
                    className="is-click"
                    tabIndex={0}
                    onClick={() => setOpenEnquiry(row)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        setOpenEnquiry(row)
                      }
                    }}
                  >
                    <td><strong>{row.name}</strong></td>
                    <td><span className={`desk-pill is-${row.type}`}>{row.type}</span></td>
                    <td>{row.course || '—'}</td>
                    <td>{new Date(row.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {openEnquiry ? <EnquiryPopup row={openEnquiry} onClose={() => setOpenEnquiry(null)} /> : null}
        </section>
        <section className="desk-card is-fill">
          <div className="desk-card-head">
            <h2><span className="desk-card-mark is-amber"><StatIcon name="star" /></span>Reviews</h2>
            <span>{counts.reviews} in total</span>
          </div>
          <ReviewDonut approved={counts.approved} pending={counts.pending} hidden={counts.hidden} />
        </section>
      </div>
    </>
  )
}

function EnquiryPopup({ row, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    function onKey(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const received = new Date(row.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <div className="desk-pop" role="presentation" onClick={onClose}>
      <div className="desk-pop-card" role="dialog" aria-modal="true" aria-labelledby="enquiry-pop-title" onClick={(event) => event.stopPropagation()}>
        <header>
          <div>
            <p className="desk-pop-kicker">Enquiry</p>
            <h2 id="enquiry-pop-title">{row.name}</h2>
          </div>
          <button ref={closeRef} type="button" className="desk-pop-close" onClick={onClose} aria-label="Close">×</button>
        </header>
        <div className="desk-pop-body">
          <span className={`desk-pill is-${row.type}`}>{row.type}</span>
          <dl>
            <div><dt>Email</dt><dd>{row.email}</dd></div>
            <div><dt>Phone</dt><dd>{row.phone || '—'}</dd></div>
            <div><dt>Course</dt><dd>{row.course || '—'}</dd></div>
            <div><dt>Received</dt><dd>{received}</dd></div>
          </dl>
          <p className="desk-pop-kicker">Message</p>
          <p className="desk-pop-message">{row.message}</p>
        </div>
      </div>
    </div>
  )
}

function FormPopup({ title, onClose, children }) {
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    function onKey(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="desk-pop" role="presentation" onClick={onClose}>
      <div className="desk-pop-card is-form" role="dialog" aria-modal="true" aria-labelledby="desk-form-title" onClick={(event) => event.stopPropagation()}>
        <header>
          <div>
            <p className="desk-pop-kicker">Office desk</p>
            <h2 id="desk-form-title">{title}</h2>
          </div>
          <button ref={closeRef} type="button" className="desk-pop-close" onClick={onClose} aria-label="Close">×</button>
        </header>
        {children}
      </div>
    </div>
  )
}

function Stat({ label, value, hint, values, onOpen, icon, tone, color, up }) {
  return (
    <button type="button" className={`desk-stat is-${tone}`} onClick={onOpen}>
      <span className="desk-stat-top">
        <span className="desk-stat-icon" aria-hidden="true"><StatIcon name={icon} /></span>
        <span>{label}</span>
      </span>
      <span className="desk-stat-row">
        <strong>{value}</strong>
        <Spark values={values} id={label} color={color} />
      </span>
      <em className={up ? 'is-up' : undefined}>{hint}</em>
    </button>
  )
}

function StatIcon({ name }) {
  const paths = {
    grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
    star: 'M12 3.5l2.2 4.6 5 .7-3.6 3.5.9 5.1L12 15.8 7.5 17.4l.9-5.1L4.8 8.8l5-.7z',
    book: 'M4 5.5h7a3 3 0 0 1 3 3V19H7a3 3 0 0 0-3 3zM20 5.5h-7a3 3 0 0 0-3 3V19h7a3 3 0 0 1 3 3z',
    image: 'M4 5h16v14H4zM8 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM5 16l4-4 3 3 3-3 4 4',
    play: 'M8 5.5v13l11-6.5z',
    users: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16.5 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM3.5 19c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4M14 15c2.2 0 4 1.3 4 3.5',
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
      <path d={paths[name]} />
    </svg>
  )
}

function Spark({ values, id, color = '#e10613' }) {
  const series = values.length ? values : [0]
  const width = 160
  const height = 56
  const max = Math.max(1, ...series)
  const step = series.length > 1 ? (width - 16) / (series.length - 1) : width
  const coords = series.map((value, index) => [8 + index * step, height - ((value / max) * (height - 18)) - 8])
  let line = `M ${coords[0][0]} ${coords[0][1]}`
  for (let index = 0; index < coords.length - 1; index += 1) {
    const previous = coords[index - 1] || coords[index]
    const current = coords[index]
    const next = coords[index + 1]
    const after = coords[index + 2] || next
    const c1x = current[0] + (next[0] - previous[0]) / 6
    const c1y = current[1] + (next[1] - previous[1]) / 6
    const c2x = next[0] - (after[0] - current[0]) / 6
    const c2y = next[1] - (after[1] - current[1]) / 6
    line += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${next[0]} ${next[1]}`
  }
  const last = coords[coords.length - 1]
  const gradient = `spark-${String(id).replace(/\s+/g, '-')}`
  return (
    <svg className="desk-spark" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.34" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L ${last[0]} ${height} L ${coords[0][0]} ${height} Z`} fill={`url(#${gradient})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={last[0]} cy={last[1]} r="3.5" fill="#fff" stroke={color} strokeWidth="2.5" />
    </svg>
  )
}

function MiniDonut({ parts, label }) {
  const total = parts.reduce((sum, part) => sum + part.count, 0)
  const radius = 42
  const circumference = 2 * Math.PI * radius
  const gap = 6
  let offset = gap / 2
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label={label}>
      <circle cx="60" cy="60" r={radius} fill="none" stroke="#f3f4f7" strokeWidth="14" />
      {total > 0 && parts.map((part) => {
        const share = (part.count / total) * circumference
        const length = Math.max(0, share - gap)
        const ring = length > 0 ? (
          <circle
            key={part.key || part.label}
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke={part.color}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={`${length} ${circumference - length}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 60 60)"
          />
        ) : null
        offset += share
        return ring
      })}
    </svg>
  )
}

function SeatBars({ rows }) {
  if (!rows.length) return <p className="desk-empty">No programmes match.</p>
  const heights = rows.map((row) => Number(String(row.seats).replace(/[^\d.]/g, '')) || 0)
  const max = Math.max(1, ...heights)
  return (
    <ul className="desk-seat-bars">
      {rows.map((row, index) => (
        <li key={row.id}>
          <strong style={{ color: heights[index] ? (index % 2 ? '#c48a12' : '#e10613') : '#b7bdc8' }}>{heights[index] || ''}</strong>
          <i>
            <b style={{ height: heights[index] ? `${Math.max(18, (heights[index] / max) * 100)}%` : '12%', background: heights[index] ? (index % 2 ? '#e2b04a' : '#e10613') : '#e4e7ee' }} />
          </i>
          <span>{row.code}</span>
          <em>{row.seats}</em>
        </li>
      ))}
    </ul>
  )
}

function ReviewDonut({ approved, pending, hidden }) {
  const parts = [
    { label: 'Approved', count: approved, color: '#e10613', radius: 52 },
    { label: 'Pending', count: pending, color: '#e2b04a', radius: 38 },
    { label: 'Hidden', count: hidden, color: '#8eb4ff', radius: 24 },
  ]
  const total = parts.reduce((sum, part) => sum + part.count, 0)
  return (
    <div className="desk-rings">
      <div className="desk-donut-ring is-plain">
        <svg viewBox="0 0 140 140" role="img" aria-label="Reviews by status">
          {parts.map((part) => {
            const circumference = 2 * Math.PI * part.radius
            const length = total ? (part.count / total) * circumference : 0
            return (
              <g key={part.label}>
                <circle cx="70" cy="70" r={part.radius} fill="none" stroke="#eef0f4" strokeWidth="11" />
                {length > 0 && (
                  <circle
                    cx="70"
                    cy="70"
                    r={part.radius}
                    fill="none"
                    stroke={part.color}
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeDasharray={`${Math.max(0, length - 8)} ${circumference - Math.max(0, length - 8)}`}
                    transform="rotate(-90 70 70)"
                  />
                )}
              </g>
            )
          })}
        </svg>
        <strong>{total}</strong>
      </div>
      <ul>
        {parts.map((part) => (
          <li key={part.label}>
            <i style={{ background: part.color }} />
            <span>{part.label}</span>
            <b>{total ? Math.round((part.count / total) * 100) : 0}%</b>
          </li>
        ))}
      </ul>
    </div>
  )
}

function CourseTable({ rows, compact = false }) {
  if (!rows.length) return <p className="desk-empty">No programmes match.</p>
  return (
    <table className="desk-table">
      <thead>
        <tr>
          <th>Code</th>
          <th>Programme</th>
          {!compact && <th>Duration</th>}
          <th>Seats</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td><b className="desk-code">{row.code}</b></td>
            <td>{row.name}</td>
            {!compact && <td>{row.duration}</td>}
            <td>{row.seats}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function EnquiryTable({ rows, compact = false }) {
  if (!rows.length) return <p className="desk-empty">No enquiries yet.</p>
  return (
    <table className="desk-table">
      <thead>
        <tr>
          <th>From</th>
          <th>Type</th>
          {!compact && <th>Contact</th>}
          {!compact && <th>Message</th>}
          <th>Received</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td>
              <strong>{row.name}</strong>
              {row.course ? <small>{row.course}</small> : null}
            </td>
            <td><span className={`desk-pill is-${row.type}`}>{row.type}</span></td>
            {!compact && <td>{row.email}<br />{row.phone}</td>}
            {!compact && <td className="is-msg">{row.message}</td>}
            <td>{new Date(row.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function EnquiryPanel({ rows, token, onSaved }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ type: 'contact', name: '', email: '', phone: '', course: '', message: '' })
  const [note, setNote] = useState('')

  async function submit(event) {
    event.preventDefault()
    setNote('')
    try {
      await api('/api/office/enquiries', {
        method: 'POST',
        headers: { 'X-Office-Token': token },
        body: JSON.stringify(form),
      })
      setForm({ type: 'contact', name: '', email: '', phone: '', course: '', message: '' })
      setNote('')
      await onSaved()
      setOpen(false)
    } catch (error) {
      setNote(error.message)
    }
  }

  return (
    <>
      <section className="desk-card">
        <div className="desk-card-head">
          <h2>Saved enquiries</h2>
          <button type="button" className="desk-add" onClick={() => setOpen(true)}>Add enquiry</button>
        </div>
        <EnquiryTable rows={rows} />
      </section>
      {open ? (
      <FormPopup title="Add an enquiry" onClose={() => setOpen(false)}>
      <form className="desk-form is-enquiry" onSubmit={submit}>
        <p>Contact, admission, a campus visit, or a notice request.</p>
        <label>Type
          <select value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })}>
            <option value="contact">Contact</option>
            <option value="admission">Admission</option>
            <option value="visit">Visit</option>
            <option value="notice">Notice</option>
          </select>
        </label>
        <label className="is-grow">Name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></label>
        <label>Phone<input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} required /></label>
        <label className="is-half">Email<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label>
        <label className="is-half">Course<input value={form.course} onChange={(event) => setForm({ ...form, course: event.target.value })} placeholder="B.Ed., BCA, BBA or J.B.T." /></label>
        <label className="is-wide">Message<textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} required /></label>
        <div className="desk-form-actions">
          {note ? <p className="desk-note">{note}</p> : <span />}
          <button type="submit">Save enquiry</button>
        </div>
      </form>
      </FormPopup>
      ) : null}
    </>
  )
}

function ReviewPanel({ rows, token, onSaved, onStatus }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', course: '', title: '', body: '', rating: '5' })
  const [note, setNote] = useState('')

  async function submit(event) {
    event.preventDefault()
    setNote('')
    try {
      await api('/api/office/reviews', {
        method: 'POST',
        headers: { 'X-Office-Token': token },
        body: JSON.stringify({ ...form, rating: Number(form.rating) }),
      })
      setForm({ name: '', email: '', course: '', title: '', body: '', rating: '5' })
      setNote('')
      await onSaved()
      setOpen(false)
    } catch (error) {
      setNote(error.message)
    }
  }

  return (
    <>
      <div className="desk-card-head">
        <h2>Testimonials</h2>
        <button type="button" className="desk-add" onClick={() => setOpen(true)}>Add testimonial</button>
      </div>
      <ReviewList rows={rows} onStatus={onStatus} />
      {open ? (
      <FormPopup title="Add a testimonial" onClose={() => setOpen(false)}>
      <form className="desk-form" onSubmit={submit}>
        <label>Name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></label>
        <label>Email<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label>
        <label>Course<input value={form.course} onChange={(event) => setForm({ ...form, course: event.target.value })} required /></label>
        <label>Rating
          <select value={form.rating} onChange={(event) => setForm({ ...form, rating: event.target.value })}>
            {[5, 4, 3, 2, 1].map((value) => <option key={value} value={value}>{value} star</option>)}
          </select>
        </label>
        <label className="is-wide">Title<input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required /></label>
        <label className="is-wide">Message<textarea value={form.body} onChange={(event) => setForm({ ...form, body: event.target.value })} required /></label>
        <button type="submit">Publish testimonial</button>
        {note ? <p className="desk-note">{note}</p> : null}
      </form>
      </FormPopup>
      ) : null}
    </>
  )
}

function GalleryPanel({ rows, token, onSaved }) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Campus')
  const [note, setNote] = useState('')

  async function submit(event) {
    event.preventDefault()
    const file = event.currentTarget.elements.image.files[0]
    if (!file) return
    const body = new FormData()
    body.append('title', title)
    body.append('category', category)
    body.append('image', file)
    setNote('')
    try {
      await api('/api/office/gallery', { method: 'POST', headers: { 'X-Office-Token': token }, body })
      setTitle('')
      setCategory('Campus')
      event.currentTarget.reset()
      setNote('')
      await onSaved()
      setOpen(false)
    } catch (error) {
      setNote(error.message)
    }
  }

  return (
    <>
      <div className="desk-card-head">
        <h2>Gallery</h2>
        <button type="button" className="desk-add" onClick={() => setOpen(true)}>Add image</button>
      </div>
      {open ? (
      <FormPopup title="Add a gallery image" onClose={() => setOpen(false)}>
      <form className="desk-form" onSubmit={submit}>
        <label>Title<input value={title} onChange={(event) => setTitle(event.target.value)} required /></label>
        <label>Category<input value={category} onChange={(event) => setCategory(event.target.value)} required /></label>
        <label>Image<input name="image" type="file" accept="image/jpeg,image/png,image/webp" required /></label>
        <button type="submit">Save image</button>
        {note ? <p className="desk-note">{note}</p> : null}
      </form>
      </FormPopup>
      ) : null}
      {rows.length === 0 ? <p className="desk-empty">No photos yet.</p> : (
        <div className="desk-photos">
          {rows.map((row) => (
            <figure key={row.id}>
              <img src={row.image} alt="" />
              <figcaption>{row.title}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </>
  )
}

function VideoPanel({ rows, token, onSaved }) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [note, setNote] = useState('')

  async function submit(event) {
    event.preventDefault()
    const file = event.currentTarget.elements.video.files[0]
    const body = new FormData()
    body.append('title', title)
    if (url) body.append('url', url)
    if (file) body.append('video', file)
    setNote('')
    try {
      await api('/api/office/videos', { method: 'POST', headers: { 'X-Office-Token': token }, body })
      setTitle('')
      setUrl('')
      event.currentTarget.reset()
      setNote('')
      await onSaved()
      setOpen(false)
    } catch (error) {
      setNote(error.message)
    }
  }

  return (
    <>
      <div className="desk-card-head">
        <h2>Videos</h2>
        <button type="button" className="desk-add" onClick={() => setOpen(true)}>Add video</button>
      </div>
      {open ? (
      <FormPopup title="Add a video" onClose={() => setOpen(false)}>
      <form className="desk-form" onSubmit={submit}>
        <label>Title<input value={title} onChange={(event) => setTitle(event.target.value)} required /></label>
        <label className="is-wide">Link<input value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https:// or leave blank if you upload a file" /></label>
        <label>File<input name="video" type="file" accept="video/mp4,video/webm,video/quicktime" /></label>
        <button type="submit">Save video</button>
        {note ? <p className="desk-note">{note}</p> : null}
      </form>
      </FormPopup>
      ) : null}
      {rows.length === 0 ? <p className="desk-empty">No videos yet.</p> : (
        <div className="desk-videos">
          {rows.map((row) => (
            <article key={row.id}>
              <h3>{row.title}</h3>
              <VideoFrame src={row.src} title={row.title} />
            </article>
          ))}
        </div>
      )}
    </>
  )
}

function TeacherPanel({ rows, token, onSaved }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    designation: '',
    department: 'bed',
    subject: '',
    qualification: '',
  })
  const [note, setNote] = useState('')

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  async function submit(event) {
    event.preventDefault()
    const file = event.currentTarget.elements.photo.files[0]
    const body = new FormData()
    body.append('name', form.name)
    body.append('designation', form.designation)
    body.append('department', form.department)
    if (form.subject) body.append('subject', form.subject)
    if (form.qualification) body.append('qualification', form.qualification)
    if (file) body.append('photo', file)
    setNote('')
    try {
      await api('/api/office/teachers', { method: 'POST', headers: { 'X-Office-Token': token }, body })
      setForm({ name: '', designation: '', department: 'bed', subject: '', qualification: '' })
      event.currentTarget.reset()
      setNote('')
      await onSaved()
      setOpen(false)
    } catch (error) {
      setNote(error.message)
    }
  }

  return (
    <>
      <section className="desk-card">
        <div className="desk-card-head">
          <h2>On the staff page</h2>
          <button type="button" className="desk-add" onClick={() => setOpen(true)}>Add teacher</button>
        </div>
        {rows.length === 0 ? <p className="desk-empty">No teachers yet.</p> : (
          <ul className="desk-staff">
            {rows.map((row) => (
              <li key={row.id}>
                {row.photo ? <img src={row.photo} alt="" /> : <span>{initials(row.name)}</span>}
                <div>
                  <strong>{row.name}</strong>
                  <em>{row.designation} · {DEPARTMENTS.find((item) => item.key === row.department)?.label || row.department}</em>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      {open ? (
      <FormPopup title="Add a teacher" onClose={() => setOpen(false)}>
      <form className="desk-form" onSubmit={submit}>
        <p>The name shows on the community page under the department you choose.</p>
        <label>
          Name
          <input value={form.name} onChange={(event) => set('name', event.target.value)} required />
        </label>
        <label>
          Designation
          <input value={form.designation} onChange={(event) => set('designation', event.target.value)} placeholder="Assistant Professor" required />
        </label>
        <label>
          Department
          <select value={form.department} onChange={(event) => set('department', event.target.value)}>
            {DEPARTMENTS.map((department) => (
              <option key={department.key} value={department.key}>{department.label}</option>
            ))}
          </select>
        </label>
        <label>
          Subject
          <input value={form.subject} onChange={(event) => set('subject', event.target.value)} placeholder="Optional" />
        </label>
        <label>
          Qualification
          <input value={form.qualification} onChange={(event) => set('qualification', event.target.value)} placeholder="Optional" />
        </label>
        <label>
          Photo
          <input name="photo" type="file" accept="image/jpeg,image/png,image/webp" />
        </label>
        <div className="desk-form-actions">
          {note ? <p className="desk-note">{note}</p> : <span />}
          <button type="submit">Save teacher</button>
        </div>
      </form>
      </FormPopup>
      ) : null}
    </>
  )
}

function initials(name) {
  return String(name)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function VideoFrame({ src, title }) {
  const match = String(src).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]+)/)
  if (match) {
    return <iframe title={title} src={`https://www.youtube.com/embed/${match[1]}`} allowFullScreen />
  }
  if (/\.(mp4|webm|mov)(\?|$)/i.test(src) || src.startsWith('/storage/')) {
    return <video src={src} controls />
  }
  return <a href={src} target="_blank" rel="noreferrer">{src}</a>
}

function ReviewList({ rows, onStatus }) {
  if (!rows.length) return <p className="desk-empty">No reviews yet.</p>
  return (
    <div className="desk-reviews">
      {rows.map((row) => (
        <article key={row.id}>
          <p>{row.status} · {row.rating}/5 · {row.course}</p>
          <h2>{row.title}</h2>
          <p>{row.body}</p>
          <p>{row.name} · {row.email}</p>
          <div>
            <button type="button" onClick={() => onStatus(row.id, 'approve')}>Publish</button>
            <button type="button" onClick={() => onStatus(row.id, 'hide')}>Hide</button>
          </div>
        </article>
      ))}
    </div>
  )
}

function matches(row, needle, keys) {
  if (!needle) return true
  return keys.some((key) => String(row[key] ?? '').toLowerCase().includes(needle))
}

function greeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function exportEnquiries(rows) {
  const header = ['Name', 'Type', 'Email', 'Phone', 'Course', 'Message', 'Received']
  const lines = rows.map((row) => [row.name, row.type, row.email, row.phone, row.course, row.message, row.created_at]
    .map((value) => `"${String(value ?? '').replaceAll('"', '""')}"`)
    .join(','))
  const blob = new Blob([[header.join(','), ...lines].join('\n')], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'gian-jyoti-enquiries.csv'
  link.click()
  URL.revokeObjectURL(url)
}
