import { useMemo, useState } from 'react'
import { useApi, useTitle } from '../api'
import { PageHero, Status } from '../components/ui'

export default function Gallery() {
  useTitle('Gallery')
  const { data, loading, error } = useApi('/api/gallery')
  const videos = useApi('/api/videos')
  const [filter, setFilter] = useState('All')
  const categories = useMemo(() => {
    const names = new Set((data || []).map((item) => item.category))
    return ['All', ...names]
  }, [data])
  const visible = (data || []).filter((item) => filter === 'All' || item.category === filter)

  return (
    <>
      <PageHero
        className="is-light"
        kicker="Gallery"
        title="The world of Gian Jyoti, through the lens."
        lede="Campus steps, poster-making, and the days the college chose to remember."
      />
      <section className="lens-desk">
        <div className="wrap">
          <Status loading={loading} error={error}>
            <div className="lens-chips">
              {categories.map((name) => (
                <button key={name} type="button" className={name === filter ? 'on' : ''} onClick={() => setFilter(name)}>
                  {name}
                </button>
              ))}
            </div>
            {visible.length === 0 ? <p className="lens-empty">No photos in this set.</p> : (
              <div className="lens-grid">
                {visible.map((item) => (
                  <figure key={item.id} className="lens-card">
                    <img src={item.image} alt={item.title} />
                    <figcaption>
                      <span>{item.category}</span>
                      {item.title}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
            {(videos.data || []).length > 0 && (
              <>
                <h2 className="lens-videos-title">Videos</h2>
                <div className="lens-videos">
                  {(videos.data || []).map((item) => (
                    <figure key={item.id}>
                      <VideoFrame src={item.src} title={item.title} />
                      <figcaption>{item.title}</figcaption>
                    </figure>
                  ))}
                </div>
              </>
            )}
          </Status>
        </div>
      </section>
    </>
  )
}

function VideoFrame({ src, title }) {
  const match = String(src).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]+)/)
  if (match) {
    return <iframe title={title} src={`https://www.youtube.com/embed/${match[1]}`} allowFullScreen />
  }
  if (/\.(mp4|webm|mov)(\?|$)/i.test(src) || src.startsWith('/storage/')) {
    return <video src={src} controls />
  }
  return <a href={src}>{title}</a>
}
