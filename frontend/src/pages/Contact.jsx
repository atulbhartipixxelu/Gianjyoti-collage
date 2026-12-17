import { useApi, useTitle } from '../api'
import { EnquiryForm, PageHero, Status } from '../components/ui'

const MILES = [
  { value: '10 km', label: 'from Kangra', icon: 'pin' },
  { value: '4 km', label: 'from Gaggal', icon: 'peak' },
  { value: 'Highway', label: 'Pathankot–Mandi', icon: 'road' },
]

export default function Contact() {
  useTitle('Contact')
  const { data, loading, error } = useApi('/api/site')
  const college = data?.college
  const mapSrc = college
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${college.map.lng - 0.02}%2C${college.map.lat - 0.015}%2C${college.map.lng + 0.02}%2C${college.map.lat + 0.015}&layer=mapnik&marker=${college.map.lat}%2C${college.map.lng}`
    : ''

  return (
    <>
      <PageHero
        className="is-light"
        kicker="Contact"
        title="Write us a line. We would like to hear from you."
        lede="The office is at Rajol, about 10 km from Kangra and 4 km from Gaggal, on the Pathankot–Mandi highway."
      />

      <section className="reach-desk">
        <div className="wrap">
          <ul className="reach-miles">
            {MILES.map((mile) => (
              <li key={mile.label}>
                <i aria-hidden="true"><MileIcon name={mile.icon} /></i>
                <div>
                  <strong>{mile.value}</strong>
                  <span>{mile.label}</span>
                </div>
              </li>
            ))}
          </ul>
          <Status loading={loading} error={error}>
            {college && (
              <div className="reach-grid">
                <article className="reach-touch">
                  <h2>Get in Touch</h2>
                  <p>For admissions, programmes or any other queries, feel free to contact us or visit our campus in Rajol.</p>
                  <div className="reach-facts">
                    <article>
                      <i aria-hidden="true"><PinIcon /></i>
                      <div>
                        <span>Address</span>
                        <strong>{college.address}</strong>
                      </div>
                    </article>
                    <article>
                      <i aria-hidden="true"><PhoneIcon /></i>
                      <div>
                        <span>Phone</span>
                        <a href={`tel:${college.phone_tel}`}>{college.phone}</a>
                      </div>
                    </article>
                    <article>
                      <i aria-hidden="true"><MailIcon /></i>
                      <div>
                        <span>Email</span>
                        {college.emails.map((email) => (
                          <a key={email} href={`mailto:${email}`}>{email}</a>
                        ))}
                      </div>
                    </article>
                  </div>
                  <div className="reach-map">
                    <iframe title="Map of Gian Jyoti College, Rajol" src={mapSrc} loading="lazy" />
                  </div>
                  <a
                    className="reach-maps"
                    href="https://www.google.com/maps/search/?api=1&query=Gian+Jyoti+College+Rajol+Kangra"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <PinIcon />
                    Open in Google Maps
                  </a>
                </article>
                <aside className="reach-card">
                  <header className="reach-card-head">
                    <img src="/gallery/07.jpg" alt="" />
                    <p>Campus visit or a question</p>
                    <h2>Send it to the office.</h2>
                  </header>
                  <EnquiryForm
                    variant="reach"
                    type="visit"
                    courses={['Campus visit', 'B.Ed.', 'J.B.T.', 'BCA', 'BBA', 'General']}
                    submitLabel="Send to the Office"
                  />
                </aside>
              </div>
            )}
          </Status>
        </div>
      </section>
    </>
  )
}

function MileIcon({ name }) {
  const paths = {
    pin: 'M12 21s6-5.4 6-9.5a6 6 0 1 0-12 0C6 15.6 12 21 12 21zM12 9.2a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2z',
    peak: 'M3 18.5 8.5 9l3.2 4.2L15 8.5 21 18.5z',
    road: 'M7 4.5v15M17 4.5v15M12 7.5v2.2M12 12.4v2.2M12 17.2v2',
  }
  return (
    <svg viewBox="0 0 24 24" width="22" height="22">
      <path d={paths[name]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" fill="none" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="10" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.7" /></svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 3.5h3l1.2 3.2-1.8 1.1a12 12 0 0 0 5.8 5.8l1.1-1.8 3.2 1.2v3A1.5 1.5 0 0 1 19 17.5 16.5 16.5 0 0 1 6.5 5 1.5 1.5 0 0 1 8 3.5z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 6h16v12H4zM4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
  )
}
