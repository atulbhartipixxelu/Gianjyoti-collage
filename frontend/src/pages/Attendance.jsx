import { Link } from 'react-router-dom'
import { PageHero } from '../components/ui'
import { useTitle } from '../api'

export default function Attendance() {
  useTitle('Online attendance')
  return (
    <>
      <PageHero
        kicker="Punch"
        title="Attendance is kept on the campus."
        lede="The old website’s Online Attendance and Punch links opened a page that did not publish a public login. Attendance itself is a college rule, not a form on this site."
      />
      <section className="section">
        <div className="wrap prose">
          <p>A student may sit the end-semester examination only after attending at least 75% of scheduled lectures in every subject. That is the university rule the college publishes.</p>
          <p>Seminars and college functions are mandatory. More than six continuous days without leave can mean the name is struck off the roll, or a penalty, at the Principal’s discretion.</p>
          <p>For a portal login, ask the office at Rajol: <a href="tel:+919218431945">92184-31945</a> or <a href="mailto:gianjyoti@ymail.com">gianjyoti@ymail.com</a>.</p>
          <Link className="btn btn-red" to="/academics#rules">Read the attendance rules</Link>
        </div>
      </section>
    </>
  )
}
