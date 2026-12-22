import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, useApi, useTitle } from '../api'
import { EnquiryForm, Status } from '../components/ui'

export default function Home() {
  useTitle('')
  const { data, loading, error } = useApi('/api/site')

  return (
    <Status loading={loading} error={error}>
      {data && <HomeView data={data} />}
    </Status>
  )
}

function SealLeaves() {
  const leaves = []
  for (let step = 0; step < 8; step += 1) {
    leaves.push((208 + step * 16) * Math.PI / 180)
    leaves.push((-28 - step * 16) * Math.PI / 180)
  }
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      {leaves.map((angle, index) => {
        const x = 60 + Math.cos(angle) * 44
        const y = 60 + Math.sin(angle) * 44
        const turn = (angle * 180) / Math.PI
        return <ellipse key={index} cx={x.toFixed(1)} cy={y.toFixed(1)} rx="7.2" ry="3.1" fill="#f6d78a" transform={`rotate(${turn.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`} />
      })}
      <path fill="#f6d78a" d="M60 13.5 61.9 17.4 66.2 17.8 62.9 20.6 63.9 24.8 60 22.6 56.1 24.8 57.1 20.6 53.8 17.8 58.1 17.4Z" />
    </svg>
  )
}

function ValleyCampus({ gallery }) {
  const photo = gallery.find((item) => item.image.endsWith('07.jpg')) || gallery[0]
  const years = new Date().getFullYear() - 2003
  const points = [
    {
      title: 'Our mission',
      text: 'To provide quality, affordable and value-based education that empowers students to become responsible citizens.',
      icon: 'M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4',
    },
    {
      title: 'Our vision',
      text: 'To become a leading institution recognised for academic excellence and holistic development.',
      icon: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zM12 12m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0',
    },
    {
      title: 'Our motto',
      text: 'Quality with Excellence.',
      icon: 'M12 3.2 14.2 8.6 20 9.1 15.6 12.9 17 18.6 12 15.6 7 18.6 8.4 12.9 4 9.1 9.8 8.6z',
    },
  ]

  return (
    <section className="about-band" aria-labelledby="about-title">
      <div className="wrap about-layout">
        {photo && (
          <figure className="about-photo">
            <img src={photo.image} alt={photo.title} />
            <figcaption className="about-seal">
              <SealLeaves />
              <strong>{years}</strong>
              <span>Years at Rajol</span>
            </figcaption>
          </figure>
        )}
        <div className="about-copy">
          <p className="about-kicker">About Us</p>
          <h2 id="about-title">Where knowledge meets<br />character, and dreams take<br />direction.</h2>
          <p>At Gian Jyoti College, we believe education is not just about earning a degree, it is about building confidence, skills and values for life. With dedicated faculty, a supportive environment and a focus on all-round development, we help every student discover their potential and prepare for a successful future.</p>
          <Link className="about-more" to="/about">
            Discover More
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Link>
          <div className="about-points" id="vision">
            {points.map((point) => (
              <article key={point.title}>
                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d={point.icon} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function HomeView({ data }) {
  const { college, courses, facilities, leaders, gallery, reviews } = data
  const slides = bannerSlides

  return (
    <>
      <ReelBanner slides={slides} />

      <ValleyCampus gallery={gallery} />

      <ProgrammeBand courses={courses} />

      <CampusLife facilities={facilities} gallery={gallery} />

      <section className="voices-band">
        <Voices leaders={leaders} />
      </section>

      <FilmReel gallery={gallery} />

      <VoiceReel reviews={reviews} />

      <CampusFacts courses={courses} />

      <CampusNotes />
      <ApplyPopup />
    </>
  )
}

const APPLY_SEEN = 'gj-apply-seen'

function applySeen() {
  try {
    return localStorage.getItem(APPLY_SEEN) === '1'
  } catch {
    return false
  }
}

function markApplySeen() {
  try {
    localStorage.setItem(APPLY_SEEN, '1')
  } catch {
    /* private mode can block storage */
  }
}

function ApplyPopup() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (applySeen()) return undefined
    let timer
    const arm = () => {
      if (timer || window.scrollY < 24) return
      timer = window.setTimeout(() => {
        markApplySeen()
        setOpen(true)
      }, 5000)
    }
    arm()
    window.addEventListener('scroll', arm, { passive: true })
    return () => {
      window.removeEventListener('scroll', arm)
      window.clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!open) return null

  return (
    <div className="apply-pop" onClick={() => setOpen(false)}>
      <div
        className="apply-pop-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="apply-pop-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="apply-pop-x" aria-label="Close" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
        <aside className="apply-pop-side">
          <img className="apply-pop-logo" src="/logo-footer.png" alt="Gian Jyoti Institute of Bachelor Education" />
          <h2>Apply <span>Now</span></h2>
          <p className="apply-pop-courses">B.Ed., J.B.T., BCA and BBA</p>
          <p className="apply-pop-note">Classrooms, labs and a library on three acres at Rajol, about 10 km from Kangra.</p>
          <a className="apply-pop-phone" href="tel:+919218431945">92184-31945</a>
          <span className="apply-pop-socials">
            <span role="img" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.2 8.2h1.9V6h-1.9C12.4 6 11 7.3 11 9.2v1.3H9.2V13H11v6.2h2.4V13h1.9l.4-2.5h-2.3V9.4c0-.6.4-1.2 1.1-1.2z" /></svg>
            </span>
            <span role="img" aria-label="X">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 4h2.4l-5.2 6 6.1 8h-4.8l-3.3-4.4L6.6 18H4.2l5.6-6.4L4 4h4.9l3 4L14.7 4zm-.8 12.6h1.3L8.2 5.3H6.8l7.1 11.3z" /></svg>
            </span>
            <span role="img" aria-label="YouTube">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 8.1a2.2 2.2 0 0 0-1.6-1.6C17.6 6.2 12 6.2 12 6.2s-5.6 0-7 .3a2.2 2.2 0 0 0-1.6 1.6A23 23 0 0 0 3 12a23 23 0 0 0 .4 3.9 2.2 2.2 0 0 0 1.6 1.6c1.4.3 7 .3 7 .3s5.6 0 7-.3a2.2 2.2 0 0 0 1.6-1.6A23 23 0 0 0 21 12a23 23 0 0 0-.4-3.9zM10.4 15.1V8.9L15.3 12l-4.9 3.1z" /></svg>
            </span>
          </span>
        </aside>
        <div className="apply-pop-form">
          <h2 id="apply-pop-title">Send Your <span>Enquiry</span></h2>
          <p className="apply-pop-lead">Fill in your details and we’ll get back to you shortly.</p>
          <EnquiryForm
            variant="reach"
            type="admission"
            courses={['B.Ed.', 'J.B.T.', 'BCA', 'BBA', 'Not sure yet']}
            submitLabel="Send Enquiry"
          />
        </div>
      </div>
    </div>
  )
}

const voiceColors = ['#6d5efc', '#3b82f6', '#e11d48', '#0ea5e9', '#d97706', '#800b12']

function initials(name) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] || '')
    .join('')
    .toUpperCase()
}

function fillVoices(items) {
  const row = []
  while (row.length < 6) row.push(...items)
  return row.slice(0, Math.max(6, items.length))
}

function FilmReel({ gallery }) {
  if (!gallery.length) return null

  return (
    <section className="exhibit-band" aria-labelledby="film-title">
      <div className="wrap">
        <header className="exhibit-head">
          <p className="exhibit-kicker">
            <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M6 0.6 7.3 4.7 11.4 6 7.3 7.3 6 11.4 4.7 7.3 0.6 6 4.7 4.7Z" fill="currentColor" /></svg>
            Through the lens
          </p>
          <h2 id="film-title">A picture is worth more than a thousand words.</h2>
          <p>Campus steps, poster work, and the days the college chose to remember.</p>
        </header>
        <div className="exhibit-grid">
          {gallery.map((item, index) => (
            <Link key={item.id} className="exhibit-card" to="/gallery">
              <img src={item.image} alt="" />
              <span>
                <em>{String(index + 1).padStart(2, '0')}</em>
                {item.title}
              </span>
            </Link>
          ))}
        </div>
        <Link className="exhibit-more" to="/gallery">
          Open the gallery
          <i aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 7h10v10M17 7 7 17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </i>
        </Link>
      </div>
    </section>
  )
}

function VoiceReel({ reviews }) {
  const voices = reviews.filter((review) => review.rating >= 5)
  if (voices.length === 0) return null
  const score = (voices.reduce((sum, review) => sum + Number(review.rating), 0) / voices.length).toFixed(1)
  const top = voices.filter((_, index) => index % 2 === 0)
  const bottom = voices.filter((_, index) => index % 2 === 1)

  return (
    <section className="voice-band" aria-labelledby="voice-title">
      <div className="wrap voice-head">
        <div>
          <p>Student voices</p>
          <h2 id="voice-title">Rated <em>{score}</em> by students at Rajol.</h2>
        </div>
        <div className="voice-badge">
          <span className="voice-g" aria-hidden="true">G</span>
          <div>
            <strong>{score} <span>★★★★★</span></strong>
            <small>{voices.length} five-star {voices.length === 1 ? 'review' : 'reviews'}</small>
          </div>
        </div>
      </div>
      <VoiceRow items={top.length ? top : voices} direction="right" />
      <VoiceRow items={bottom.length ? bottom : voices} direction="left" />
    </section>
  )
}

function VoiceRow({ items, direction }) {
  const cards = fillVoices(items)
  const set = (hidden) => cards.map((review, index) => (
    <VoiceCard key={`${hidden ? 'b' : 'a'}-${review.id}-${index}`} review={review} index={index} />
  ))

  return (
    <div className={`voice-row is-${direction}`}>
      <div className="voice-track">
        <div className="voice-set">{set(false)}</div>
        <div className="voice-set" aria-hidden="true">{set(true)}</div>
      </div>
    </div>
  )
}

function VoiceCard({ review, index }) {
  return (
    <article className="voice-card">
      <header>
        <span className="voice-stars" aria-label={`${review.rating} out of 5`}>★★★★★</span>
        <span className="voice-g" aria-hidden="true">G</span>
      </header>
      <p>{review.body}</p>
      <footer>
        <span className="voice-avatar" style={{ background: voiceColors[index % voiceColors.length] }}>{initials(review.name)}</span>
        <span>
          <strong>{review.name}</strong>
          <em>{review.course || 'Student'}</em>
        </span>
        <span className="voice-tag">{review.course || 'Student'}</span>
      </footer>
    </article>
  )
}

const noteFaces = [
  { src: '/placeholders/student-bed.jpg', className: 'a', alt: 'Banner photo', focus: 'center 18%' },
  { src: '/placeholders/student-bca.jpg', className: 'b', alt: 'Banner photo', focus: 'center 16%' },
  { src: '/placeholders/student-bba.jpg', className: 'c', alt: 'Banner photo', focus: 'center 18%' },
  { src: '/placeholders/student-jbt.jpg', className: 'd', alt: 'Banner photo', focus: 'center 16%' },
  { src: '/banner/campus.jpg', className: 'e', alt: 'Banner photo', focus: '78% 28%' },
  { src: '/banner/excellence.jpg', className: 'f', alt: 'Banner photo', focus: '82% 30%' },
]

const campusStats = [
  { value: '2003', label: 'Opened in October' },
  { value: '4', label: 'Programmes on one campus' },
  { value: '100', label: 'B.Ed. seats' },
  { value: '3 acres', label: 'Campus at Rajol' },
]

const courseFaces = {
  bed: '/placeholders/student-bed.jpg',
  bca: '/placeholders/student-bca.jpg',
  bba: '/placeholders/student-bba.jpg',
  jbt: '/placeholders/student-jbt.jpg',
}

function CampusFacts({ courses }) {
  const [start, setStart] = useState(0)
  const count = courses.length
  const shown = count === 0 ? [] : [0, 1, 2].map((step) => courses[(start + step) % count])

  function shift(direction) {
    setStart((current) => (current + direction + count) % count)
  }

  return (
    <section className="facts-band" aria-labelledby="facts-title">
      <div className="wrap facts-layout">
        <div className="facts-copy">
          <p className="eyebrow">On this campus</p>
          <h2 id="facts-title">Learning at Rajol, since October 2003.</h2>
          <p className="facts-lede">NCTE recognised and affiliated to Himachal Pradesh University, Shimla. B.Ed., J.B.T., BCA and BBA share one campus.</p>
          <div className="facts-stats">
            {campusStats.map((stat) => (
              <article key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            ))}
          </div>
        </div>
        {shown.length > 0 && (
          <aside className="facts-card">
            <header>
              <strong>Programmes at Rajol</strong>
              <div className="facts-arrows">
                <button type="button" aria-label="Previous programmes" onClick={() => shift(-1)}>
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <button type="button" aria-label="Next programmes" onClick={() => shift(1)}>
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M10 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </div>
            </header>
            <div className="facts-row">
              {shown.map((course) => {
                const numeric = /^\d+$/.test(String(course.seats))
                return (
                  <Link key={course.slug} to={`/courses/${course.slug}`}>
                    <span className="facts-orb">
                      <img src={courseFaces[course.slug] || courseFaces.bed} alt="" />
                    </span>
                    <strong>{course.code}</strong>
                    <em>{numeric ? course.seats : 'Merit'}</em>
                    <small>{numeric ? 'Seats' : 'Board entrance'}</small>
                  </Link>
                )
              })}
            </div>
          </aside>
        )}
      </div>
    </section>
  )
}

function CampusNotes() {
  const [email, setEmail] = useState('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(event) {
    event.preventDefault()
    setBusy(true)
    setNote('')
    try {
      const result = await api('/api/enquiries', {
        method: 'POST',
        body: JSON.stringify({
          type: 'notice',
          email,
          website: event.target.website?.value || '',
        }),
      })
      setNote(result.message)
      setEmail('')
    } catch (error) {
      setNote(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="note-band" aria-labelledby="note-title">
      <div className="wrap">
        <div className="note-card">
          <video className="note-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
            <source src="/newsletter-bg.mp4" type="video/mp4" />
          </video>
          <div className="note-shade" aria-hidden="true" />
          {noteFaces.map((face) => (
            <span key={face.className} className={`note-orb note-orb-ring ${face.className}`}>
              <img src={face.src} alt={face.alt} style={{ objectPosition: face.focus }} />
            </span>
          ))}
          <div className="note-copy">
            <h2 id="note-title">Stay close to news from the Rajol campus.</h2>
            <p className="note-lede">Seminars, admission dates and notices from the Gian Jyoti office.</p>
            <form className="note-form" onSubmit={onSubmit}>
              <label className="hp" aria-hidden="true">
                Website
                <input tabIndex={-1} autoComplete="off" name="website" />
              </label>
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@email.com"
                aria-label="Email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button type="submit" disabled={busy}>{busy ? 'Sending…' : 'Subscribe'}</button>
            </form>
            {note ? <p className="note-status">{note}</p> : null}
            <p className="note-meta">
              <span className="note-stack" aria-hidden="true">
                <img src="/placeholders/student-bed.jpg" alt="" />
                <img src="/placeholders/student-bca.jpg" alt="" />
                <img src="/placeholders/student-bba.jpg" alt="" />
              </span>
              B.Ed., J.B.T., BCA and BBA
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

const SLIDE_MS = 7000

const bannerSlides = [
  {
    image: '/banner/excellence.jpg',
    alt: 'Banner photo',
    focus: '62% center',
    title: 'Built for teaching',
    lines: ['Built for', 'teaching'],
    line: 'Gian Jyoti Institute of Bachelor Education, teaching at Rajol, Kangra since October 2003.',
  },
  {
    image: '/banner/campus.jpg',
    alt: 'Banner photo',
    focus: '58% center',
    title: 'Three acres at Rajol',
    lines: ['Three acres', 'at Rajol'],
    line: 'Classrooms, laboratories and a library, on three acres about 10 km from Kangra.',
  },
  {
    image: '/banner/class.jpg',
    alt: 'Banner photo',
    focus: '60% center',
    title: 'From B.Ed. to BBA',
    lines: ['From B.Ed.', 'to BBA'],
    line: 'Teacher education, elementary training, computing and business, on one campus.',
  },
  {
    image: '/banner/affiliation.jpg',
    alt: 'Banner photo',
    focus: '64% center',
    title: 'Shimla and Dharamshala',
    lines: ['Shimla and', 'Dharamshala'],
    line: 'NCTE recognised. Affiliated to Himachal Pradesh University, Shimla, and the H.P. Board, Dharamshala.',
  },
]

function BannerTitle({ lines }) {
  return (
    <h1>
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </h1>
  )
}

function ReelBanner({ slides }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [applyOpen, setApplyOpen] = useState(false)
  const count = slides.length
  const slide = slides[index]

  useEffect(() => {
    if (paused || applyOpen || count < 2) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % count)
    }, SLIDE_MS)
    return () => clearInterval(timer)
  }, [paused, applyOpen, count, index])

  useEffect(() => {
    if (!applyOpen) return undefined
    function onKey(event) {
      if (event.key === 'Escape') setApplyOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [applyOpen])

  function go(next) {
    if (!count) return
    setIndex((next + count) % count)
  }

  if (!slide) return null

  return (
    <section
      className={applyOpen ? 'reel is-apply' : 'reel'}
      aria-roledescription="carousel"
      aria-label="Gian Jyoti campus"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((item, itemIndex) => (
        <div key={item.image} className={itemIndex === index ? 'reel-slide is-active' : 'reel-slide'} aria-hidden={itemIndex !== index}>
          <img src={item.image} alt={item.alt} style={{ objectPosition: item.focus }} />
        </div>
      ))}
      <div className="reel-shade" aria-hidden="true" />
      <div className="reel-foot" key={slide.image}>
      <div className="reel-copy">
        <div className="reel-pills">
          <span>Rajol, Kangra</span>
          <span>Since October 2003</span>
          <span>NCTE recognised</span>
        </div>
        <BannerTitle lines={slide.lines} />
        <p className="reel-line">{slide.line}</p>
        <Link className="reel-tour" to="/campus">
          View the campus
          <i aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </i>
        </Link>
      </div>
      <div className="reel-dock">
        <button
          type="button"
          className={applyOpen ? 'reel-register is-open' : 'reel-register'}
          aria-expanded={applyOpen}
          aria-controls="reel-apply"
          onClick={() => setApplyOpen((open) => !open)}
        >
          Apply now
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <a className="reel-call" href="tel:+919218431945">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M7 3h4l1.5 4-2.2 1.4a12 12 0 0 0 5.3 5.3L17 11.5 21 13v4a2 2 0 0 1-2.2 2A16 16 0 0 1 5 5.2 2 2 0 0 1 7 3z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          </svg>
          <span>Call</span>
        </a>
      </div>
      </div>
      {applyOpen && (
        <div className="reel-apply" id="reel-apply" role="dialog" aria-labelledby="reel-apply-title">
          <button type="button" className="reel-apply-x" aria-label="Close enquiry form" onClick={() => setApplyOpen(false)}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
          <h2 id="reel-apply-title">Send Your <span>Enquiry</span></h2>
          <p>Fill in your details and we’ll get back to you shortly.</p>
          <EnquiryForm
            variant="reach"
            type="admission"
            courses={['B.Ed.', 'J.B.T.', 'BCA', 'BBA', 'Not sure yet']}
            submitLabel="Send Enquiry"
          />
        </div>
      )}
      <button type="button" className="reel-side prev" aria-label="Previous slide" onClick={() => go(index - 1)}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button type="button" className="reel-side next" aria-label="Next slide" onClick={() => go(index + 1)}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M10 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="reel-meter">
        {slides.map((item, itemIndex) => (
          <button
            key={item.image}
            type="button"
            className={itemIndex === index ? (paused ? 'is-active is-paused' : 'is-active') : ''}
            aria-label={item.title}
            aria-current={itemIndex === index ? 'true' : undefined}
            onClick={() => setIndex(itemIndex)}
          />
        ))}
        <span className="reel-count">{String(index + 1).padStart(2, '0')}<em> / {String(count).padStart(2, '0')}</em></span>
      </div>
    </section>
  )
}

const PROGRAMME_ORDER = ['bed', 'jbt', 'bca', 'bba']
const BROCHURE = 'https://gianjyoti.com/wp-content/uploads/2022/11/seminar.docx'

const programmeCopy = {
  bed: {
    kicker: 'Education',
    title: 'Bachelor of Education',
    code: '(B.Ed.)',
    blurb: 'Become a skilled teacher with practical training, classroom experience and expert guidance, as per H.P. University, Shimla.',
    image: '/banner/class.jpg',
    alt: 'Banner photo',
    focus: '78% center',
    metaLabel: 'Seats',
  },
  jbt: {
    kicker: 'Teacher training',
    title: 'Diploma in Elementary Education',
    code: '(D.El.Ed.)',
    blurb: 'Start teaching with this elementary diploma, with admission through the H.P. Board entrance test, Dharamshala.',
    image: '/banner/excellence.jpg',
    alt: 'Banner photo',
    focus: '72% center',
    metaLabel: 'Admission',
  },
  bca: {
    kicker: 'Computer applications',
    title: 'Bachelor of Computer Applications',
    code: '(BCA)',
    blurb: 'Build your career in IT with hands-on learning in programming, software development, web designing and networking.',
    image: '/programmes/bca.jpg',
    alt: '',
    focus: 'center',
    metaLabel: 'Seats',
  },
  bba: {
    kicker: 'Business administration',
    title: 'Bachelor of Business Administration',
    code: '(BBA)',
    blurb: 'Step into the world of business with practical knowledge of marketing, finance, human resources and entrepreneurship.',
    image: '/banner/affiliation.jpg',
    alt: 'Banner photo',
    focus: '78% center',
    metaLabel: 'Seats',
  },
}

const LIFE_PAGE = 6

const lifeLook = {
  'Fully Wi-Fi campus': { file: '07.jpg', badge: 'Campus', meta: ['Whole campus', '2 computer centres'], tag: 'Wi-Fi', position: 'center top' },
  'Equipped laboratories': { file: '10.jpg', badge: 'Labs', meta: ['IT labs', 'University norms'], tag: 'Equipped', position: 'center' },
  'Library & information centre': { file: '10.jpg', badge: 'Library', meta: ['Reading room', 'Computerised'], tag: 'Library', position: 'center top' },
  Playground: { file: '02.jpeg', badge: 'Sports', meta: ['3 acres', 'Garden & sports'], tag: 'Open air', position: 'center' },
  Cafeteria: { file: '02.jpeg', badge: 'Campus', meta: ['Main building', 'Beside the garden'], tag: 'On campus', position: 'center top' },
  'Common rooms': { file: '08.jpg', badge: 'Campus', meta: ['Girls & boys', 'Staff room'], tag: 'Indoors', position: 'center' },
  'Classrooms & seminar hall': { file: '08.jpg', badge: 'Classes', meta: ['20+ rooms', 'Seminar hall'], tag: '20+ rooms', position: 'center top' },
}

function CampusLife({ facilities, gallery }) {
  const [page, setPage] = useState(0)
  const sectionRef = useRef(null)
  const pages = Math.max(1, Math.ceil(facilities.length / LIFE_PAGE))
  const start = page * LIFE_PAGE
  const visible = facilities.slice(start, start + LIFE_PAGE)

  function turn(next) {
    setPage(next)
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="section life-section" id="campus-life" ref={sectionRef}>
      <div className="wrap">
        <header className="life-head">
          <p className="eyebrow">Campus life</p>
          <div className="life-head-row">
            <h2>Rooms, labs, a library,<br />and the open air of Kangra.</h2>
            <p>
              <strong>{String(facilities.length).padStart(2, '0')}</strong>
              Places students use on the Rajol campus, from the labs to the open ground.
            </p>
          </div>
        </header>
        <div className="life-grid">
          {visible.map((item) => {
            const look = lifeLook[item.title] || { file: '07.jpg', badge: 'Campus', meta: ['Rajol', 'On campus'], tag: 'Campus' }
            const photo = gallery.find((entry) => entry.image.endsWith(look.file))
            return (
              <article key={item.id} className="life-card">
                <div className="life-photo">
                  {photo && <img src={photo.image} alt={photo.title} style={{ objectPosition: look.position || 'center' }} />}
                  <span>{look.badge}</span>
                </div>
                <div className="life-body">
                  <div className="life-stars" aria-label="Part of the Rajol campus">
                    {Array.from({ length: 5 }).map((_, star) => <i key={star} aria-hidden="true" />)}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="life-meta">
                    {look.meta.map((bit) => <span key={bit}>{bit}</span>)}
                  </div>
                  <footer>
                    <span className="life-who"><i>GJ</i> Gian Jyoti</span>
                    <strong>{look.tag}</strong>
                  </footer>
                </div>
              </article>
            )
          })}
        </div>
        <div className="life-pager">
          <span>{start + 1}–{Math.min(start + LIFE_PAGE, facilities.length)} of {facilities.length}</span>
          <div>
            <button type="button" onClick={() => turn(page - 1)} disabled={page === 0}>Previous</button>
            <button type="button" className="is-next" onClick={() => turn(page + 1)} disabled={page >= pages - 1}>Next</button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Voices({ leaders }) {
  const slides = leaders || []
  const count = slides.length
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const active = slides[index] || slides[0]

  useEffect(() => {
    if (count < 2 || paused) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count)
    }, 8000)
    return () => window.clearInterval(timer)
  }, [count, paused, index])

  if (!active) return null

  function shift(direction) {
    setIndex((current) => (current + direction + count) % count)
  }

  return (
    <div
      className="voices-stage"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <img src="/gallery/07.jpg" alt="" />
      <div className="voices-shade" aria-hidden="true" />
      <article className="voices-slide" key={active.id} aria-live="polite">
        <span className="voices-index">{String(index + 1).padStart(2, '0')}</span>
        <p>{active.message}</p>
        <footer>
          <strong>{active.name}</strong>
          <span>{active.role}</span>
        </footer>
      </article>
      <button className="voices-arrow is-prev" type="button" aria-label="Previous message" onClick={() => shift(-1)}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button className="voices-arrow is-next" type="button" aria-label="Next message" onClick={() => shift(1)}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  )
}

function seatLabel(seats) {
  return /^\d+$/.test(String(seats).trim()) ? `${seats} Seats` : 'By Merit'
}

function durationLabel(duration) {
  return String(duration)
    .replace(/\byears\b/i, 'Years')
    .replace(/\bsemesters\b/i, 'Semesters')
    .replace(' · ', ', ')
}

function ProgrammeMark({ slug }) {
  if (slug === 'bca') {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M8 8 4 12l4 4M16 8l4 4-4 4M13 6l-2 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (slug === 'bba') {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M4 19V9m5 10V5m5 14v-7m5 7V8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }
  if (slug === 'jbt') {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M4 6.5c2.2-1 4.4-1 6.5 0v11c-2.1-1-4.3-1-6.5 0v-11zM20 6.5c-2.2-1-4.4-1-6.5 0v11c2.1-1 4.3-1 6.5 0v-11z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M3 10.5 12 6l9 4.5-9 4.5-9-4.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M7 12.6v3.2c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-3.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function programmeVisibleCount() {
  if (window.innerWidth <= 700) return 1
  if (window.innerWidth <= 980) return 2
  return 3
}

function ProgrammeBand({ courses }) {
  const ordered = PROGRAMME_ORDER
    .map((slug) => courses.find((course) => course.slug === slug))
    .filter(Boolean)
  const viewportRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(3)
  const [step, setStep] = useState(0)
  const [paused, setPaused] = useState(false)
  const maxIndex = Math.max(0, ordered.length - visible)

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return undefined
    const measure = () => {
      const nextVisible = programmeVisibleCount()
      const styles = getComputedStyle(viewport)
      const pad = (parseFloat(styles.paddingLeft) || 0) + (parseFloat(styles.paddingRight) || 0)
      const gap = parseFloat(getComputedStyle(viewport.querySelector('.cat-track')).columnGap) || 0
      const width = Math.max(0, viewport.clientWidth - pad)
      const cardWidth = nextVisible > 0 ? (width - gap * (nextVisible - 1)) / nextVisible : 0
      setVisible(nextVisible)
      setStep(cardWidth + gap)
      setIndex((current) => Math.min(current, Math.max(0, ordered.length - nextVisible)))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [ordered.length])

  useEffect(() => {
    if (maxIndex <= 0 || paused) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => {
      setIndex((current) => (current >= maxIndex ? 0 : current + 1))
    }, 3800)
    return () => window.clearInterval(timer)
  }, [maxIndex, paused])

  return (
    <section className="cat-section" aria-labelledby="programme-band-title">
      <div className="cat-motion" aria-hidden="true">
        <i></i>
        <i></i>
        <b></b>
      </div>
      <div className="wrap cat-wrap">
        <div className="cat-head">
          <div className="cat-head-copy">
            <p className="cat-badge">Academic Programs</p>
            <h2 id="programme-band-title">Explore Our Courses</h2>
            <p className="cat-lede">Choose a programme that shapes your future — practical learning, expert mentorship and career-ready skills at Gian Jyoti College.</p>
          </div>
          <aside className="cat-affili">
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22">
                <path d="M4 10h16M6 10v8m4-8v8m4-8v8m4-8v8M3 18h18M12 4l8 4H4l8-4z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              </svg>
            </span>
            <p>Programmes at Rajol</p>
            <strong>Affiliated to Himachal Pradesh University, Shimla</strong>
          </aside>
        </div>
        <div
          className="cat-slider"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
          }}
        >
          <div className="cat-viewport" ref={viewportRef}>
            <div className="cat-track" style={{ transform: `translate3d(${-index * step}px, 0, 0)` }}>
              {ordered.map((course) => {
                const copy = programmeCopy[course.slug]
                const merit = !/^\d+$/.test(String(course.seats).trim())
                return (
                  <Link key={course.slug} to={`/courses/${course.slug}`} className="cat-card">
                    <span className="cat-photo">
                      <img src={copy.image} alt={copy.alt} style={{ objectPosition: copy.focus }} />
                      <b>{copy.kicker}</b>
                    </span>
                    <span className="cat-mark" aria-hidden="true"><ProgrammeMark slug={course.slug} /></span>
                    <span className="cat-copy">
                      <h3>{copy.title} <em>{copy.code}</em></h3>
                      <p>{copy.blurb}</p>
                    </span>
                    <span className="cat-facts">
                      <span>
                        <em>Duration</em>
                        <strong>{durationLabel(course.duration)}</strong>
                      </span>
                      <span>
                        <em>{merit ? 'Admission' : copy.metaLabel}</em>
                        <strong>{seatLabel(course.seats)}</strong>
                      </span>
                    </span>
                    <span className="cat-go">
                      Explore Course
                      <i aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="14" height="14">
                          <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </i>
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
          {maxIndex > 0 ? (
            <div className="cat-dots">
              {Array.from({ length: maxIndex + 1 }, (_, dot) => (
                <button
                  key={dot}
                  type="button"
                  className={dot === index ? 'is-on' : undefined}
                  aria-label={`Show programmes ${dot + 1}`}
                  aria-current={dot === index ? 'true' : undefined}
                  onClick={() => setIndex(dot)}
                />
              ))}
            </div>
          ) : null}
        </div>
        <div className="cat-help">
          <span className="cat-help-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26">
              <path d="M3 10.5 12 6l9 4.5-9 4.5-9-4.5z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M7 12.6v3.2c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-3.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
            </svg>
          </span>
          <div>
            <strong>Not sure which course is right for you?</strong>
            <p>Talk to our counsellors and discover your path.</p>
          </div>
          <div className="cat-help-actions">
            <a href={BROCHURE} target="_blank" rel="noopener noreferrer">Download brochure</a>
            <Link to="/contact">Book a Campus Visit</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
