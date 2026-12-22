import { useEffect, useRef, useState } from 'react'
import { api, holdBoot, notifySiteUpdate, releaseBoot, useTitle } from '../api'

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: 'grid' },
  { id: 'enquiries', label: 'Enquiries', icon: 'mail' },
  { id: 'reviews', label: 'Testimonials', icon: 'star' },
  { id: 'gallery', label: 'Gallery', icon: 'image' },
  { id: 'videos', label: 'Videos', icon: 'play' },
  { id: 'posts', label: 'Blog', icon: 'book' },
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
  const [savedNote, setSavedNote] = useState('')

  async function load(nextToken) {
    const data = await api('/api/office/summary', { headers: { 'X-Office-Token': nextToken } })
    notifySiteUpdate()
    setSummary(data)
  }

  useEffect(() => {
    if (!token) return undefined
    let live = true
    holdBoot()
    load(token).catch((error) => {
      if (!live) return
      sessionStorage.removeItem('gj-office')
      setToken('')
      setNote(error.message)
    }).finally(() => {
      if (live) releaseBoot()
    })
    return () => {
      live = false
      releaseBoot()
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

  async function saved(message) {
    if (message) setSavedNote(message)
    await load(token)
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
  const courses = (summary?.courses || []).filter((row) => matches(row, needle, ['name', 'code', 'seats', 'duration']))
  const gallery = (summary?.gallery || []).filter((row) => matches(row, needle, ['title', 'category']))
  const videos = (summary?.videos || []).filter((row) => matches(row, needle, ['title']))
  const posts = (summary?.posts || []).filter((row) => matches(row, needle, ['title', 'category', 'excerpt']))
  const teachers = (summary?.teachers || []).filter((row) => matches(row, needle, ['name', 'designation', 'subject', 'department', 'qualification', 'experience']))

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
            <button key={item.id} type="button" className={panel === item.id ? 'is-on' : undefined} onClick={() => { setSavedNote(''); setPanel(item.id) }}>
              <StatIcon name={item.icon} />
              {item.label}
            </button>
          ))}
        </nav>
        <button className="desk-leave" type="button" onClick={leave}>Sign out</button>
      </aside>

      <div className="desk-main">

        {!summary ? null : (
          <>
            {savedNote ? <p className="desk-save-note" role="status">{savedNote}</p> : null}
            {panel === 'dashboard' && (
              <Dashboard counts={counts} months={summary.months} courses={courses} enquiries={enquiries} onOpen={setPanel} />
            )}
            {panel === 'enquiries' && <EnquiryPanel rows={enquiries} token={token} onSaved={(message) => saved(message)} />}
            {panel === 'reviews' && <ReviewPanel rows={reviews} token={token} onSaved={(message) => saved(message)} onStatus={setStatus} />}
            {panel === 'gallery' && <GalleryPanel rows={gallery} token={token} canSort={!needle} onSaved={(message) => saved(message)} />}
            {panel === 'videos' && <VideoPanel rows={videos} token={token} canSort={!needle} onSaved={(message) => saved(message)} />}
            {panel === 'posts' && <BlogPanel rows={posts} token={token} canSort={!needle} onSaved={(message) => saved(message)} />}
            {panel === 'teachers' && <TeacherPanel rows={teachers} token={token} canSort={!needle} onSaved={(message) => saved(message)} />}
            {panel === 'courses' && <CoursePanel rows={courses} />}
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
        <Stat label="Gallery" value={counts.gallery} hint={`${counts.posts || 0} blog posts · ${counts.videos} videos`} tone="rose" color="#e25b86" values={[counts.gallery, counts.posts || 0, counts.videos, counts.facilities || 0]} onOpen={() => onOpen('gallery')} icon="image" />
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

function saveError(error) {
  const fields = error?.errors && typeof error.errors === 'object'
    ? [...new Set(Object.values(error.errors).flat().filter(Boolean))]
    : []
  if (fields.length) return fields.join(' ')
  if (error?.message === 'Failed to fetch') return 'The office could not reach the server. Check that the site is running, then try again.'
  if (!error?.message || /cannot read propert|is not a function/i.test(error.message)) {
    return 'This record could not be saved. Please check the form and try again.'
  }
  return error.message
}

function FormAlert({ message }) {
  if (!message) return null
  return (
    <div className="desk-form-alert" role="alert">
      <strong>Could not save</strong>
      <p>{message}</p>
    </div>
  )
}

function FormPopup({ title, onClose, children }) {
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const card = closeRef.current?.closest('.desk-pop-card')
    const field = card?.querySelector('input:not([type="file"]), select, textarea')
    ;(field || closeRef.current)?.focus()
    function onKey(event) {
      if (event.key === 'Escape') onCloseRef.current()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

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

function seatText(seats) {
  return /^\d+$/.test(String(seats).trim()) ? `${seats} seats` : String(seats)
}

function CoursePanel({ rows }) {
  return (
    <section className="desk-card">
      <div className="desk-card-head">
        <h2>Programmes</h2>
        <span>{rows.length} on the site</span>
      </div>
      {rows.length === 0 ? <p className="desk-empty">No programmes match.</p> : (
        <div className="desk-programmes">
          {rows.map((row) => (
            <article key={row.id}>
              <img src={`/programmes/${row.slug}.jpg`} alt="" />
              <div>
                <b className="desk-code">{row.code}</b>
                <h3>{row.name}</h3>
                <dl>
                  <div>
                    <dt>Duration</dt>
                    <dd>{row.duration}</dd>
                  </div>
                  <div>
                    <dt>Seats</dt>
                    <dd>{seatText(row.seats)}</dd>
                  </div>
                </dl>
                <a href={`/courses/${row.slug}`}>View page</a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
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
      await onSaved('Enquiry saved.')
      setOpen(false)
    } catch (error) {
      setNote(saveError(error))
    }
  }

  return (
    <>
      <section className="desk-card">
        <div className="desk-card-head">
          <h2>Saved enquiries</h2>
          <button type="button" className="desk-add" onClick={() => { setNote(''); setOpen(true) }}>Add enquiry</button>
        </div>
        <EnquiryTable rows={rows} />
      </section>
      {open ? (
      <FormPopup title="Add an enquiry" onClose={() => setOpen(false)}>
      <form className="desk-form is-enquiry" onSubmit={submit}>
        <FormAlert message={note} />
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
          <span />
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
      await onSaved('Testimonial saved.')
      setOpen(false)
    } catch (error) {
      setNote(saveError(error))
    }
  }

  return (
    <>
      <div className="desk-card-head">
        <h2>Testimonials</h2>
        <button type="button" className="desk-add" onClick={() => { setNote(''); setOpen(true) }}>Add testimonial</button>
      </div>
      <ReviewList rows={rows} onStatus={onStatus} />
      {open ? (
      <FormPopup title="Add a testimonial" onClose={() => setOpen(false)}>
      <form className="desk-form" onSubmit={submit}>
        <FormAlert message={note} />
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
      </form>
      </FormPopup>
      ) : null}
    </>
  )
}

function GalleryPanel({ rows, token, canSort, onSaved }) {
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Campus')
  const [note, setNote] = useState('')
  const [items, setItems] = useState(rows)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [view, setView] = useState('cards')
  const needle = query.trim().toLowerCase()
  const categories = ['All', ...new Set(items.map((row) => row.category).filter(Boolean))]
  const visible = items.filter((row) => {
    const inCategory = filter === 'All' || row.category === filter
    const inSearch = !needle || `${row.title} ${row.category}`.toLowerCase().includes(needle)
    return inCategory && inSearch
  })
  const sorting = canSort && !needle && filter === 'All'
  const drag = useDragSort(items, setItems, sorting, (ids) => saveOrder('/api/office/gallery/reorder', ids, token, onSaved))

  useEffect(() => { setItems(rows) }, [rows])

  function startCreate() {
    setEditing(null)
    setTitle('')
    setCategory('Campus')
    setNote('')
    setOpen(true)
  }

  function startEdit(row) {
    setEditing(row)
    setTitle(row.title)
    setCategory(row.category)
    setNote('')
    setOpen(true)
  }

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const file = form.elements.image.files[0]
    if (!editing && !file) {
      setNote('Choose a photo before saving.')
      return
    }
    const body = new FormData()
    body.append('title', title)
    body.append('category', category)
    if (file) body.append('image', file)
    setNote('')
    try {
      await api(editing ? `/api/office/gallery/${editing.id}` : '/api/office/gallery', {
        method: 'POST',
        headers: { 'X-Office-Token': token },
        body,
      })
      setTitle('')
      setCategory('Campus')
      form.reset()
      setNote('')
      await onSaved(editing ? 'Photo updated.' : 'Photo saved.')
      setOpen(false)
      setEditing(null)
    } catch (error) {
      setNote(saveError(error))
    }
  }

  async function remove(row) {
    if (!window.confirm(`Delete “${row.title}”?`)) return
    try {
      await api(`/api/office/gallery/${row.id}`, { method: 'DELETE', headers: { 'X-Office-Token': token } })
      await onSaved()
    } catch (error) {
      window.alert(error.message)
    }
  }

  return (
    <>
      <section className="desk-card">
      <div className="desk-card-head">
        <h2>Gallery</h2>
        <button type="button" className="desk-add" onClick={startCreate}>Add image</button>
      </div>
      <div className="desk-gallery-tools">
        <label className="desk-gallery-search">
          <span className="sr-only">Search photos</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search photos" />
        </label>
        <div className="desk-gallery-filters" role="tablist" aria-label="Photo categories">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={name === filter}
              className={name === filter ? 'is-on' : undefined}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="desk-gallery-views" role="group" aria-label="Gallery design">
          {[
            { id: 'cards', label: 'Cards' },
            { id: 'compact', label: 'Compact' },
            { id: 'list', label: 'List' },
          ].map((option) => (
            <button
              key={option.id}
              type="button"
              className={view === option.id ? 'is-on' : undefined}
              aria-pressed={view === option.id}
              onClick={() => setView(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      {sorting && items.length > 1 ? <p className="desk-hint">Drag a photo to change its order on the site.</p> : null}
      {!sorting && items.length > 1 ? <p className="desk-hint">Clear search and category to drag photos into a new order.</p> : null}
      {open ? (
      <FormPopup title={editing ? 'Edit gallery image' : 'Add a gallery image'} onClose={() => { setOpen(false); setEditing(null) }}>
      <form className="desk-form" onSubmit={submit}>
        <FormAlert message={note} />
        <label>Title<input value={title} onChange={(event) => setTitle(event.target.value)} required /></label>
        <label>Category<input value={category} onChange={(event) => setCategory(event.target.value)} required /></label>
        <label>Image<input name="image" type="file" accept="image/jpeg,image/png,image/webp" required={!editing} /></label>
        <button type="submit">{editing ? 'Save changes' : 'Save image'}</button>
      </form>
      </FormPopup>
      ) : null}
      {items.length === 0 ? <p className="desk-empty">No photos yet.</p> : visible.length === 0 ? <p className="desk-empty">No photos match this search.</p> : (
        <div className={`desk-photos is-${view}`}>
          {(sorting ? items : visible).map((row, index) => (
            <figure key={row.id} className={drag.over === index ? 'is-over' : undefined} {...drag.bind(index)}>
              <div className="desk-photo-bar">
                <DragHandle show={sorting} />
                <small>{row.category}</small>
              </div>
              <DeskImage src={row.image} />
              <figcaption>
                <span>{row.title}</span>
              </figcaption>
              <div className="desk-item-actions">
                <button type="button" draggable={false} onClick={() => startEdit(row)}>Edit</button>
                <button type="button" className="is-danger" draggable={false} onClick={() => remove(row)}>Delete</button>
              </div>
            </figure>
          ))}
        </div>
      )}
      </section>
    </>
  )
}

function VideoPanel({ rows, token, canSort, onSaved }) {
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [note, setNote] = useState('')
  const [items, setItems] = useState(rows)
  const drag = useDragSort(items, setItems, canSort, (ids) => saveOrder('/api/office/videos/reorder', ids, token, onSaved))

  useEffect(() => { setItems(rows) }, [rows])

  function startCreate() {
    setEditing(null)
    setTitle('')
    setUrl('')
    setNote('')
    setOpen(true)
  }

  function startEdit(row) {
    setEditing(row)
    setTitle(row.title)
    setUrl(String(row.src || '').startsWith('http') ? row.src : '')
    setNote('')
    setOpen(true)
  }

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const file = form.elements.video.files[0]
    if (!editing && !file && !url) {
      setNote('Add a video file or a link.')
      return
    }
    const body = new FormData()
    body.append('title', title)
    if (url) body.append('url', url)
    if (file) body.append('video', file)
    setNote('')
    try {
      await api(editing ? `/api/office/videos/${editing.id}` : '/api/office/videos', {
        method: 'POST',
        headers: { 'X-Office-Token': token },
        body,
      })
      setTitle('')
      setUrl('')
      form.reset()
      setNote('')
      await onSaved(editing ? 'Video updated.' : 'Video saved.')
      setOpen(false)
      setEditing(null)
    } catch (error) {
      setNote(saveError(error))
    }
  }

  async function remove(row) {
    if (!window.confirm(`Delete “${row.title}”?`)) return
    try {
      await api(`/api/office/videos/${row.id}`, { method: 'DELETE', headers: { 'X-Office-Token': token } })
      await onSaved()
    } catch (error) {
      window.alert(error.message)
    }
  }

  return (
    <>
      <section className="desk-card">
      <div className="desk-card-head">
        <h2>Videos</h2>
        <button type="button" className="desk-add" onClick={startCreate}>Add video</button>
      </div>
      {canSort && items.length > 1 ? <p className="desk-hint">Drag a video to change its order on the site.</p> : null}
      {open ? (
      <FormPopup title={editing ? 'Edit video' : 'Add a video'} onClose={() => { setOpen(false); setEditing(null) }}>
      <form className="desk-form" onSubmit={submit}>
        <FormAlert message={note} />
        <label>Title<input value={title} onChange={(event) => setTitle(event.target.value)} required /></label>
        <label className="is-wide">Link<input value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https:// or leave blank if you upload a file" /></label>
        <label>File<input name="video" type="file" accept="video/mp4,video/webm,video/quicktime" /></label>
        <button type="submit">{editing ? 'Save changes' : 'Save video'}</button>
      </form>
      </FormPopup>
      ) : null}
      {items.length === 0 ? <p className="desk-empty">No videos yet.</p> : (
        <div className="desk-videos">
          {items.map((row, index) => (
            <article key={row.id} className={drag.over === index ? 'is-over' : undefined} {...drag.bind(index)}>
              <div className="desk-video-head">
                <DragHandle show={canSort} />
                <h3>{row.title}</h3>
              </div>
              <VideoFrame src={row.src} title={row.title} />
              <div className="desk-item-actions">
                <button type="button" draggable={false} onClick={() => startEdit(row)}>Edit</button>
                <button type="button" className="is-danger" draggable={false} onClick={() => remove(row)}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      )}
      </section>
    </>
  )
}

function BlogPanel({ rows, token, canSort, onSaved }) {
  const empty = { title: '', category: 'Seminar', excerpt: '', body: '', alt: '', banner_alt: '', published_on: '', link_url: '', link_label: '' }
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(empty)
  const [note, setNote] = useState('')
  const [items, setItems] = useState(rows)
  const drag = useDragSort(items, setItems, canSort, (ids) => saveOrder('/api/office/posts/reorder', ids, token, onSaved))

  useEffect(() => { setItems(rows) }, [rows])

  function startCreate() {
    setEditing(null)
    setForm(empty)
    setNote('')
    setOpen(true)
  }

  function startEdit(row) {
    setEditing(row)
    setForm({
      title: row.title || '',
      category: row.category || '',
      excerpt: row.excerpt || '',
      body: row.body || '',
      alt: row.alt || '',
      banner_alt: row.banner_alt || '',
      published_on: row.published_on || '',
      link_url: row.link_url || '',
      link_label: row.link_label || '',
    })
    setNote('')
    setOpen(true)
  }

  function setField(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  async function submit(event) {
    event.preventDefault()
    const formEl = event.currentTarget
    const file = formEl.elements.image.files[0]
    const banner = formEl.elements.banner_image.files[0]
    if (!editing && (!file || !banner)) {
      setNote('Add a featured photo and a banner photo.')
      return
    }
    const body = new FormData()
    Object.entries(form).forEach(([key, value]) => body.append(key, value))
    if (file) body.append('image', file)
    if (banner) body.append('banner_image', banner)
    setNote('')
    try {
      await api(editing ? `/api/office/posts/${editing.id}` : '/api/office/posts', {
        method: 'POST',
        headers: { 'X-Office-Token': token },
        body,
      })
      setForm(empty)
      formEl.reset()
      await onSaved(editing ? 'Post updated.' : 'Post saved.')
      setOpen(false)
      setEditing(null)
    } catch (error) {
      setNote(saveError(error))
    }
  }

  async function remove(row) {
    if (!window.confirm(`Delete “${row.title}”?`)) return
    try {
      await api(`/api/office/posts/${row.id}`, { method: 'DELETE', headers: { 'X-Office-Token': token } })
      await onSaved()
    } catch (error) {
      window.alert(error.message)
    }
  }

  return (
    <>
      <section className="desk-card">
      <div className="desk-card-head">
        <h2>Blog</h2>
        <button type="button" className="desk-add" onClick={startCreate}>Add post</button>
      </div>
      {canSort && items.length > 1 ? <p className="desk-hint">Drag a post to change its order on the blog page.</p> : null}
      {open ? (
      <FormPopup title={editing ? 'Edit blog post' : 'Add a blog post'} onClose={() => { setOpen(false); setEditing(null) }}>
      <form className="desk-form" onSubmit={submit}>
        <FormAlert message={note} />
        <label className="is-wide">Title<input value={form.title} onChange={(event) => setField('title', event.target.value)} required /></label>
        <label>Category<input value={form.category} onChange={(event) => setField('category', event.target.value)} required /></label>
        <label>Date<input type="date" value={form.published_on} onChange={(event) => setField('published_on', event.target.value)} required /></label>
        <label className="is-wide">Short text<textarea value={form.excerpt} onChange={(event) => setField('excerpt', event.target.value)} required /></label>
        <label className="is-wide">Full post<textarea value={form.body} onChange={(event) => setField('body', event.target.value)} required /></label>
        <label>Featured photo<input name="image" type="file" accept="image/jpeg,image/png,image/webp" /></label>
        <label>Featured photo alt text<input value={form.alt} onChange={(event) => setField('alt', event.target.value)} /></label>
        {editing?.image ? <p className="is-wide desk-hint">Current featured photo is already saved. Choose a file only to replace it.</p> : null}
        <label>Banner photo<input name="banner_image" type="file" accept="image/jpeg,image/png,image/webp" /></label>
        <label>Banner photo alt text<input value={form.banner_alt} onChange={(event) => setField('banner_alt', event.target.value)} /></label>
        {editing?.banner_image ? <p className="is-wide desk-hint">Current banner photo is already saved. Choose a file only to replace it.</p> : null}
        <label className="is-wide">Link<input value={form.link_url} onChange={(event) => setField('link_url', event.target.value)} placeholder="https:// or /community#csca" /></label>
        <label>Link label<input value={form.link_label} onChange={(event) => setField('link_label', event.target.value)} /></label>
        <button type="submit">{editing ? 'Save changes' : 'Save post'}</button>
      </form>
      </FormPopup>
      ) : null}
      {items.length === 0 ? <p className="desk-empty">No blog posts yet.</p> : (
        <div className="desk-videos">
          {items.map((row, index) => (
            <article key={row.id} className={drag.over === index ? 'is-over' : undefined} {...drag.bind(index)}>
              <div className="desk-video-head">
                <DragHandle show={canSort} />
                <h3>{row.title}</h3>
              </div>
              <DeskImage src={row.image} alt={row.alt || row.title} />
              <p>{row.category} · {row.published_on}</p>
              {row.banner_image ? <p>Banner photo saved</p> : <p>Banner photo missing</p>}
              <div className="desk-item-actions">
                <button type="button" draggable={false} onClick={() => startEdit(row)}>Edit</button>
                <button type="button" className="is-danger" draggable={false} onClick={() => remove(row)}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      )}
      </section>
    </>
  )
}

function TeacherPanel({ rows, token, canSort, onSaved }) {
  const empty = { name: '', designation: '', department: 'teaching', subject: '', qualification: '', experience: '' }
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(empty)
  const [note, setNote] = useState('')
  const [items, setItems] = useState(rows)
  const [page, setPage] = useState(1)
  const drag = useDragSort(items, setItems, canSort, (ids) => saveOrder('/api/office/teachers/reorder', ids, token, onSaved))
  const pageSize = 15
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize))
  const start = (Math.min(page, pageCount) - 1) * pageSize
  const visible = items.slice(start, start + pageSize)

  const rowKey = rows.map((row) => row.id).join(',')

  useEffect(() => { setItems(rows) }, [rows])
  useEffect(() => { setPage(1) }, [rowKey])
  useEffect(() => {
    if (page > pageCount) setPage(pageCount)
  }, [page, pageCount])

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function startCreate() {
    setEditing(null)
    setForm(empty)
    setNote('')
    setOpen(true)
  }

  function startEdit(row) {
    setEditing(row)
    setForm({
      name: row.name || '',
      designation: row.designation || '',
      department: row.department || 'teaching',
      subject: row.subject || '',
      qualification: row.qualification || '',
      experience: row.experience || '',
    })
    setNote('')
    setOpen(true)
  }

  async function submit(event) {
    event.preventDefault()
    const formEl = event.currentTarget
    const file = formEl.elements.photo.files[0]
    const body = new FormData()
    body.append('name', form.name)
    body.append('designation', form.designation)
    body.append('department', form.department)
    body.append('subject', form.subject)
    body.append('qualification', form.qualification)
    body.append('experience', form.experience)
    if (file) body.append('photo', file)
    setNote('')
    try {
      await api(editing ? `/api/office/teachers/${editing.id}` : '/api/office/teachers', {
        method: 'POST',
        headers: { 'X-Office-Token': token },
        body,
      })
      setForm(empty)
      formEl.reset()
      setNote('')
      await onSaved(editing ? 'Teacher updated.' : 'Teacher saved.')
      setOpen(false)
      setEditing(null)
    } catch (error) {
      setNote(saveError(error))
    }
  }

  async function remove(row) {
    if (!window.confirm(`Delete “${row.name}”?`)) return
    try {
      await api(`/api/office/teachers/${row.id}`, { method: 'DELETE', headers: { 'X-Office-Token': token } })
      await onSaved()
    } catch (error) {
      window.alert(error.message)
    }
  }

  return (
    <>
      <section className="desk-card">
        <div className="desk-card-head">
          <h2>On the staff page</h2>
          <button type="button" className="desk-add" onClick={startCreate}>Add teacher</button>
        </div>
        {canSort && items.length > 1 ? <p className="desk-hint">Drag a teacher to change the order.</p> : null}
        {items.length === 0 ? <p className="desk-empty">No teachers yet.</p> : (
          <>
          <ul className="desk-staff">
            {visible.map((row, localIndex) => {
              const index = start + localIndex
              return (
              <li key={row.id} className={[canSort ? 'has-drag' : '', drag.over === index ? 'is-over' : ''].filter(Boolean).join(' ') || undefined} {...drag.bind(index)}>
                <DragHandle show={canSort} />
                <StaffPhoto photo={row.photo} name={row.name} />
                <div>
                  <strong>{row.name}</strong>
                  <em>{row.designation} · {DEPARTMENTS.find((item) => item.key === row.department)?.label || row.department}</em>
                </div>
                <div className="desk-item-actions">
                  <button type="button" draggable={false} onClick={() => startEdit(row)}>Edit</button>
                  <button type="button" className="is-danger" draggable={false} onClick={() => remove(row)}>Delete</button>
                </div>
              </li>
              )
            })}
          </ul>
          {pageCount > 1 ? (
            <nav className="desk-pager" aria-label="Staff pages">
              <button type="button" disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>Previous</button>
              {Array.from({ length: pageCount }, (_, index) => (
                <button
                  key={index + 1}
                  type="button"
                  className={page === index + 1 ? 'is-active' : undefined}
                  aria-current={page === index + 1 ? 'page' : undefined}
                  onClick={() => setPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}
              <button type="button" disabled={page >= pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))}>Next</button>
            </nav>
          ) : null}
          </>
        )}
      </section>
      {open ? (
      <FormPopup title={editing ? 'Edit teacher' : 'Add a teacher'} onClose={() => { setOpen(false); setEditing(null) }}>
      <form className="desk-form" onSubmit={submit}>
        <FormAlert message={note} />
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
          Experience
          <input value={form.experience} onChange={(event) => set('experience', event.target.value)} placeholder="Optional" />
        </label>
        <label>
          Photo
          <input name="photo" type="file" accept="image/jpeg,image/png,image/webp" />
        </label>
        <div className="desk-form-actions">
          <span />
          <button type="submit">{editing ? 'Save changes' : 'Save teacher'}</button>
        </div>
      </form>
      </FormPopup>
      ) : null}
    </>
  )
}

function DragHandle({ show, overlay = false }) {
  if (!show) return null
  return (
    <span className={overlay ? 'desk-drag is-overlay' : 'desk-drag'} title="Drag to reorder" aria-hidden="true">
      <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
        <circle cx="5" cy="3.5" r="1.35" />
        <circle cx="11" cy="3.5" r="1.35" />
        <circle cx="5" cy="8" r="1.35" />
        <circle cx="11" cy="8" r="1.35" />
        <circle cx="5" cy="12.5" r="1.35" />
        <circle cx="11" cy="12.5" r="1.35" />
      </svg>
    </span>
  )
}

function useDragSort(items, setItems, enabled, onReorder) {
  const [from, setFrom] = useState(null)
  const [over, setOver] = useState(null)

  function bind(index) {
    if (!enabled) return {}
    return {
      draggable: true,
      onDragStart: (event) => {
        setFrom(index)
        event.dataTransfer.effectAllowed = 'move'
        event.dataTransfer.setData('text/plain', String(index))
      },
      onDragOver: (event) => {
        event.preventDefault()
        setOver(index)
      },
      onDrop: async (event) => {
        event.preventDefault()
        const start = from ?? Number(event.dataTransfer.getData('text/plain'))
        setFrom(null)
        setOver(null)
        if (!Number.isInteger(start) || start === index) return
        const next = [...items]
        const [moved] = next.splice(start, 1)
        next.splice(index, 0, moved)
        setItems(next)
        await onReorder(next.map((row) => row.id))
      },
      onDragEnd: () => {
        setFrom(null)
        setOver(null)
      },
    }
  }

  return { over, bind }
}

async function saveOrder(path, ids, token, onSaved) {
  try {
    await api(path, {
      method: 'POST',
      headers: { 'X-Office-Token': token },
      body: JSON.stringify({ ids }),
    })
  } catch (error) {
    window.alert(error.message)
  }
  await onSaved()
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

function StaffPhoto({ photo, name }) {
  const [failed, setFailed] = useState(false)
  if (!photo || failed) return <span>{initials(name)}</span>
  return <img src={photo} alt="" draggable={false} onError={() => setFailed(true)} />
}

function DeskImage({ src, alt = '' }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return <span className="desk-image-missing">Photo unavailable</span>
  return <img src={src} alt={alt} draggable={false} onError={() => setFailed(true)} />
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
