import { InnerCta, InnerHero, ProgrammeCard } from '../components/ui'
import { useTitle } from '../api'

export default function Attendance() {
  useTitle('Online attendance')
  return (
    <div className="ab-page in-page">
      <InnerHero
        image="/banner/class.jpg"
        eyebrow="Punch"
        title="Attendance is kept on the campus."
        lede="The old website’s Online Attendance and Punch links opened a page that did not publish a public login. Attendance itself is a college rule, not a form on this site."
        action={<InnerCta to="/academics#rules">Read the attendance rules</InnerCta>}
      >
        <ProgrammeCard />
      </InnerHero>
      <section className="ab-story">
        <div className="wrap ab-story-copy">
          <h2>The university rule</h2>
          <p className="ab-lead">A student may sit the end-semester examination only after attending at least 75% of scheduled lectures in every subject.</p>
          <p>That is the university rule the college publishes.</p>
          <p>Seminars and college functions are mandatory. More than six continuous days without leave can mean the name is struck off the roll, or a penalty, at the Principal’s discretion.</p>
          <p>For a portal login, ask the office at Rajol: <a href="tel:+919218431945">92184-31945</a> or <a href="mailto:gianjyoti@ymail.com">gianjyoti@ymail.com</a>.</p>
          <InnerCta to="/academics#rules">Read the attendance rules</InnerCta>
        </div>
      </section>
    </div>
  )
}
