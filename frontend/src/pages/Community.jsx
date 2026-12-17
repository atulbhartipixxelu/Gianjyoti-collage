import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Status } from '../components/ui'
import { useApi, useTitle } from '../api'

const DEPARTMENTS = [
  { key: 'bba', id: 'bba-staff', title: 'BBA staff', line: 'A six-semester management degree.' },
  { key: 'bca', id: 'bca-staff', title: 'BCA staff', line: 'Software, networking, multimedia, and the web.' },
  { key: 'bed', id: 'bed-staff', title: 'B. Ed. staff', line: 'Teacher education following Himachal Pradesh University.' },
  { key: 'jbt', id: 'jbt-staff', title: 'J.B.T. staff', line: 'A two-year elementary programme with the H.P. Board of School Education, Dharamshala.' },
  { key: 'teaching', id: 'teaching', title: 'Teaching department', line: 'Teaching runs in 20+ classrooms and 10+ tutorial rooms, with laboratories and a seminar hall. Each section has its own classroom, as per H.P. University norms.' },
  { key: 'office', id: 'non-teaching', title: 'Non-teaching staff', line: 'The office, library, labs, and campus support.' },
]

const PLACEMENT = [
  'Campus interviews for final-year students with industries and business houses.',
  'Personality-development sessions aimed at employability.',
  'Training for aptitude tests, group discussions, and technical and HR interviews.',
  'Career counselling through guidance lectures.',
]

const BEARERS = [
  'Mr. Sunil Kumar, B.Ed. 2nd year — Vice President',
  'Mr. Sandeep Kumar, D.El.Ed. 2nd year — Secretary',
  'A joint secretary from D.El.Ed. 2nd year was listed without a name on the page',
  'Miss Akanksha, B.Ed. 1st year — Class Representative',
  'Miss Deeksha, B.Ed. — Class Representative',
  'Miss Gunjan, D.El.Ed. 2nd year — Class Representative',
  'Miss Alisha, B.Ed. 2nd year',
  'Miss Sonu, D.El.Ed. 1st year',
]

export default function Community() {
  useTitle('Our community')
  const { data, error, loading } = useApi('/api/teachers')
  const teachers = Array.isArray(data) ? data : []
  const [active, setActive] = useState('bba')

  useEffect(() => {
    const id = window.location.hash.replace('#', '')
    const found = DEPARTMENTS.find((department) => department.id === id)
    if (found) setActive(found.key)
  }, [])

  const people = teachers.filter((teacher) => teacher.department === active)

  return (
    <>
      <header className="folk-hero">
        <div className="wrap">
          <p className="eyebrow">Our community</p>
          <h1>The people who teach at Rajol.</h1>
          <p className="lede">Faculty and campus staff are listed by department. A name appears here when the college office adds it.</p>
        </div>
      </header>
      <section className="folk-desk">
        <div className="wrap">
          <nav className="folk-jump" aria-label="Departments">
            {DEPARTMENTS.map((department) => (
              <a
                key={department.key}
                href={`#${department.id}`}
                className={active === department.key ? 'is-on' : undefined}
                onClick={() => setActive(department.key)}
              >
                {department.title}
              </a>
            ))}
            <a href="#placement">Placement cell</a>
            <a href="#caste">Caste discrimination</a>
            <a href="#csca">C. S. C. A.</a>
          </nav>

          <Status loading={loading} error={error}>
            <div className="folk-sheet">
              <div className="folk-rows">
                {DEPARTMENTS.map((department, index) => (
                  <a
                    key={department.key}
                    id={department.id}
                    href={`#${department.id}`}
                    className={active === department.key ? 'is-on' : undefined}
                    onClick={() => setActive(department.key)}
                  >
                    <em>{String(index + 1).padStart(2, '0')}</em>
                    <span>
                      <h2>{department.title}</h2>
                      <p>{department.line}</p>
                    </span>
                  </a>
                ))}
                {people.length > 0 && (
                  <div className="folk-grid">
                    {people.map((teacher) => (
                      <article key={teacher.id}>
                        <div className="folk-photo">
                          {teacher.photo ? <img src={teacher.photo} alt="" /> : <span>{initials(teacher.name)}</span>}
                        </div>
                        <div>
                          <p className="eyebrow">{teacher.designation}</p>
                          <h3>{teacher.name}</h3>
                          {teacher.subject ? <p>{teacher.subject}</p> : null}
                          {teacher.qualification ? <p>{teacher.qualification}</p> : null}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
              <img className="folk-shot" src="/programmes/bed.jpg" alt="" />
            </div>
          </Status>

          <div className="folk-place" id="placement">
            <article>
              <span className="folk-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 7V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1M4 9h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M4 13h16" fill="none" stroke="currentColor" strokeWidth="1.7" /></svg>
              </span>
              <h2>Placement cell</h2>
              <p>The college describes its graduates as rated by employers in industry and commerce, in the private and public sectors. The Placement and Training Centre has a conference room and separate rooms for interviews and counselling.</p>
              <Link className="folk-more" to="/contact">Know More <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></Link>
            </article>
            <ul>
              {PLACEMENT.map((point, index) => (
                <li key={point}>
                  <em>{String(index + 1).padStart(2, '0')}</em>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="folk-split">
            <article id="caste">
              <span className="folk-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 3v18M8 7h8M7 21h10" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /><path d="M8 7 4 14a4 4 0 0 0 8 0L8 7zM16 7l-4 7a4 4 0 0 0 8 0L16 7z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
              </span>
              <h2>Caste discrimination</h2>
              <p>The college menu lists a caste-discrimination page. That page did not publish a written policy. Student complaints go to the grievance committee named under Academics.</p>
              <Link className="folk-more" to="/academics#redress">Grievance committee</Link>
              <svg className="folk-scales" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M8 7h8M7 21h10M8 7 4 14a4 4 0 0 0 8 0L8 7zM16 7l-4 7a4 4 0 0 0 8 0L16 7z" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </article>
            <article id="csca">
              <p className="folk-date"><strong>1 September 2017</strong><span>Formed in the college hall</span></p>
              <h2>C. S. C. A.</h2>
              <p>On 1 September 2017, in the college hall and under Principal Vijayata Chaudhary, the College Students’ Central Association was formed. Sh. Gopal Dass, Assistant Professor of Physical Education, was named its head. Office bearers published for that body included:</p>
              <ul className="folk-bearers">
                {BEARERS.map((person) => <li key={person}>{person}</li>)}
              </ul>
            </article>
          </div>
        </div>
      </section>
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
