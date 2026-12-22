import { useApi, useTitle } from '../api'
import { InnerCta, InnerHero, ProgrammeCard, Status } from '../components/ui'

export default function Press() {
  useTitle('Press Coverage')
  const { data, loading, error } = useApi('/api/gallery')
  const items = (data || []).filter((item) => /press/i.test(item.category || ''))

  return (
    <div className="ab-page in-page">
      <InnerHero
        image="/banner/campus.jpg"
        position="center"
        eyebrow="Press Coverage"
        title="Photographs the college has published."
        lede="Press photographs appear here when the college office adds them."
        action={<InnerCta href="#press">See the coverage</InnerCta>}
      >
        <ProgrammeCard />
      </InnerHero>
      <section className="ab-story" id="press">
        <div className="wrap">
          <Status loading={loading} error={error}>
            {items.length === 0 ? (
              <p className="in-note">The college has not published press coverage on this site.</p>
            ) : (
              <div className="in-gallery">
                {items.map((item) => (
                  <figure key={item.id}>
                    <img src={item.image} alt={item.title} />
                    <figcaption>
                      <span>{item.category}</span>
                      {item.title}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </Status>
        </div>
      </section>
    </div>
  )
}
