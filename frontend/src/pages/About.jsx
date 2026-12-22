import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApi, useTitle } from '../api'
import { Status } from '../components/ui'

function leaderId(role) {
  if (role === 'Founder') return 'chairman'
  if (role === 'Principal') return 'principal'
  return 'director'
}

function officeLine(leader) {
  const office = leader.designation.replace(/^Message from the /i, '')
  if (office.toLowerCase() === leader.role.toLowerCase()) return leader.role
  return `${office} · ${leader.role}`
}

function openingLine(message) {
  const cut = message.search(/[.!?](?:\s|$)/)
  if (cut === -1) return { lead: message, rest: '' }
  const end = cut + 1
  return { lead: message.slice(0, end).trim(), rest: message.slice(end).trim() }
}

function InstituteMessages({ leaders }) {
  const [active, setActive] = useState(() => {
    const fromHash = leaders.findIndex((leader) => leaderId(leader.role) === window.location.hash.replace('#', ''))
    if (fromHash >= 0) return fromHash
    const principal = leaders.findIndex((leader) => leader.role === 'Principal')
    return principal >= 0 ? principal : 0
  })
  const [open, setOpen] = useState(false)
  const [overflows, setOverflows] = useState(false)
  const copyRef = useRef(null)

  useEffect(() => {
    const pick = () => {
      const id = window.location.hash.replace('#', '')
      const index = leaders.findIndex((leader) => leaderId(leader.role) === id)
      if (index >= 0) setActive(index)
    }
    pick()
    window.addEventListener('hashchange', pick)
    return () => window.removeEventListener('hashchange', pick)
  }, [leaders])

  const leader = leaders[active]
  const rest = leader ? openingLine(leader.message).rest : ''

  useEffect(() => {
    const el = copyRef.current
    if (!el || open) return
    setOverflows(el.scrollHeight > el.clientHeight + 1)
  }, [leader, open, rest])

  if (!leader) return null
  const { lead } = openingLine(leader.message)

  return (
    <section className="ab-leaders" aria-label="Messages from the institute">
      <div className="wrap ab-note">
        <div>
          <div className="ab-tabs" role="tablist" aria-label="Messages from the institute">
            {leaders.map((item, index) => {
              const selected = index === active
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={selected ? 'is-active' : ''}
                  onClick={() => {
                    setActive(index)
                    setOpen(false)
                    window.history.replaceState(null, '', `#${leaderId(item.role)}`)
                  }}
                >
                  {item.role}
                </button>
              )
            })}
          </div>
          <article id={leaderId(leader.role)}>
            <h2 id="messages-title">{lead}</h2>
            {rest ? (
              <p ref={copyRef} className={open ? 'ab-note-copy is-open' : 'ab-note-copy'}>{rest}</p>
            ) : null}
            {rest && (overflows || open) ? (
              <button type="button" className="ab-more" onClick={() => setOpen((value) => !value)}>
                {open ? 'Show less' : 'Read more'}
              </button>
            ) : null}
            <h3>{leader.name}</h3>
            <p className="ab-note-role">{officeLine(leader)}</p>
          </article>
        </div>
        <figure className="ab-note-photo">
          <img src="/banner/campus.jpg" alt="Banner photo" />
        </figure>
      </div>
    </section>
  )
}

const photos = [
  ['/gallery/07.jpg', '/gallery/08.jpg'],
  ['/gallery/02.jpeg', '/gallery/10.jpg'],
]

const programmes = [
  { to: '/courses/bed', label: 'B.Ed. — Bachelor of Education' },
  { to: '/courses/jbt', label: 'J.B.T. — Elementary training' },
  { to: '/courses/bca', label: 'BCA — Computer applications' },
  { to: '/courses/bba', label: 'BBA — Business administration' },
]

