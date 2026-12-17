import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import Header from './Header'

export default function Layout() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1)
      const node = document.getElementById(id)
      if (node) {
        setTimeout(() => node.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
        return
      }
    }
    window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  const desk = location.pathname === '/office'

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      {!desk && <Header />}
      <main id="main">
        <Outlet />
      </main>
      {!desk && <footer className="site-footer">
        <div className="footer-top">
          <div className="wrap footer-cols">
            <div>
              <h2>Courses</h2>
              <Link to="/courses/bba">BBA Programme</Link>
              <Link to="/courses/bca">BCA Programme</Link>
              <Link to="/courses/bed">B.Ed Programme</Link>
              <Link to="/courses/jbt">J.B.T. Programme</Link>
            </div>
            <div>
              <h2>Information</h2>
              <Link to="/admission">Admission</Link>
              <Link to="/academics#rules">General Rules</Link>
              <Link to="/admission#criteria">Admission Criteria</Link>
              <Link to="/academics#evaluation">Results</Link>
            </div>
            <p className="footer-blurb">
              This institute came into existence by the efforts of Gian Jyoti College, Rajol and the courtesy of the H.P. Government, H.P. University and NCTE Jaipur. It started functioning from October 2003.
            </p>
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
          </div>
        </div>
        <div className="footer-mid">
          <div className="wrap footer-mid-grid">
            <p>Gian Jyoti College, Rajol, Distt. Kangra,<br />Himachal Pradesh,<br />India</p>
            <div className="footer-brand">
              <img src="/logo-header.png" alt="Gian Jyoti Institute of Bachelor Education" />
              <p>Quality with Excellence</p>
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
            <p className="footer-reach">
              <span>
                <a href="mailto:gianjyoti@ymail.com">gianjyoti@ymail.com</a>, <a href="mailto:info@gianjyoti.com">info@gianjyoti.com</a>
              </span>
              <a href="tel:+919218431945">92184-31945</a>
            </p>
          </div>
        </div>
        <div className="footer-bar">
          <div className="wrap">
            <span>© {new Date().getFullYear()} | All Rights are reserved.</span>
            <span>Designed &amp; Developed By Pixxelu</span>
            <span>Sitemap · Privacy Policy · Term &amp; Conditions</span>
          </div>
        </div>
      </footer>}
    </>
  )
}
