import { useApi, useTitle } from '../api'
import { EnquiryForm, PageHero, Status } from '../components/ui'

export default function Admission() {
  useTitle('Admission')
  const { data, loading, error } = useApi('/api/pages/admission')

  return (
    <>
      <PageHero
        kicker="Admission"
        title="Bring your marks. We’ll bring the lamp."
        lede="B.Ed. and J.B.T. follow state entrance tests. BBA and BCA have a written test and an interview."
      />
      <section className="section">
        <div className="wrap">
          <Status loading={loading} error={error}>
            {data && (
              <div className="detail-grid">
                <div>
                  <p className="lede" id="instruction">{data.intro}</p>
                  <div className="stack" id="criteria">
                    {data.tracks.map((track) => (
                      <article className="rule-card" key={track.title}>
                        <h2>{track.title}</h2>
                        <ul className="paper-list">
                          {track.points.map((point) => <li key={point}>{point}</li>)}
                        </ul>
                      </article>
                    ))}
                    <article className="rule-card">
                      <h2>Documents to bring</h2>
                      <ul className="paper-list">
                        {data.documents.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </article>
                  </div>
                </div>
                <aside className="side-card sticky">
                  <p className="eyebrow">Ask the desk</p>
                  <h2>Admission enquiry</h2>
                  <EnquiryForm
                    type="admission"
                    courses={['B.Ed.', 'J.B.T.', 'BCA', 'BBA', 'Not sure yet']}
                    submitLabel="Send enquiry"
                  />
                </aside>
              </div>
            )}
          </Status>
        </div>
      </section>
    </>
  )
}
