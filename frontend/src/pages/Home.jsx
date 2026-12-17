import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, useApi, useTitle } from '../api'
import { Status } from '../components/ui'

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

function ValleyCampus({ college, gallery }) {
  const photo = gallery.find((item) => item.image.endsWith('07.jpg')) || gallery[0]
  const years = new Date().getFullYear() - 2003
  const points = [
    {
      title: 'Our mission',
      text: 'Make education simple to learn, and bring out the best from every student.',
      icon: 'M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4',
    },
    {
      title: 'Our vision',
      text: 'See students not only as they are, but as what they can become.',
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
          <p className="about-kicker">About the college</p>
          <h2 id="about-title">Education, made simple<br />to learn — and ambitious<br />enough to matter.</h2>
          <p>{college.about[1]}</p>
          <Link className="about-more" to="/about">
            Know more about us
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Link>
          <div className="about-points">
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

function noticeCopy() {
  return (
    <>
      <span>National Seminar on 18th November 2022 regarding “NEP 2020: Implementing strategies in Teacher Education”</span>
      <a href="https://gianjyoti.com/wp-content/uploads/2022/11/seminar.docx" target="_blank" rel="noopener noreferrer">Download brochure</a>
      <i className="ticker-star" aria-hidden="true" />
      <span>National Seminar on 19th April 2025 regarding “Preparing Students for Leadership and Social Responsibilities in Concern to Higher Education”</span>
      <i className="ticker-star" aria-hidden="true" />
    </>
  )
}

function NoticeReel() {
  return (
    <div className="notice-bar" aria-label="College notices">
      <span className="notice-label">
        <i className="ticker-star" aria-hidden="true" />
        Notice
      </span>
      <div className="notice-viewport">
        <div className="notice-track">
          <p>{noticeCopy()}</p>
          <p aria-hidden="true">{noticeCopy()}</p>
        </div>
      </div>
    </div>
  )
}

function HomeView({ data }) {
  const { college, courses, facilities, leaders, gallery, reviews } = data
  const slides = bannerSlides(gallery)

  return (
    <>
      <ReelBanner slides={slides} />
      <NoticeReel />

      <ValleyCampus college={college} gallery={gallery} />

      <ProgrammeBand courses={courses} />

      <CampusLife facilities={facilities} gallery={gallery} />

      <section className="voices-band">
        <Voices leaders={leaders} />
      </section>

      <FilmReel gallery={gallery} />

      <VoiceReel reviews={reviews} />

      <CampusFacts courses={courses} />

      <CampusNotes />
    </>
  )
}

const voiceColors = ['#6d5efc', '#3b82f6', '#e11d48', '#0ea5e9', '#d97706', '#14b8a6']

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
  { src: '/gallery/07.jpg', className: 'a', alt: 'College steps at Rajol' },
  { src: '/gallery/02.jpeg', className: 'b', alt: 'Campus grounds' },
  { src: '/gallery/10.jpg', className: 'c', alt: 'Classroom at the college' },
  { src: '/gallery/08.jpg', className: 'd', alt: 'Poster work on campus' },
  { src: '/gallery/09.jpg', className: 'e', alt: 'A class at Gian Jyoti' },
  { src: '/gallery/05.jpeg', className: 'f', alt: 'A moment of recognition' },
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
          {noteFaces.map((face) => (
            <img key={face.className} className={`note-orb ${face.className}`} src={face.src} alt={face.alt} />
          ))}
          <div className="note-copy">
            <h2 id="note-title">Stay close to news from the Rajol campus.</h2>
            <p>Seminars, admission dates and notices from the Gian Jyoti office.</p>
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
                <img src="/gallery/07.jpg" alt="" />
                <img src="/gallery/02.jpeg" alt="" />
                <img src="/gallery/10.jpg" alt="" />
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

const bannerCopy = [
  {
    file: '07.jpg',
    kicker: 'Rajol · since 2003',
    title: 'Quality with Excellence',
    line: 'Teacher education under the Dhauladhar, on a campus that opened in October 2003.',
    to: '/about',
    more: 'The college story',
  },
  {
    file: '02.jpeg',
    kicker: 'The valley campus',
    title: 'Learn above Kangra',
    line: 'Classrooms, laboratories, a library, and the open air of the Dhauladhar.',
    to: '/campus',
    more: 'Walk the campus',
  },
  {
    file: '10.jpg',
    kicker: 'Four programmes',
    title: 'B.Ed., J.B.T., BCA, BBA',
    line: 'Teaching, elementary training, computing and business — one crest.',
    to: '/courses',
    more: 'Explore programmes',
  },
  {
    file: '05.jpeg',
    kicker: 'Admissions',
    title: 'Come and see Rajol',
    line: 'NCTE recognised, and affiliated to Himachal Pradesh University, Shimla.',
    to: '/admission',
    more: 'Admission desk',
  },
]

function bannerSlides(gallery) {
  return bannerCopy.map((item) => {
    const photo = gallery.find((entry) => entry.image.endsWith(item.file)) || gallery[0]
    return photo ? { ...item, image: photo.image, alt: photo.title } : null
  }).filter(Boolean)
}

function ReelBanner({ slides }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = slides.length
  const slide = slides[index]

  useEffect(() => {
    if (paused || count < 2) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % count)
    }, SLIDE_MS)
    return () => clearInterval(timer)
  }, [paused, count, index])

  function go(next) {
    if (!count) return
    setIndex((next + count) % count)
  }

  if (!slide) return null

  return (
    <section
      className="reel"
      aria-roledescription="carousel"
      aria-label="Gian Jyoti campus"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((item, itemIndex) => (
        <div key={item.image} className={itemIndex === index ? 'reel-slide is-active' : 'reel-slide'} aria-hidden={itemIndex !== index}>
          <img src={item.image} alt={item.alt} />
        </div>
      ))}
      <div className="reel-shade" aria-hidden="true" />
      <div className="reel-copy" key={slide.image}>
        <p className="reel-kicker">{slide.kicker}</p>
        <h1>{slide.title}</h1>
        <p className="reel-line">{slide.line}</p>
        <Link className="reel-more" to={slide.to}>
          {slide.more}
          <i aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path d="M8 16 16 8M9 8h7v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </i>
        </Link>
      </div>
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

const programmeCopy = {
  bed: {
    title: 'Teacher Education',
    blurb: 'NCTE-recognised B.Ed. with H.P. University, Shimla — Arts, Medical and Non-Medical streams.',
    image: '/programmes/bed.jpg',
  },
  bca: {
    title: 'Computer Applications',
    blurb: 'Three years in software, networking, multimedia and the web. On this campus since 2009.',
    image: '/programmes/bca.jpg',
  },
  bba: {
    title: 'Business Administration',
    blurb: 'Six semesters for marketing, finance, personnel and a start in the corporate world.',
    image: '/programmes/bba.jpg',
  },
  jbt: {
    title: 'Elementary Training',
    blurb: 'A two-year J.B.T. diploma. Seats are filled by the H.P. Board entrance test, Dharamshala.',
    image: '/programmes/jbt.jpg',
  },
}

const LIFE_PAGE = 6

const lifeLook = {
  'Fully Wi-Fi campus': { file: '07.jpg', badge: 'Campus', meta: ['Whole campus', '2 computer centres'], tag: 'Wi-Fi', position: 'center top' },
  'Equipped laboratories': { file: '10.jpg', badge: 'Labs', meta: ['IT labs', 'University norms'], tag: 'Equipped', position: 'center' },
  'Library & information centre': { file: '10.jpg', badge: 'Library', meta: ['Reading room', 'Computerised'], tag: 'Library', position: 'center top' },
  Playground: { file: '02.jpeg', badge: 'Sports', meta: ['3 acres', 'Garden & sports'], tag: 'Open air', position: 'center' },
  Cafeteria: { file: '02.jpeg', badge: 'Campus', meta: ['Main building', 'Beside the garden'], tag: 'On campus', position: 'center top' },
  'College hostel': { file: '07.jpg', badge: 'Stay', meta: ['Rajol campus', 'For students'], tag: 'Hostel', position: 'center' },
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
  return /^\d+$/.test(String(seats).trim()) ? `${seats} Seats` : 'By merit'
}

function ProgrammeBand({ courses }) {
  const count = courses.length
  const trackRef = useRef(null)
  const [index, setIndex] = useState(count)
  const [step, setStep] = useState(0)
  const [animate, setAnimate] = useState(false)
  const [paused, setPaused] = useState(false)
  const [moveId, setMoveId] = useState(0)
  const loop = count ? [...courses, ...courses, ...courses] : []
  const position = count ? ((index % count) + count) % count : 0
  const progressFrom = count ? (position / count) * 100 : 0
  const progressTo = count ? ((position + 1) / count) * 100 : 0

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined
    const measure = () => {
      const card = track.querySelector('.cat-card')
      if (!card) return
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0
      setStep(card.getBoundingClientRect().width + gap)
    }
    measure()
    const observer = new ResizeObserver(measure)
    if (track.parentElement) observer.observe(track.parentElement)
    return () => observer.disconnect()
  }, [count])

  useEffect(() => {
    if (!count || (index >= count && index < count * 2)) return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => {
      setAnimate(false)
      setIndex(count + ((index % count) + count) % count)
    }, reduced ? 0 : 680)
    return () => window.clearTimeout(timer)
  }, [index, count])

  useEffect(() => {
    if (paused || count < 2) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setTimeout(() => {
      setAnimate(true)
      setIndex((value) => value + 1)
      setMoveId((value) => value + 1)
    }, 4200)
    return () => window.clearTimeout(timer)
  }, [paused, count, moveId])

  function shift(direction) {
    setAnimate(true)
    setIndex((value) => value + direction)
    setMoveId((value) => value + 1)
  }

  return (
    <section
      className="cat-section"
      aria-labelledby="programme-band-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
    >
      <div className="wrap cat-wrap">
        <ReadingArt />
        <div className="cat-head">
          <p className="cat-badge">Our programmes</p>
          <h2 id="programme-band-title">Teaching, computing<br />and business at Rajol</h2>
        </div>
        <div className="cat-viewport">
          <div
            className={animate ? 'cat-track' : 'cat-track is-instant'}
            ref={trackRef}
            style={{ transform: `translate3d(${-index * step}px, 0, 0)` }}
          >
            {loop.map((course, copyIndex) => {
              const copy = programmeCopy[course.slug] || { image: '/programmes/bed.jpg' }
              return (
                <Link key={`${course.slug}-${copyIndex}`} to={`/courses/${course.slug}`} className="cat-card" tabIndex={copyIndex >= count && copyIndex < count * 2 ? undefined : -1}>
                  <span className="cat-icon" aria-hidden="true"><img src={copy.image} alt="" /></span>
                  <h3>{course.name}</h3>
                  <p>{course.summary}</p>
                  <span className="cat-pill">
                    <span>{seatLabel(course.seats)}</span>
                    <i aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="16" height="16">
                        <path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </i>
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
        <div className="cat-controls">
          <button type="button" aria-label="Previous programmes" onClick={() => shift(-1)}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div className="cat-progress" aria-hidden="true">
            <i
              key={position}
              className={paused ? 'is-paused' : undefined}
              style={{ '--from': `${progressFrom}%`, '--to': `${progressTo}%` }}
            />
          </div>
          <button type="button" aria-label="Next programmes" onClick={() => shift(1)}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

function ReadingArt() {
  return (
    <svg className="cat-art" viewBox="0 0 280 190" aria-hidden="true">
      <ellipse cx="138" cy="168" rx="92" ry="10" fill="rgba(0,0,0,0.18)" />
      <path d="M28 132c28-18 62-8 86 6 8 5 6 16-10 18-28 4-58-4-78-12-6-2-6-10 2-12z" fill="#16382f" />
      <ellipse cx="36" cy="142" rx="18" ry="8" fill="#e2b04a" />
      <path d="M98 128c36-34 92-22 112 4 6 8-2 20-22 18-34-4-70 8-96 2-10-2-8-18 6-24z" fill="#f7f1e6" />
      <path d="M168 118c18 10 28 8 36 2" fill="none" stroke="#f3c7a6" strokeWidth="9" strokeLinecap="round" />
      <circle cx="206" cy="86" r="24" fill="#f3c7a6" />
      <path d="M186 82c4-28 36-32 48-12 6 10 2 24-8 30-8-14-22-12-30-4-4 4-8-4-10-14z" fill="#1c2430" />
      <circle cx="214" cy="84" r="1.6" fill="#1c2430" />
      <path d="M210 92c4 3 8 3 11 0" fill="none" stroke="#c4896a" strokeWidth="1.4" strokeLinecap="round" />
      <g transform="translate(132 126) rotate(-16)">
        <rect x="0" y="0" width="54" height="36" rx="2" fill="#e10613" />
        <rect x="26" y="3" width="25" height="30" fill="#fffdfb" />
        <path d="M30 10h16M30 16h16M30 22h12" stroke="#d9c7a4" strokeWidth="1.4" strokeLinecap="round" />
      </g>
      <rect x="196" y="138" width="28" height="8" rx="1.5" fill="#e2b04a" transform="rotate(-8 210 142)" />
      <rect x="198" y="132" width="28" height="8" rx="1.5" fill="#8e0710" transform="rotate(6 212 136)" />
    </svg>
  )
}
