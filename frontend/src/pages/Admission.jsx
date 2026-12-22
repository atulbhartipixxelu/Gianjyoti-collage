import { useApi, useTitle } from '../api'
import { EnquiryForm, InnerCta, InnerHero, ProgrammeCard, Status } from '../components/ui'

export default function Admission() {
  useTitle('Admission')
  const { data, loading, error } = useApi('/api/pages/admission')

  return (
    <div className="ab-page in-page">
      <InnerHero
        image="/banner/class.jpg"
        eyebrow="Admission"
        title="Bring your marks. We’ll bring the lamp."
        lede="B.Ed. and J.B.T. follow state entrance tests. BBA and BCA have a written test and an interview."
        action={<InnerCta href="#enquiry">Admission enquiry</InnerCta>}
      >
        <ProgrammeCard />
      </InnerHero>
      <Status loading={loading} error={error}>
        {data && (
          <>
            <section className="ab-story" id="instruction">
              <div className="wrap ab-story-copy">
                <h2>How admission works</h2>
                <p className="ab-lead">B.Ed., J.B.T., BCA and BBA.</p>
                <p>{data.intro}</p>
              </div>
            </section>
            <section className="ab-edge" id="criteria" aria-labelledby="criteria-title">
              <div className="wrap ab-edge-layout">
                <header>
                  <p>Admission</p>
                  <h2 id="criteria-title">Eligibility criteria</h2>
                  <p>Each programme has its own entrance path.</p>
                </header>
                <ol>
                  {data.tracks.map((track, index) => (
                    <li key={track.title} className="is-point">
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <div>
                        <h3>{track.title}</h3>
                        <ul>
                          {track.points.map((point) => <li key={point}>{point}</li>)}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
            <section className="ab-bodies" aria-labelledby="documents-title">
              <div className="wrap">
                <h2 id="documents-title">Documents to bring</h2>
                <ul className="in-docs">
                  {data.documents.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </section>
            <section className="in-form-band" id="enquiry">
              <div className="wrap in-form-grid">
                <div className="ab-story-copy">
                  <h2>Ask the desk</h2>
                  <p className="ab-lead">Admission enquiry</p>
                  <p>Send the programme you want to join. The office at Rajol will reply.</p>
                </div>
                <aside className="ab-apply">
                  <p>Ask the desk</p>
                  <h2>Admission enquiry</h2>
                  <EnquiryForm
                    type="admission"
                    courses={['B.Ed.', 'J.B.T.', 'BCA', 'BBA', 'Not sure yet']}
                    submitLabel="Send enquiry"
                  />
                </aside>
              </div>
            </section>
          </>
        )}
      </Status>
    </div>
  )
}
