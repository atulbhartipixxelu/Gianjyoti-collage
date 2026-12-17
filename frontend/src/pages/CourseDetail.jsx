import { Link, useParams } from 'react-router-dom'
import { useApi, useTitle } from '../api'
import { Status } from '../components/ui'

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

  return (
    <Status loading={loading} error={error}>
      {data && (
        <>
          <header className="page-hero is-light is-course">
            <div className="wrap">
              <p className="eyebrow">{data.code} · {data.duration}</p>
              <h1>{data.name}</h1>
              <p className="lede">{data.summary}</p>
            </div>
          </header>
          <section className="study-desk">
            <div className="wrap study-layout">
              <div className="study-main">
                <article className="study-copy">
                  <p>{data.overview}</p>
                  {data.careers && <p><strong>Careers. </strong>{data.careers}</p>}
                  {data.eligibility && (
                    <>
                      <h2>Eligibility</h2>
                      <p>{data.eligibility}</p>
                    </>
                  )}
                  {data.age_limit && (
                    <>
                      <h2>Age limit</h2>
                      <p>{data.age_limit}</p>
                    </>
                  )}
                </article>
                {(data.syllabus || []).length > 0 && (
                  <div className="study-papers">
                    <h2>What you study</h2>
                    <div>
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
                )}
                <div className="study-fees">
                  <h2>Published figures, to be confirmed with the office.</h2>
                  {data.fees?.note && <p className="study-note">{data.fees.note}</p>}
                  {(data.fees?.blocks || []).length > 0 && (
                    <div className="study-tables">
                      {(data.fees.blocks || []).map((block) => {
                        const wide = block.rows.some((row) => row.length > 2)
                        return (
                          <div className={wide ? 'study-table is-wide' : 'study-table'} key={block.title}>
                            <h3>{block.title}</h3>
                            <div>
                              <table>
                                <tbody>
                                  {block.rows.map((row, index) => (
                                    <tr key={index} className={index === 0 && row.length > 2 ? 'is-head' : undefined}>
                                      {row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
              <aside className="study-side">
                <span className="study-photo">
                  <img src={PHOTOS[data.slug] || '/gallery/07.jpg'} alt="" />
                  <em>{data.code}</em>
                </span>
                <div className="study-side-body">
                  <dl>
                    <div><dt>Duration</dt><dd>{data.duration}</dd></div>
                    <div><dt>Seats</dt><dd>{data.seats}</dd></div>
                    <div><dt>Programme</dt><dd>{data.code}</dd></div>
                  </dl>
                  <ul className="study-chips">
                    {(data.highlights || []).map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <Link className="btn btn-red" to="/admission">Admission enquiry</Link>
                  {data.syllabus_url && (
                    <a className="btn study-pdf" href={data.syllabus_url} target="_blank" rel="noreferrer">Syllabus PDF</a>
                  )}
                  <Link className="study-all" to="/courses">All programmes</Link>
                </div>
              </aside>
            </div>
          </section>
        </>
      )}
    </Status>
  )
}
