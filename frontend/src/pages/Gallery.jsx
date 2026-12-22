import { useMemo, useState } from 'react'
import { useApi, useTitle } from '../api'
import { InnerCta, InnerHero, ProgrammeCard, Status } from '../components/ui'

export default function Gallery() {
  useTitle('Photos')
  const { data, loading, error } = useApi('/api/gallery')
  const [filter, setFilter] = useState('All')
  const categories = useMemo(() => {
    const names = new Set((data || []).map((item) => item.category))
    return ['All', ...names]
  }, [data])
  const visible = (data || []).filter((item) => filter === 'All' || item.category === filter)

  return (
    <div className="ab-page in-page">
      <InnerHero
        image="/banner/campus.jpg"
        position="center"
        eyebrow="Photos"
        title="The world of Gian Jyoti, through the lens."
        lede="Campus steps, poster-making, and the days the college chose to remember."
        action={<InnerCta href="#photos">See the photos</InnerCta>}
      >
        <ProgrammeCard />
      </InnerHero>
      <section className="ab-story" id="photos">
        <div className="wrap">
          <Status loading={loading} error={error}>
            <div className="ab-tabs" role="tablist" aria-label="Photo sets">
              {categories.map((name) => (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={name === filter}
                  className={name === filter ? 'is-active' : ''}
                  onClick={() => setFilter(name)}
                >
                  {name}
                </button>
              ))}
            </div>
            {visible.length === 0 ? <p className="in-note">No photos in this set.</p> : (
              <div className="in-gallery">
                {visible.map((item) => (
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
