import { useApi, useTitle } from '../api'
import { InnerCta, InnerHero, ProgrammeCard, Status } from '../components/ui'

export default function Campus() {
  useTitle('Campus')
  const { data, loading, error } = useApi('/api/site')

  return (
    <Status loading={loading} error={error}>
      {data && <CampusView data={data} />}
    </Status>
  )
}

function CampusView({ data }) {
  const photo = data.gallery.find((item) => item.category === 'Campus') || data.gallery[0]

  return (
    <div className="ab-page in-page">
      <InnerHero
        image="/banner/campus.jpg"
        position="center"
        eyebrow="Infrastructure"
        title="Three acres under the Dhauladhar."
        lede={data.college.campus_note}
        action={<InnerCta to="/contact">Ask about a tour</InnerCta>}
      >
        <ProgrammeCard />
      </InnerHero>
      <section className="ab-bodies" aria-label="Campus figures">
        <div className="wrap">
          <ul>
            {data.college.stats.map((stat) => (
              <li key={stat.label}>
                <div className="in-stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {photo && (
        <section className="ab-story">
          <div className="wrap ab-story-grid">
            <div className="ab-story-copy">
              <h2>The Rajol campus</h2>
              <p className="ab-lead">{photo.title}</p>
              <p>{data.college.campus_note}</p>
            </div>
            <figure className="in-photo">
              <img src={photo.image} alt={photo.title} />
            </figure>
          </div>
        </section>
      )}
      <section className="ab-edge" aria-labelledby="grounds-title">
        <div className="wrap ab-edge-layout">
          <header>
            <p>Rajol, Kangra</p>
            <h2 id="grounds-title">On the campus</h2>
            <p>Rooms, labs, and the grounds students use.</p>
          </header>
          <ol>
            {data.facilities.map((item, index) => (
              <li key={item.id}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="ab-story">
        <div className="wrap">
          <InnerCta to="/contact">Ask about a tour</InnerCta>
        </div>
      </section>
    </div>
  )
}
