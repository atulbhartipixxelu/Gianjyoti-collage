import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { InnerCta, InnerHero, ProgrammeCard, Status } from '../components/ui'
import { useApi, useTitle } from '../api'

const STAFF_TABS = [
  { key: 'teaching', id: 'teaching', title: 'Teaching Department', line: 'Teaching staff published on the college teaching department page.' },
  { key: 'bba', id: 'bba-staff', title: 'BBA Staff', line: 'Faculty published on the college BBA staff page.' },
  { key: 'office', id: 'non-teaching', title: 'Non Teaching Staff', line: 'Office, library, lab and campus staff published by the college.' },
  { key: 'bca', id: 'bca-staff', title: 'BCA Staff', line: 'Faculty published on the college BCA staff page.' },
  { key: 'bed', id: 'bed-staff', title: 'B. Ed. Staff', line: 'Faculty published on the college B.Ed. staff page.' },
  { key: 'jbt', id: 'jbt-staff', title: 'J.B.T. Staff', line: 'Faculty listed for the J.B.T. programme.' },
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
  const { data, loading, error } = useApi('/api/teachers')
  const teachers = data || []
  const groups = STAFF_TABS
    .map((tab) => ({
      ...tab,
      people: teachers.filter((row) => row.department === tab.key),
    }))
    .filter((tab) => tab.key !== 'jbt' || tab.people.length > 0)
  const [active, setActive] = useState('teaching')

  useEffect(() => {
    const pick = () => {
      const id = window.location.hash.replace('#', '')
      const found = groups.find((group) => group.id === id)
      if (found) setActive(found.key)
    }
    pick()
    window.addEventListener('hashchange', pick)
    return () => window.removeEventListener('hashchange', pick)
  }, [data])

  const current = groups.find((group) => group.key === active) || groups[0]

  return (
    <div className="ab-page in-page">
      <InnerHero
        image="/banner/class.jpg"
        eyebrow="Our community"
        title="The people who teach at Rajol."
        lede="Staff published by the college, listed by department with qualification and experience."
        action={<InnerCta href="#teaching">See the staff</InnerCta>}
      >
        <ProgrammeCard />
      </InnerHero>

      <section className={`staff-board${active === 'teaching' ? ' is-teaching' : ''}`} id={current?.id || 'teaching'} aria-labelledby="staff-title">
        <div className="wrap">
          <Status loading={loading} error={error}>
            {current ? (
              <>
                <header className="staff-board-head">
                  <p>Our community</p>
                  <h2 id="staff-title">{current.title}</h2>
                  <p>{current.line}</p>
                  {active === 'teaching' ? <p className="staff-board-count">{current.people.length} faculty</p> : null}
                </header>
                <div className="ab-tabs" role="tablist" aria-label="Staff departments">
                  {groups.map((group) => (
                    <button
                      key={group.key}
                      type="button"
                      role="tab"
                      id={`${group.id}-tab`}
                      aria-selected={active === group.key}
                      className={active === group.key ? 'is-active' : ''}
                      onClick={() => {
                        setActive(group.key)
                        window.history.replaceState(null, '', `#${group.id}`)
                      }}
                    >
                      {group.title}
                    </button>
                  ))}
                </div>
                <div className="staff-board-grid" role="tabpanel" aria-labelledby={`${current.id}-tab`}>
                  {current.people.length === 0 ? <p>No staff listed in this department yet.</p> : current.people.map((person) => (
                    <article key={person.id}>
                      <StaffPhoto person={person} />
                      <div>
                        <p>{person.designation}</p>
                        <h3>{person.name}</h3>
                        {person.qualification ? <p>{person.qualification}</p> : null}
                        {person.experience ? <p className="staff-exp">Experience {person.experience}</p> : null}
                      </div>
                    </article>
                  ))}
                </div>
              </>
            ) : null}
          </Status>
        </div>
      </section>

      <section className="ab-edge" id="placement" aria-labelledby="placement-title">
        <div className="wrap ab-edge-layout">
          <header>
            <p>Prospects</p>
            <h2 id="placement-title">Placement cell</h2>
            <p>The college describes its graduates as rated by employers in industry and commerce, in the private and public sectors. The Placement and Training Centre has a conference room and separate rooms for interviews and counselling.</p>
          </header>
          <ol>
            {PLACEMENT.map((point, index) => (
              <li key={point} className="is-point">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{point}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cm-caste" id="caste" aria-labelledby="caste-title">
        <div className="wrap cm-caste-card">
          <header>
            <p>Our community</p>
            <h2 id="caste-title">Caste discrimination</h2>
          </header>
          <div>
            <p>The college menu lists a caste-discrimination page. That page did not publish a written policy. Student complaints go to the grievance committee named under Academics.</p>
            <Link className="ab-cta" to="/academics#redress">Grievance committee</Link>
          </div>
        </div>
      </section>

      <section className="cm-csca" id="csca" aria-labelledby="csca-title">
        <div className="wrap">
          <header className="cm-csca-head">
            <p>Our community</p>
            <h2 id="csca-title">C. S. C. A.</h2>
            <p>On 1 September 2017, in the college hall and under Principal Vijayata Chaudhary, the College Students’ Central Association was formed. Sh. Gopal Dass, Assistant Professor of Physical Education, was named its head. Office bearers published for that body included:</p>
          </header>
          <ul className="cm-bearers">
            {BEARERS.map((person, index) => {
              const [who, role] = person.split(' — ')
              return (
                <li key={person}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{who}</strong>
                    {role ? <p>{role}</p> : null}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </div>
  )
}

function StaffPhoto({ person }) {
  const [failed, setFailed] = useState(false)
  if (!person.photo || failed) {
    return <div className="staff-board-fallback" aria-hidden="true">{initials(person.name)}</div>
  }
  return (
    <img
      src={person.photo}
      alt={person.name}
      style={person.photo_focus ? { objectPosition: person.photo_focus } : undefined}
      onError={() => setFailed(true)}
    />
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
