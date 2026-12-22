import { useApi, useTitle } from '../api'
import { EnquiryForm, InnerCta, InnerHero, Status } from '../components/ui'

const MILES = [
  { value: '10 km', label: 'from Kangra' },
  { value: '4 km', label: 'from Gaggal' },
  { value: 'Highway', label: 'Pathankot–Mandi' },
]

export default function Contact() {
  useTitle('Contact')
  const { data, loading, error } = useApi('/api/site')
  const college = data?.college
  const mapSrc = college
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${college.map.lng - 0.02}%2C${college.map.lat - 0.015}%2C${college.map.lng + 0.02}%2C${college.map.lat + 0.015}&layer=mapnik&marker=${college.map.lat}%2C${college.map.lng}`
    : ''

  return (
    <div className="ab-page in-page">
      <InnerHero
        image="/banner/campus.jpg"
        position="center"
        eyebrow="Contact"
        title="Write us a line. We would like to hear from you."
        lede="The office is at Rajol, about 10 km from Kangra and 4 km from Gaggal, on the Pathankot–Mandi highway."
        action={<InnerCta href="#write">Send a message</InnerCta>}
      >
        <aside className="ab-apply">
          <p>Campus visit or a question</p>
          <h2>Send it to the office.</h2>
          <ul>
            <li><LinkLine href="tel:+919218431945">92184-31945</LinkLine></li>
            <li><LinkLine href="mailto:gianjyoti@ymail.com">gianjyoti@ymail.com</LinkLine></li>
            <li><LinkLine href="mailto:info@gianjyoti.com">info@gianjyoti.com</LinkLine></li>
          </ul>
          <a className="ab-cta ab-cta-block" href="#write">Write to the office</a>
        </aside>
      </InnerHero>

      <section className="ab-bodies" aria-label="Reaching Rajol">
        <div className="wrap">
          <ul>
            {MILES.map((mile) => (
              <li key={mile.label}>
                <div className="in-stat">
                  <strong>{mile.value}</strong>
                  <span>{mile.label}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Status loading={loading} error={error}>
        {college && (
          <section className="ab-story">
            <div className="wrap ab-story-grid">
              <div className="ab-story-copy">
                <h2>Get in Touch</h2>
                <p className="ab-lead">For admissions, programmes or any other queries, feel free to contact us or visit our campus in Rajol.</p>
                <p><strong>Address. </strong>{college.address}</p>
                <p><strong>Phone. </strong><a href={`tel:${college.phone_tel}`}>{college.phone}</a></p>
                <p>
                  <strong>Email. </strong>
                  {college.emails.map((email, index) => (
                    <span key={email}>
                      {index > 0 ? ' · ' : ''}
                      <a href={`mailto:${email}`}>{email}</a>
                    </span>
                  ))}
                </p>
                <a
                  className="in-text-link"
                  href="https://www.google.com/maps/search/?api=1&query=Gian+Jyoti+College+Rajol+Kangra"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in Google Maps
                </a>
              </div>
              <div className="in-map">
                <iframe title="Map of Gian Jyoti College, Rajol" src={mapSrc} loading="lazy" />
              </div>
            </div>
          </section>
        )}
      </Status>

      <section className="in-form-band" id="write">
        <div className="wrap in-form-grid">
          <div className="ab-story-copy">
            <h2>Send it to the office.</h2>
            <p className="ab-lead">Campus visit or a question</p>
            <p>The office is at Rajol, about 10 km from Kangra and 4 km from Gaggal.</p>
          </div>
          <aside className="ab-apply">
            <p>Campus visit or a question</p>
            <h2>Send it to the office.</h2>
            <EnquiryForm
              variant="reach"
              type="visit"
              courses={['Campus visit', 'B.Ed.', 'J.B.T.', 'BCA', 'BBA', 'General']}
              submitLabel="Send to the Office"
            />
          </aside>
        </div>
      </section>
    </div>
  )
}

function LinkLine({ href, children }) {
  return <a href={href}>{children}</a>
}
