import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { bootIsHeld, finishBoot } from '../api'
import CursorDot from './CursorDot'
import Header from './Header'

const FEE_LINE = 'Admission open for BBA and BCA. Government subsidized fee: BBA – ₹15,000 per semester, BCA – ₹18,000 per semester.'
const NOTICE_LINES = [
  'National Seminar on 18th November 2022 regarding “NEP 2020: Implementing strategies in Teacher Education”',
  'National Seminar on 19th April 2025 regarding “Preparing Students for Leadership and Social Responsibilities in Concern to Higher Education”',
]
const BROCHURE = 'https://gianjyoti.com/wp-content/uploads/2022/11/seminar.docx'

function FeeRibbon() {
  const label = `${FEE_LINE} ${NOTICE_LINES.join(' ')} Download brochure`
  return (
    <aside className="fee-ribbon" aria-label={label}>
      <Link className="fee-ribbon-tag" to="/admission">Admission</Link>
      <div className="fee-ribbon-view">
        <div className="fee-ribbon-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="fee-ribbon-set" aria-hidden={copy === 1 || undefined}>
              {Array.from({ length: 4 }, (_, index) => (
                <p key={index}>
                  <span>{FEE_LINE}</span>
                  <i className="ticker-star" aria-hidden="true" />
                  <span>{NOTICE_LINES[0]}</span>
                  <a href={BROCHURE} target="_blank" rel="noopener noreferrer">Download brochure</a>
                  <i className="ticker-star" aria-hidden="true" />
                  <span>{NOTICE_LINES[1]}</span>
                  <i className="ticker-star" aria-hidden="true" />
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
      <Link className="fee-ribbon-tag" to="/admission">Admission</Link>
    </aside>
  )
}

export default function Layout() {
  const location = useLocation()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!bootIsHeld()) finishBoot()
    }, 180)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0)
      return undefined
    }
    const id = location.hash.slice(1)
    let tries = 0
    let timer = 0
    const go = () => {
      const node = document.getElementById(id)
      if (node) {
        node.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      tries += 1
      if (tries < 25) timer = window.setTimeout(go, 80)
    }
    timer = window.setTimeout(go, 60)
    return () => window.clearTimeout(timer)
  }, [location.pathname, location.hash])

  const desk = location.pathname === '/office'

  return (
    <>
      <CursorDot />
      <a className="skip" href="#main">Skip to content</a>
      {!desk && <Header />}
      <main id="main">
        <Outlet />
      </main>
      {!desk && <footer className="site-footer">
        <div className="wrap footer-main">
          <div className="footer-brand">
            <img src="/logo-footer.png" alt="Gian Jyoti Institute of Bachelor Education" />
            <p className="footer-blurb">
              This institute came into existence by the efforts of Gian Jyoti College, Rajol and the courtesy of the H.P. Government, H.P. University and NCTE Jaipur. It started functioning from October 2003.
            </p>
            <span className="footer-socials">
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
          </div>
          <div className="footer-links">
            <div>
              <h2>Information</h2>
              <Link to="/admission">Admission</Link>
              <Link to="/academics#rules">General Rules</Link>
              <Link to="/admission#criteria">Admission Criteria</Link>
              <Link to="/academics#evaluation">Results</Link>
              <Link to="/community">Our Community</Link>
              <Link to="/affiliations">Affiliations</Link>
              <Link to="/campus">Infrastructure</Link>
              <Link to="/gallery">Gallery</Link>
              <Link to="/blog">Blog</Link>
              <Link to="/reviews">Review</Link>
            </div>
            <div>
              <h2>External Links</h2>
              <a href="https://hpuniv.ac.in/" target="_blank" rel="noreferrer">HP University Shimla</a>
              <a href="https://hpbose.org/" target="_blank" rel="noreferrer">HP Board</a>
              <a href="https://ncte.gov.in/" target="_blank" rel="noreferrer">NCTE</a>
              <a href="https://ncte.gov.in/" target="_blank" rel="noreferrer">NCTE Northern Region</a>
            </div>
            <div>
              <h2>Resources</h2>
              <a href="https://gianjyoti.com/wp-content/uploads/2026/06/5b87c2f7ea6c0BBASYLLABUSUGCTEMPLATE19.pdf" target="_blank" rel="noreferrer">BBA Syllabus</a>
              <a href="https://gianjyoti.com/wp-content/uploads/2026/06/BCA-syllabus.pdf" target="_blank" rel="noreferrer">BCA Syllabus</a>
              <a href="https://gianjyoti.com/wp-content/uploads/2020/08/After-BOS-B.Ed_29_july_2015.pdf" target="_blank" rel="noreferrer">B.Ed Syllabus</a>
              <a href="https://gianjyoti.com/wp-content/uploads/2020/08/HP-JBT-revised-Syllabus.pdf" target="_blank" rel="noreferrer">J.B.T Syllabus</a>
            </div>
            <div>
              <h2>Contact Info</h2>
              <ul className="footer-reach">
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" fill="none" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="10" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.7" /></svg>
                  <span>Gian Jyoti College, Rajol, Distt. Kangra, Himachal Pradesh, India</span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4zM4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
                  <a href="mailto:gianjyoti@ymail.com">gianjyoti@ymail.com</a>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4zM4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
                  <a href="mailto:info@gianjyoti.com">info@gianjyoti.com</a>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3.5h3l1.2 3.2-1.8 1.1a12 12 0 0 0 5.8 5.8l1.1-1.8 3.2 1.2v3A1.5 1.5 0 0 1 19 17.5 16.5 16.5 0 0 1 6.5 5 1.5 1.5 0 0 1 8 3.5z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
                  <a href="tel:+919218431945">92184-31945</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bar">
          <div className="wrap">
            <span>© {new Date().getFullYear()} | All Rights are reserved.</span>
            <span>Designed &amp; Developed By Pixxelu</span>
            <span>
              <Link to="/privacy-policy">Privacy Policy</Link>
              {' · '}
              <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            </span>
          </div>
        </div>
        <div className="footer-name" aria-hidden="true">
          <div className="footer-name-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="footer-name-set">
                {Array.from({ length: 4 }, (_, index) => (
                  <span key={index}>Gian Jyoti Institute of Bachelor Education</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </footer>}
      {!desk && <FeeRibbon />}
    </>
  )
}
