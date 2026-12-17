import { useApi, useTitle } from '../api'
import { PageHero, Status } from '../components/ui'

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
        <>
          <PageHero
            className="is-light"
            kicker="Affiliations"
            title="Recognised by NCTE. Affiliated for B.Ed."
            lede="NCTE recognised the college on 5 July 2003. B.Ed. runs under Himachal Pradesh University, Shimla. J.B.T. follows the H.P. Board of School Education, Dharamshala."
          />
          <section className="ally-desk">
            <div className="wrap">
              <ul className="ally-stats">
                <li><strong>2003</strong><span>NCTE recognition</span></li>
                <li><strong>B.Ed.</strong><span>H.P. University, Shimla</span></li>
                <li><strong>J.B.T.</strong><span>H.P. Board, Dharamshala</span></li>
              </ul>
              <div className="ally-grid">
                {links.map((link) => (
                  <article key={link.url}>
                    <h2>{link.label}</h2>
                    <p>{NOTES[link.label] || 'A recognising or affiliating body of Gian Jyoti.'}</p>
                    <a href={link.url} target="_blank" rel="noreferrer">
                      Open the site
                      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 7h10v10M17 7 7 17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </Status>
  )
}
