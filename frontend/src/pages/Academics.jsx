import { useApi, useTitle } from '../api'
import { InnerCta, InnerHero, ProgrammeCard, Status } from '../components/ui'

function sectionId(title) {
  if (title === 'Attendance') return 'rules'
  if (title === 'Evaluation') return 'evaluation'
  return undefined
}

export default function Academics() {
  useTitle('Academics')
  const { data, loading, error } = useApi('/api/pages/academics')

  return (
    <div className="ab-page in-page">
      <InnerHero
        image="/banner/class.jpg"
        eyebrow="Academics"
        title="Seventy-five percent attendance. One hundred percent attention."
        lede="Classes, seminars and conduct are part of the record — not an afterthought."
        action={<InnerCta href="#learning">Read the rules</InnerCta>}
      >
        <ProgrammeCard />
      </InnerHero>
      <Status loading={loading} error={error}>
        {data && (
          <>
            <section className="ab-story" id="learning">
              <div className="wrap ab-story-copy">
                <h2>Classes, seminars and conduct</h2>
                <p className="ab-lead">The academic record at Rajol.</p>
                <p>{data.intro}</p>
              </div>
            </section>
            {data.sections.map((section) => (
              <section className="ab-edge" id={sectionId(section.title)} key={section.title} aria-labelledby={`${section.title}-title`}>
                <div className="wrap ab-edge-layout">
                  <header>
                    <p>Academics</p>
                    <h2 id={`${section.title}-title`}>{section.title}</h2>
                  </header>
                  <ol>
                    {section.points.map((point, index) => (
                      <li key={point} className="is-point">
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <p>{point}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>
            ))}
            <section className="ab-edge" id="conduct" aria-labelledby="conduct-title">
              <div className="wrap ab-edge-layout">
                <header>
                  <p>Campus</p>
                  <h2 id="conduct-title">Code of conduct</h2>
                </header>
                <ol>
                  {[
                    'The decision of the Principal and management is final.',
                    'Be seated before the lecture. No one enters or knocks after five minutes.',
                    'Do not loiter near classrooms once teaching has started. Regular attendance, including guest lectures, is compulsory.',
                    'Mobile phones are prohibited on the college premises. Food and drinks are not allowed in labs or classrooms.',
                    'Submit assignments and projects as directed. Observe the college dress code.',
                    'Misbehaviour, persistent disobedience, habitual late coming, drugs or liquor, cheating, or any unbecoming act can lead to expulsion.',
                    'A name is struck off after six continuous days of absence. Re-admission is only with the Principal’s permission.',
                    'No part-time or full-time job during the course. No posters, and no unauthorised assembly on campus.',
                    'Loss of college property is paid for or repaired by the student. Students do not leave campus during teaching hours without permission.',
                    'Ragging is banned under the directions of the Supreme Court, H.P. University, and the UGC. Every applicant, and a parent or guardian, gives an undertaking. An anti-ragging committee enquires into any incident.',
                  ].map((point, index) => (
                    <li key={point} className="is-point">
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <p>{point}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
            <section className="ab-story" id="redress">
              <div className="wrap">
                <div className="ab-story-copy">
                  <h2>Redress of student regulations</h2>
                  <p className="ab-lead">The Student Grievance Redressal Committee published by the college:</p>
                </div>
                <ul className="in-docs">
                  <li>Smt. Priyanka Kapoor, Chairperson</li>
                  <li>Smt. Vijayata Choudhary</li>
                  <li>Smt. Anjna, Assistant Professor</li>
                  <li>Mr. Gurmeet Singh, Assistant Professor</li>
                  <li>Mr. Rishabh Raja, Student Representative</li>
                  <li>Miss Pallavi, Student Representative</li>
                </ul>
                <p className="in-note">If a student is found guilty of ragging, punishment can include expulsion, suspension from classes, a fine with a public apology, withholding a scholarship, debarring from events, or a criminal case.</p>
              </div>
            </section>
          </>
        )}
      </Status>
    </div>
  )
}
