import { Link } from 'react-router-dom'
import { useApi, useTitle } from '../api'
import { InnerCta, InnerHero, ProgrammeCard, Status } from '../components/ui'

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
    <div className="ab-page in-page">
      <InnerHero
        image="/banner/class.jpg"
        eyebrow="Courses"
        title="B.Ed., J.B.T., BCA and BBA."
        lede="Gian Jyoti is known for B.Ed. and J.B.T. In 2009 the college added two professional degrees: BCA and BBA."
        action={<InnerCta to="/admission">Apply now</InnerCta>}
      >
        <ProgrammeCard />
      </InnerHero>
      <section className="ab-story" id="programmes">
        <div className="wrap">
          <div className="in-head">
            <h2>Programmes on one campus</h2>
            <p className="ab-lead">B.Ed., J.B.T., BCA and BBA are taught at Rajol.</p>
          </div>
          <Status loading={loading} error={error}>
            <div className="in-course-list">
              {data?.map((course) => (
                <Link key={course.slug} to={`/courses/${course.slug}`} className="in-course">
                  <span className="in-course-photo">
                    <img src={PHOTOS[course.slug] || '/banner/class.jpg'} alt={course.name} />
                    <em>{course.code}</em>
                  </span>
                  <span className="in-course-body">
                    <h3>{course.name}</h3>
                    <p>{course.summary}</p>
                    <ul>
                      {(course.highlights || []).map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <strong>{seatLabel(course.seats)}</strong>
                  </span>
                </Link>
              ))}
            </div>
          </Status>
        </div>
      </section>
    </div>
  )
}
