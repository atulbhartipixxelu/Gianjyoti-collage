import { Link, useParams } from 'react-router-dom'
import { useApi, useTitle } from '../api'
import { ArrowIcon, InnerHero, Status } from '../components/ui'

const PHOTOS = {
  bed: '/programmes/bed.jpg',
  bca: '/programmes/bca.jpg',
  bba: '/programmes/bba.jpg',
  jbt: '/programmes/jbt.jpg',
}

export default function CourseDetail() {
  const { slug } = useParams()
  const { data, loading, error } = useApi(`/api/courses/${slug}`)
  useTitle(data?.name || 'Course')

  const notes = data ? [
    data.eligibility ? { title: 'Eligibility', text: data.eligibility } : null,
    data.age_limit ? { title: 'Age limit', text: data.age_limit } : null,
    data.careers ? { title: 'Careers', text: data.careers } : null,
  ].filter(Boolean) : []

  return (
    <Status loading={loading} error={error}>
      {data && (
        <div className="ab-page in-page">
          <InnerHero
            image={PHOTOS[data.slug] || '/banner/class.jpg'}
            position="center"
            eyebrow={`${data.code} · ${data.duration}`}
            title={data.name}
            lede={data.summary}
            action={(
              <Link className="ab-cta" to="/admission">
                Admission enquiry
                <ArrowIcon />
              </Link>
            )}
          >
            <aside className="ab-apply">
              <p>{data.code}</p>
              <h2>{data.duration}</h2>
              <ul>
                <li><span>Seats</span><strong>{data.seats}</strong></li>
                <li><span>Programme</span><strong>{data.code}</strong></li>
                {(data.highlights || []).map((item) => (
                  <li key={item}><span>{item}</span></li>
                ))}
              </ul>
              <Link className="ab-cta ab-cta-block" to="/admission">
                Apply now
                <ArrowIcon />
              </Link>
              {data.syllabus_url && (
                <a className="in-text-link" href={data.syllabus_url} target="_blank" rel="noreferrer">Syllabus PDF</a>
              )}
              <Link className="in-text-link" to="/courses">All programmes</Link>
            </aside>
          </InnerHero>

          <section className="ab-story">
            <div className="wrap ab-story-grid">
              <div className="ab-story-copy">
                <h2>{data.name}</h2>
                <p className="ab-lead">{data.summary}</p>
                <p>{data.overview}</p>
              </div>
              <figure className="in-photo">
                <img src={PHOTOS[data.slug] || '/banner/class.jpg'} alt={data.name} />
              </figure>
            </div>
          </section>

          {notes.length > 0 && (
            <section className="ab-edge" aria-labelledby="course-notes">
              <div className="wrap ab-edge-layout">
                <header>
                  <p>{data.code}</p>
                  <h2 id="course-notes">Before you apply</h2>
                  <p>Eligibility and the path after the programme.</p>
                </header>
                <ol>
                  {notes.map((item, index) => (
                    <li key={item.title}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          )}

          {(data.syllabus || []).length > 0 && (
            <section className="ab-bodies" aria-labelledby="course-study">
              <div className="wrap">
                <h2 id="course-study">What you study</h2>
                <div className="in-papers">
                  {(data.syllabus || []).map((group) => (
                    <article key={group.title}>
                      <h3>{group.title}</h3>
                      <ul>
                        {group.papers.map((paper) => <li key={paper}>{paper}</li>)}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          <section className="in-fees" aria-labelledby="course-fees">
            <div className="wrap">
              <h2 id="course-fees">Published figures, to be confirmed with the office.</h2>
              {data.fees?.note && <p>{data.fees.note}</p>}
              <div className="in-fee-grid">
                {(data.fees?.blocks || []).map((block) => (
                  <article key={block.title}>
                    <h3>{block.title}</h3>
                    <table>
                      <tbody>
                        {(block.rows || []).map((row, index) => (
                          <tr key={index}>
                            {(Array.isArray(row) ? row : [row]).map((cell, cellIndex) => (
                              <td key={cellIndex}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}
    </Status>
  )
}
