import { Link } from 'react-router-dom'
import { useApi, useTitle } from '../api'
import { PageHero, Status } from '../components/ui'

const PHOTOS = {
  bed: '/programmes/bed.jpg',
  bca: '/programmes/bca.jpg',
  bba: '/programmes/bba.jpg',
  jbt: '/programmes/jbt.jpg',
}

function seatLabel(seats) {
  return /^\d+$/.test(String(seats).trim()) ? `${seats} seats` : String(seats)
}

export default function Courses() {
  useTitle('Courses')
  const { data, loading, error } = useApi('/api/courses')

  return (
    <>
      <PageHero
        className="is-light"
        kicker="Courses"
        title="B.Ed., J.B.T., BCA and BBA."
        lede="Gian Jyoti is known for B.Ed. and J.B.T. In 2009 the college added two professional degrees: BCA and BBA."
      />
      <section className="study-desk">
        <div className="wrap">
          <Status loading={loading} error={error}>
            <div className="study-list">
              {data?.map((course) => (
                <Link key={course.slug} to={`/courses/${course.slug}`} className="study-card">
                  <span className="study-photo">
                    <img src={PHOTOS[course.slug] || '/gallery/07.jpg'} alt="" />
                    <em>{course.code}</em>
                  </span>
                  <span className="study-body">
                    <h2>{course.name}</h2>
                    <p>{course.summary}</p>
                    <ul>
                      {(course.highlights || []).map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <strong>
                      {seatLabel(course.seats)}
                      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </strong>
                  </span>
                </Link>
              ))}
            </div>
          </Status>
        </div>
      </section>
    </>
  )
}
