import { useApi, useTitle } from '../api'
import { InnerCta, InnerHero, ProgrammeCard, Status } from '../components/ui'

const NOTES = {
  'H.P. University, Shimla': 'B.Ed. is affiliated here. Admission is on the university entrance test. Of 100 seats, 40 are Arts, 30 Medical and 30 Non-Medical.',
  'H.P. Board of School Education': 'J.B.T. follows the Board at Dharamshala.',
  NCTE: 'The college received recognition on 5 July 2003.',
}

export default function Affiliations() {
  useTitle('Affiliations')
  const { data, loading, error } = useApi('/api/site')
  const links = data?.college.links || []

  return (
    <Status loading={loading} error={error}>
      {data && (
        <div className="ab-page in-page">
          <InnerHero
            image="/banner/affiliation.jpg"
            eyebrow="Affiliations"
            title="Recognised by NCTE. Affiliated for B.Ed."
            lede="NCTE recognised the college on 5 July 2003. B.Ed. runs under Himachal Pradesh University, Shimla. J.B.T. follows the H.P. Board of School Education, Dharamshala."
            action={<InnerCta href="#bodies">See the bodies</InnerCta>}
          >
            <ProgrammeCard />
          </InnerHero>
          <section className="ab-bodies" id="bodies" aria-labelledby="bodies-title">
            <div className="wrap">
              <h2 id="bodies-title">Recognised and affiliated</h2>
              <ul>
                <li>
                  <div className="in-stat">
                    <strong>2003</strong>
                    <span>NCTE recognition</span>
                  </div>
                </li>
                <li>
                  <div className="in-stat">
                    <strong>B.Ed.</strong>
                    <span>H.P. University, Shimla</span>
                  </div>
                </li>
                <li>
                  <div className="in-stat">
                    <strong>J.B.T.</strong>
                    <span>H.P. Board, Dharamshala</span>
                  </div>
                </li>
              </ul>
            </div>
          </section>
          <section className="ab-story">
            <div className="wrap in-ally-grid">
              {links.map((link) => (
                <article key={link.url}>
                  <h2>{link.label}</h2>
                  <p>{NOTES[link.label] || 'A recognising or affiliating body of Gian Jyoti.'}</p>
                  <a href={link.url} target="_blank" rel="noreferrer">Open the site</a>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </Status>
  )
}
