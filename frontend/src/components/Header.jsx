import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const menus = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    to: '/about',
    blurb: 'A college in the Dhauladhar, running since October 2003.',
    panel: {
      title: 'A campus in the Dhauladhar, open since 2003.',
      action: 'Read the college story',
      to: '/about',
      mark: '03',
    },
    items: [
      { to: '/about', label: 'Introduction', note: 'How Gian Jyoti began, and where the campus sits.', icon: 'campus' },
      { to: '/about#chairman', label: 'Message from Chairman', note: 'Late Shri Vidya Sagar Chaudhary, Founder.', icon: 'user' },
      { to: '/about#principal', label: 'Message from Principal', note: 'Vijayata Chaudhary.', icon: 'message' },
      { to: '/about#director', label: 'Message from Managing Director', note: 'Varinder Chaudhary.', icon: 'users' },
    ],
  },
  {
    label: 'Admission',
    to: '/admission',
    blurb: 'Tests, papers, and the rules for a seat.',
    panel: {
      title: 'Ready to begin your journey at Rajol?',
      action: 'Talk to the admission desk',
      to: '/admission',
      mark: '03',
    },
    items: [
      { to: '/admission#instruction', label: 'Admission Instruction', note: 'Certificates, photos, and what to submit.', icon: 'clipboard' },
      { to: '/academics#rules', label: 'General Rules', note: 'Attendance, leave, and the identity card.', icon: 'list' },
      { to: '/admission#criteria', label: 'Admission Criteria', note: 'B.Ed., J.B.T., BBA and BCA.', icon: 'check' },
    ],
  },
  {
    label: 'Academics',
    to: '/academics',
    blurb: 'Classes, conduct, and how students are assessed.',
    panel: {
      title: 'How learning and assessment work here.',
      action: 'See how classes run',
      to: '/academics',
      mark: '03',
    },
    items: [
      { to: '/academics#learning', label: 'Learning Methodology', note: 'Group work, seminars, and presentation.', icon: 'book' },
      { to: '/academics#evaluation', label: 'Academic Evaluation', note: 'House examinations and internal marks.', icon: 'chart' },
      { to: '/academics#conduct', label: 'Code of Conduct', note: 'Dress, phones, ragging, and discipline.', icon: 'shield' },
      { to: '/academics#redress', label: 'Redress of Student Regulations', note: 'The student grievance committee.', icon: 'scale' },
      { to: '/attendance', label: 'Punch', note: 'How attendance is kept on campus.', icon: 'clock' },
    ],
  },
  {
    label: 'Our Community',
    to: '/community',
    blurb: 'Teachers, the office, placement, and student bodies.',
    panel: {
      title: 'The people who keep this college running.',
      action: 'Meet the campus',
      to: '/community',
      mark: '03',
    },
    items: [
      { to: '/community#bba-staff', label: 'BBA Staff', note: 'The management programme.', icon: 'briefcase' },
      { to: '/community#non-teaching', label: 'Non Teaching Staff', note: 'Office, library, and campus support.', icon: 'id' },
      { to: '/community#teaching', label: 'Teaching Department', note: 'Classrooms across the college.', icon: 'board' },
      { to: '/community#bca-staff', label: 'BCA Staff', note: 'Computer applications.', icon: 'monitor' },
      { to: '/community#bed-staff', label: 'B. Ed. Staff', note: 'Teacher education.', icon: 'book' },
      { to: '/community#jbt-staff', label: 'J.B.T. Staff', note: 'Elementary teacher training.', icon: 'pencil' },
      { to: '/community#placement', label: 'Placement Cell', note: 'Training, interviews, and counselling.', icon: 'target' },
      { to: '/community#caste', label: 'Caste Discrimination', note: 'The college lists this committee.', icon: 'scale' },
      { to: '/community#csca', label: 'C. S. C. A.', note: 'College students’ central association.', icon: 'users' },
    ],
  },
  { label: 'Affiliations', to: '/affiliations' },
  {
    label: 'Courses',
    to: '/courses',
    blurb: 'Four programmes. One campus at Rajol.',
    panel: {
      title: 'Four programmes. One campus at Rajol.',
      action: 'Browse the programmes',
      to: '/courses',
      mark: '04',
    },
    items: [
      { to: '/courses/bca', label: 'BCA Programme', note: 'Three years in software, networking, and the web.', icon: 'monitor' },
      { to: '/courses/bba', label: 'BBA Programme', note: 'Six semesters for corporate careers.', icon: 'briefcase' },
      { to: '/courses/bed', label: 'B. Ed Programme', note: 'Teacher education with H.P. University.', icon: 'book' },
      { to: '/courses/jbt', label: 'J.B.T. Programme', note: 'Two years with the H.P. Board, Dharamshala.', icon: 'pencil' },
    ],
  },
  { label: 'Infrastructure', to: '/campus' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Review', to: '/reviews' },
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
      <div className="utility">
        <div className="utility-group">
          <span><Pin /> Rajol, Kangra (H.P)</span>
          <a href="mailto:gianjyoti@ymail.com"><Mail /> gianjyoti@ymail.com</a>
          <a href="tel:+919218431945"><Phone /> 92184-31945</a>
        </div>
        <div className="utility-group">
          <Link to="/attendance">Online Attendance</Link>
          <Link to="/campus">Campus</Link>
          <Link to="/contact">Book a Tour</Link>
          <span className="socials" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M14.2 8.2H16.5V5.5h-2.3C12 5.5 10.6 7 10.6 9.2V11H8.2v2.6h2.4V20h2.8v-6.4h2.3l.6-2.6h-2.9V9.4c0-.6.4-1.2 1-1.2z" /></svg>
            <svg viewBox="0 0 24 24"><path d="M6.5 6.5l11 11m0-11l-11 11" /></svg>
            <svg viewBox="0 0 24 24"><path d="M10 8.2v7.6L17.2 12 10 8.2z" /></svg>
          </span>
        </div>
      </div>

      <div className="midbar">
        <Link to="/" className="brand" aria-label="Gian Jyoti home">
          <img src="/logo-header.png" alt="Gian Jyoti Institute of Bachelor Education" />
        </Link>
        <div className="ticker" aria-label="Scholarships for admission in BBA">
          <div className="ticker-track">
            {Array.from({ length: 8 }).map((_, index) => (
              <span key={index}>Scholarships for Admission in BBA</span>
            ))}
          </div>
        </div>
        <Link className="review-pill" to="/reviews">Submit Your Review</Link>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <i /><i /><i />
        </button>
      </div>

      <div className="mainnav-wrap">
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
                    <div className="mega-links">
                      {item.items.map((link) => (
                        <Link key={link.to} to={link.to}>
                          <MegaGlyph name={link.icon} />
                          <span>
                            <strong>{link.label}</strong>
                            <small>{link.note}</small>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <aside className="mega-card">
                      <span className="mega-mark" aria-hidden="true">{item.panel.mark}</span>
                      <strong>{item.panel.title}</strong>
                      <Link to={item.panel.to}>
                        <span>{item.panel.action}</span>
                        <i aria-hidden="true">
                          <svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" /></svg>
                        </i>
                      </Link>
                    </aside>
                  </div>
                </div>
              </div>
            )
          })}
        </nav>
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

function Pin() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.2" /></svg>
  )
}
function Mail() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M4 7l8 6 8-6" /></svg>
  )
}
function Phone() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h4l1.5 4-2.2 1.4a12 12 0 0 0 5.3 5.3L17 11.5 21 13v4a2 2 0 0 1-2.2 2A16 16 0 0 1 5 5.2 2 2 0 0 1 7 3z" /></svg>
  )
}
