import { Link } from 'react-router-dom'
import { useApi, useTitle } from '../api'
import { PageHero, Status } from '../components/ui'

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
    <>
      <PageHero
        className="is-light"
        kicker="Infrastructure"
        title="Three acres under the Dhauladhar."
        lede={data.college.campus_note}
      />
      <section className="grounds-desk">
        <div className="wrap">
          <ul className="grounds-stats">
            {data.college.stats.map((stat) => (
              <li key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
          {photo && (
            <figure className="grounds-photo">
              <img src={photo.image} alt={photo.title} />
              <figcaption>{photo.title}</figcaption>
            </figure>
          )}
          <div className="grounds-grid">
            {data.facilities.map((item, index) => (
              <article key={item.id}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <Link className="grounds-more" to="/contact">
            Ask about hostel or a tour
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Link>
        </div>
      </section>
    </>
  )
}
