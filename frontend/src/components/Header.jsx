import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const menus = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    to: '/about',
    blurb: 'A college in the Dhauladhar, running since October 2003.',
    lead: 'How Gian Jyoti began, and where the campus sits.',
    panel: {
      title: 'A campus at Rajol, open since October 2003.',
      action: 'Read about the college',
      to: '/about',
      mark: '03',
    },
    items: [
      { to: '/about', label: 'About College', note: 'How Gian Jyoti began, and where the campus sits.', icon: 'campus' },
      { to: '/about#principal', label: "Principal's Message", note: 'Vijayata Chaudhary.', icon: 'message' },
      { to: '/#vision', label: 'Vision & Mission', note: 'Make education simple, and see what students can become.', icon: 'target' },
    ],
  },
  {
    label: 'Staff',
    to: '/community',
    blurb: 'Faculty and the people who run the campus.',
    lead: 'Faculty listed by department.',
    panel: {
      title: 'Faculty and the people who run the campus.',
      action: 'See the staff list',
      to: '/community',
      mark: '02',
    },
    items: [
      { to: '/community#teaching', label: 'Teaching Staff', note: 'Faculty published by the college.', icon: 'user' },
      { to: '/community#non-teaching', label: 'Non-Teaching Staff', note: 'Office, library, labs and campus support.', icon: 'users' },
    ],
  },
  {
    label: 'Admission',
    to: '/admission',
    blurb: 'Courses, eligibility, and the syllabus.',
    lead: 'B.Ed., J.B.T., BCA and BBA.',
    panel: {
      title: 'Courses, eligibility and the syllabus.',
      action: 'Talk to the admission desk',
      to: '/admission',
      mark: '04',
    },
    items: [
      { to: '/courses', label: 'Course Offered', note: 'B.Ed., J.B.T., BCA and BBA.', icon: 'book' },
      { to: '/community#placement', label: 'Prospects', note: 'Placement cell, interviews and counselling.', icon: 'briefcase' },
      { to: '/admission#criteria', label: 'Eligibility Criteria', note: 'Entrance tests and qualifying marks.', icon: 'check' },
      { to: '/courses', label: 'Syllabus', note: 'Each programme page carries its syllabus.', icon: 'clipboard' },
    ],
  },
  {
    label: 'Courses',
    to: '/courses',
    blurb: 'Four programmes. One campus at Rajol.',
    lead: 'B.Ed., D.El.Ed, BCA and BBA.',
    panel: {
      title: 'B.Ed., D.El.Ed, BCA and BBA at Rajol.',
      action: 'Browse the programmes',
      to: '/courses',
      mark: '04',
    },
    items: [
      { to: '/courses/bed', label: 'B.Ed', note: 'Teacher education with H.P. University.', icon: 'book' },
      { to: '/courses/jbt', label: 'D.El.Ed', note: 'The J.B.T. programme, with the H.P. Board, Dharamshala.', icon: 'pencil' },
      { to: '/courses/bca', label: 'BCA', note: 'Three years in software, networking and the web.', icon: 'monitor' },
      { to: '/courses/bba', label: 'BBA', note: 'Six semesters for corporate careers.', icon: 'briefcase' },
    ],
  },
  {
    label: 'Gallery',
    to: '/gallery',
    blurb: 'The campus, in photographs.',
    lead: 'Campus photographs.',
    panel: {
      title: 'The campus, in photographs.',
      action: 'Open the gallery',
      to: '/gallery',
      mark: '04',
    },
    items: [
      { to: '/campus', label: 'Infrastructure', note: 'Three acres, classrooms, labs and a library.', icon: 'campus' },
      { to: '/gallery', label: 'Photos', note: 'Campus photographs.', icon: 'image' },
      { to: '/gallery/videos', label: 'Videos', note: 'Films the college has added.', icon: 'play' },
      { to: '/gallery/press', label: 'Press Coverage', note: 'Photographs the college has published.', icon: 'board' },
    ],
  },
  {
    label: 'Activities',
    to: '/gallery',
    blurb: 'Campus activities at Rajol.',
    lead: 'Campus activity photographs.',
    panel: {
      title: 'Campus activities at Rajol.',
      action: 'See campus photographs',
      to: '/gallery',
      mark: '02',
    },
    items: [
      { to: '/gallery', label: 'NCC', note: 'Campus activity photographs.', icon: 'shield' },
      { to: '/gallery', label: 'NSS', note: 'Campus activity photographs.', icon: 'users' },
    ],
  },
  { label: 'Contact Us', to: '/contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState(null)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
    setSub(null)
  }, [location.pathname, location.hash])

  return (
    <header className="site-header">
      <div className="head-shell">
        <Link to="/" className="brand" aria-label="Gian Jyoti home">
          <img src="/logo-header.png" alt="Gian Jyoti Institute of Bachelor Education" />
        </Link>
        <div className="head-side">
          <div className="utility">
            <div className="utility-group">
              <Link to="/attendance">Online Attendance</Link>
              <Link to="/campus">Campus</Link>
            </div>
            <span className="socials" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M14.2 8.2H16.5V5.5h-2.3C12 5.5 10.6 7 10.6 9.2V11H8.2v2.6h2.4V20h2.8v-6.4h2.3l.6-2.6h-2.9V9.4c0-.6.4-1.2 1-1.2z" /></svg>
              <svg viewBox="0 0 24 24"><path d="M6.5 6.5l11 11m0-11l-11 11" /></svg>
              <svg viewBox="0 0 24 24"><path d="M10 8.2v7.6L17.2 12 10 8.2z" /></svg>
            </span>
          </div>
          <div className="navrow">
        <nav className={open ? 'mainnav open' : 'mainnav'} aria-label="Primary">
          {menus.map((item) => {
            if (!item.items) {
              return (
                <NavLink key={item.label} to={item.to} end={item.to === '/'} className="nav-link">
                  {item.label}
                </NavLink>
              )
            }
            return (
              <div key={item.label} className={sub === item.label ? 'has-sub open' : 'has-sub'}>
                <NavLink to={item.to} className="nav-link">
                  {item.label}
                  <span className="caret" aria-hidden="true" />
                </NavLink>
                <button
                  type="button"
                  className="sub-toggle"
                  aria-expanded={sub === item.label}
                  aria-label={`${item.label} menu`}
                  onClick={() => setSub((current) => (current === item.label ? null : item.label))}
                />
                <div className="mega">
                  <div className="mega-layout">
                    <div className="mega-inner">
                      <div className="mega-intro">
                        <p>{item.label}</p>
                        <strong>{item.blurb}</strong>
                        <span>{item.lead}</span>
                        <Link className="mega-more" to={item.panel.to}>
                          {item.panel.action}
                          <i aria-hidden="true">→</i>
                        </Link>
                        <svg className="mega-hills" viewBox="0 0 280 90" aria-hidden="true">
                          <path d="M0 78 38 46l28 18 34-40 30 28 26-16 32 30 28-22 64 34v12H0z" />
                          <path fill="none" d="M18 78c8-16 18-16 26 0M52 78c6-12 14-12 20 0M168 78c7-14 16-14 24 0" />
                        </svg>
                      </div>
                      <div className={`mega-links is-${item.items.length}`}>
                        {item.items.map((link) => (
                          <Link key={link.label} to={link.to}>
                            <MegaGlyph name={link.icon} />
                            <span>
                              <strong>{link.label}</strong>
                              <small>{link.note}</small>
                            </span>
                            <span className="mega-chevron" aria-hidden="true">›</span>
                          </Link>
                        ))}
                      </div>
                      <aside className="mega-card">
                        <img src="/banner/campus.jpg" alt="Banner photo" />
                        <strong>{item.panel.title}</strong>
                        <Link to={item.panel.to} aria-label={item.panel.action}>
                          <i aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                          </i>
                        </Link>
                      </aside>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </nav>
        <a className="head-phone" href="tel:+919218431945">92184-31945</a>
        <Link className="apply-now" to="/admission">Apply Now</Link>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <i /><i /><i />
        </button>
          </div>
        </div>
      </div>
    </header>
  )
}

const iconShapes = {
  campus: (
    <>
      <path d="M3.5 10.5 12 4l8.5 6.5" />
      <path d="M6 10.2V20h12V10.2" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3" />
      <path d="M5.5 19c.8-3.2 3.2-5 6.5-5s5.7 1.8 6.5 5" />
    </>
  ),
  message: <path d="M5 6.5h14v9H8.2L5 18.2V6.5z" />,
  users: (
    <>
      <circle cx="9" cy="9" r="2.4" />
      <circle cx="16" cy="10" r="2" />
      <path d="M4.2 18.5c.6-2.6 2.4-4 4.8-4s4.1 1.4 4.7 4" />
      <path d="M13.6 14.8c1.3-.4 2.7-.3 4 .7.9 1.1 1.4 2.1 1.7 3" />
    </>
  ),
  clipboard: (
    <>
      <path d="M9 4.2h6V6H9z" />
      <rect x="5" y="5.2" width="14" height="14.5" rx="2" />
      <path d="M8.5 11h7M8.5 14.5h7" />
    </>
  ),
  list: (
    <>
      <path d="M9 7h10M9 12h10M9 17h10" />
      <path d="M5 7h.01M5 12h.01M5 17h.01" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M8.4 12.2 11 14.7l4.7-5.2" />
    </>
  ),
  book: (
    <>
      <path d="M4.5 5.5h6A2.2 2.2 0 0 1 12.7 7.7V19a2 2 0 0 0-2.2-1.4H4.5z" />
      <path d="M19.5 5.5h-6A2.2 2.2 0 0 0 11.3 7.7V19a2 2 0 0 1 2.2-1.4h6z" />
    </>
  ),
  chart: (
    <>
      <path d="M4 19h16" />
      <path d="M7.5 16V11M12 16V7.5M16.5 16v-5" />
    </>
  ),
  shield: <path d="M12 3.5 19 6.2v5.4c0 4-2.8 6.8-7 8.4-4.2-1.6-7-4.4-7-8.4V6.2z" />,
  scale: (
    <>
      <path d="M12 4v15M7.5 20h9" />
      <path d="M5 9h14" />
      <path d="M5 9 3.4 13.2a2.3 2.3 0 0 0 4.4 0z" />
      <path d="M19 9l-1.6 4.2a2.3 2.3 0 0 0 4.4 0z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4.4l2.8 1.8" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3.5" y="8" width="17" height="11" rx="2" />
      <path d="M8.5 8V6.6A1.6 1.6 0 0 1 10.1 5h3.8a1.6 1.6 0 0 1 1.6 1.6V8" />
      <path d="M3.5 13h17" />
    </>
  ),
  id: (
    <>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <circle cx="9" cy="11" r="1.8" />
      <path d="M6.8 16.2c.4-1.3 1.2-2 2.2-2s1.8.7 2.2 2" />
      <path d="M13.2 10h4.2M13.2 13h3" />
    </>
  ),
  board: (
    <>
      <rect x="4" y="4" width="16" height="12" rx="1.6" />
      <path d="M8 20h8M12 16v4M7.5 8.2h6M7.5 11.4h9" />
    </>
  ),
  monitor: (
    <>
      <rect x="3.5" y="4.5" width="17" height="11" rx="2" />
      <path d="M8 19.5h8M12 15.5v4" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.8V6M12 18v3.2M2.8 12H6M18 12h3.2" />
    </>
  ),
  pencil: (
    <>
      <path d="M14.2 5.2 18.8 9.8 8.8 19.6 4 20l.6-4.8z" />
      <path d="M12.8 6.6 17.4 11.2" />
    </>
  ),
  image: (
    <>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <circle cx="9" cy="10" r="1.4" />
      <path d="m4 16 4.2-3.4 3 2.4 2.6-2.2L20 16" />
    </>
  ),
  play: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M10.2 9.2v5.6L15.4 12z" />
    </>
  ),
}

function MegaGlyph({ name }) {
  return (
    <span className="mega-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {iconShapes[name]}
      </svg>
    </span>
  )
}

