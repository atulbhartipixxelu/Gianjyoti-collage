import { useApi, useTitle } from '../api'
import { InnerCta, InnerHero, ProgrammeCard, Status } from '../components/ui'

export default function Videos() {
  useTitle('Videos')
  const { data, loading, error } = useApi('/api/videos')
  const videos = data || []

  return (
    <div className="ab-page in-page">
      <InnerHero
        image="/banner/campus.jpg"
        position="center"
        eyebrow="Videos"
        title="Films the college has added."
        lede="Videos appear here when the college office adds them."
        action={<InnerCta href="#films">See the films</InnerCta>}
      >
        <ProgrammeCard />
      </InnerHero>
      <section className="ab-story" id="films">
        <div className="wrap">
          <Status loading={loading} error={error}>
            {videos.length === 0 ? (
              <p className="in-note">No films have been added.</p>
            ) : (
              <div className="in-videos">
                {videos.map((item) => (
                  <figure key={item.id}>
                    <VideoFrame src={item.src} title={item.title} />
                    <figcaption>{item.title}</figcaption>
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