const edge = [
  {
    title: 'Teacher education',
    text: 'The college received NCTE recognition on 5 July 2003. B.Ed. has 100 seats: 40 Arts, 30 Medical and 30 Non-Medical. Admission is on the entrance test conducted by H.P. University.',
  },
  {
    title: 'Four programmes',
    text: 'B.Ed., J.B.T., BCA and BBA are taught on one campus. BCA and BBA have been offered since 2009, with 40 seats in each.',
  },
  {
    title: 'Rajol campus',
    text: 'The campus covers three acres, about 10 km from Kangra and 4 km from Gaggal, on the Pathankot–Mandi highway, in the Dhauladhar range.',
  },
  {
    title: 'Classrooms and library',
    text: 'Teaching happens in 20+ classrooms and 10+ tutorial rooms, with laboratories, a seminar hall and a large library.',
  },
  {
    title: 'A connected campus',
    text: 'The campus is Wi-Fi enabled, with two computer centres on high-speed internet.',
  },
  {
    title: 'Daily life',
    text: 'The grounds include a cafeteria, garden and sports space, with separate common rooms for girls and boys.',
  },
  {
    title: 'Affiliations',
    text: 'B.Ed. is affiliated to Himachal Pradesh University, Shimla. J.B.T. follows the H.P. Board of School Education, Dharamshala. The college is NCTE recognised.',
  },
  {
    title: 'Reaching Rajol',
    text: 'Buses run from Kangra, Dharamshala, Nurpur, Palampur and Dehra. The railway station and airport are about 2 km from the campus.',
  },
  {
    title: 'Quality with Excellence',
    text: 'The institute set out to make education simple to learn, and to see students as what they can become — excellence by effort.',
  },
]

const bodies = [
  { name: 'H.P. University', place: 'Shimla', url: 'https://hpuniv.ac.in/' },
  { name: 'H.P. Board', place: 'Dharamshala', url: 'https://hpbose.org/' },
  { name: 'NCTE', place: 'Recognised 5 July 2003', url: 'https://ncte.gov.in/' },
]

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  )
}

export default function About() {
  useTitle('About')
  const { data, loading, error } = useApi('/api/site')

  return (
    <Status loading={loading} error={error}>
      {data && (
        <div className="ab-page">
          <section className="ab-hero" style={{ backgroundImage: "url('/banner/excellence.jpg')" }}>
            <div className="ab-hero-shade" />
            <div className="wrap ab-hero-grid">
              <div className="ab-hero-copy">
                <span className="ab-eyebrow">Quality with Excellence</span>
                <h1>Bachelor<br />Education</h1>
                <p>{data.college.about[0]}</p>
                <a className="ab-cta" href="#story">
                  Read more
                  <Arrow />
                </a>
              </div>
              <aside className="ab-apply">
                <p>Apply today for</p>
                <h2>Gian Jyoti programmes</h2>
                <ul>
                  {programmes.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
                <Link className="ab-cta ab-cta-block" to="/admission">
                  Apply now
                  <Arrow />
                </Link>
              </aside>
            </div>
          </section>

          <section className="ab-story" id="story">
            <div className="wrap">
              <div className="ab-story-grid">
                <div className="ab-story-copy">
                  <h2>Gian Jyoti Institute<br />of Bachelor Education</h2>
                  <p className="ab-lead">Teaching at Rajol, Kangra since October 2003.</p>
                  {data.college.about.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  <p>{data.college.recognition}</p>
                </div>
                <div className="ab-photos" aria-hidden="true">
                  {photos.map((column) => (
                    <div key={column[0]}>
                      {column.map((src) => (
                        <img key={src} src={src} alt="" />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="ab-edge" aria-labelledby="edge-title">
            <div className="wrap ab-edge-layout">
              <header>
                <p>Rajol, Kangra</p>
                <h2 id="edge-title">The Gian Jyoti<br />edge</h2>
                <p>Programmes, the campus, and the road that reaches it.</p>
              </header>
              <ol>
                {edge.map((item, index) => (
                  <li key={item.title}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="ab-bodies" aria-labelledby="bodies-title">
            <div className="wrap">
              <h2 id="bodies-title">Recognised and affiliated</h2>
              <ul>
                {bodies.map((body) => (
                  <li key={body.name}>
                    <a href={body.url} target="_blank" rel="noreferrer">
                      <strong>{body.name}</strong>
                      <span>{body.place}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <InstituteMessages leaders={data.leaders} />
        </div>
      )}
    </Status>
  )
}
