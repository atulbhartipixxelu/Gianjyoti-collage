import { useApi, useTitle } from '../api'
import { PageHero, Status } from '../components/ui'

function sectionId(title) {
  if (title === 'Attendance') return 'rules'
  if (title === 'Evaluation') return 'evaluation'
  return undefined
}

export default function Academics() {
  useTitle('Academics')
  const { data, loading, error } = useApi('/api/pages/academics')

  return (
    <>
      <PageHero
        kicker="Academics"
        title="Seventy-five percent attendance. One hundred percent attention."
        lede="Classes, seminars and conduct are part of the record — not an afterthought."
      />
      <section className="section">
        <div className="wrap">
          <Status loading={loading} error={error}>
            {data && (
              <>
                <p className="lede narrow" id="learning">{data.intro}</p>
                <div className="rule-columns">
                  {data.sections.map((section) => (
                    <article className="rule-card" id={sectionId(section.title)} key={section.title}>
                      <h2>{section.title}</h2>
                      <ul className="paper-list">
                        {section.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    </article>
                  ))}
                </div>
                <div className="rule-columns" id="conduct">
                  <article className="rule-card">
                    <h2>Code of conduct</h2>
                    <ul className="paper-list">
                      <li>The decision of the Principal and management is final.</li>
                      <li>Be seated before the lecture. No one enters or knocks after five minutes.</li>
                      <li>Do not loiter near classrooms once teaching has started. Regular attendance, including guest lectures, is compulsory.</li>
                      <li>Mobile phones are prohibited on the college premises. Food and drinks are not allowed in labs or classrooms.</li>
                      <li>Submit assignments and projects as directed. Observe the college dress code.</li>
                      <li>Misbehaviour, persistent disobedience, habitual late coming, drugs or liquor, cheating, or any unbecoming act can lead to expulsion.</li>
                      <li>A name is struck off after six continuous days of absence. Re-admission is only with the Principal’s permission.</li>
                      <li>No part-time or full-time job during the course. No posters, and no unauthorised assembly on campus.</li>
                      <li>Loss of college property is paid for or repaired by the student. Students do not leave campus during teaching hours without permission.</li>
                      <li>Ragging is banned under the directions of the Supreme Court, H.P. University, and the UGC. Every applicant, and a parent or guardian, gives an undertaking. An anti-ragging committee enquires into any incident.</li>
                    </ul>
                  </article>
                  <article className="rule-card" id="redress">
                    <h2>Redress of student regulations</h2>
                    <p>The Student Grievance Redressal Committee published by the college:</p>
                    <ul className="paper-list">
                      <li>Smt. Priyanka Kapoor, Chairperson</li>
                      <li>Smt. Vijayata Choudhary</li>
                      <li>Smt. Anjna, Assistant Professor</li>
                      <li>Mr. Gurmeet Singh, Assistant Professor</li>
                      <li>Mr. Rishabh Raja, Student Representative</li>
                      <li>Miss Pallavi, Student Representative</li>
                    </ul>
                    <p>If a student is found guilty of ragging, punishment can include expulsion, suspension from classes, a fine with a public apology, withholding a scholarship, debarring from events, suspension from the hostel, or a criminal case.</p>
                  </article>
                </div>
              </>
            )}
          </Status>
        </div>
      </section>
    </>
  )
}
