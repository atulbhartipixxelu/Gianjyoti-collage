import { useApi, useTitle } from '../api'
import { PageHero, Status } from '../components/ui'

function leaderId(role) {
  if (role === 'Founder') return 'chairman'
  if (role === 'Principal') return 'principal'
  return 'director'
}

export default function About() {
  useTitle('About')
  const { data, loading, error } = useApi('/api/site')

  return (
    <Status loading={loading} error={error}>
      {data && (
        <>
          <PageHero
            kicker="About the institute"
            title="A college that began with a lamp, and a valley."
            lede={data.college.about[1]}
          />
          <section className="section">
            <div className="wrap prose-grid">
              <div className="prose">
                {data.college.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <p>{data.college.recognition}</p>
              </div>
              <ol className="timeline">
                {data.college.timeline.map((item) => (
                  <li key={item.text}>
                    <strong>{item.year}</strong>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
          <section className="section section-cream">
            <div className="wrap">
              <div className="section-head">
                <p className="eyebrow">Leadership</p>
                <h2>Messages from the institute.</h2>
              </div>
              <div className="leader-list">
                {data.leaders.map((leader) => (
                  <article id={leaderId(leader.role)} key={leader.id}>
                    <header>
                      <p className="eyebrow">{leader.designation}</p>
                      <h3>{leader.name}</h3>
                      <span>{leader.role}</span>
                    </header>
                    <p>{leader.message}</p>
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
