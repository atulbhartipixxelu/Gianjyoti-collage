import { InnerCta, InnerHero, ProgrammeCard } from '../components/ui'
import { useTitle } from '../api'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <div className="ab-page in-page">
      <InnerHero
        image="/banner/campus.jpg"
        position="center"
        eyebrow="404"
        title="This page is not on the campus map."
        action={<InnerCta to="/">Back to the gate</InnerCta>}
      >
        <ProgrammeCard />
      </InnerHero>
    </div>
  )
}
