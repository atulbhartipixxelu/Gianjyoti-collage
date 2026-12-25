import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTitle } from '../api'
import { InnerCta, InnerHero, ProgrammeCard } from '../components/ui'

const privacySections = [
  {
    id: 'information',
    title: 'Information we collect',
    body: 'When you submit an enquiry or contact form, we may collect information you choose to provide, including your name, email address, telephone number, programme interest and message.',
  },
  {
    id: 'use',
    title: 'How we use information',
    body: 'Information is used to respond to enquiries, provide admission or course information, handle requests made through the website and maintain basic administrative records.',
  },
  {
    id: 'sharing',
    title: 'Sharing and disclosure',
    body: 'We do not sell personal information. Information may be accessed by authorised college personnel for legitimate academic and administrative purposes, or disclosed where required by law.',
  },
  {
    id: 'security',
    title: 'Information security',
    body: 'We use reasonable organisational and technical measures to protect submitted information. However, no internet transmission or storage system can be guaranteed completely secure.',
  },
  {
    id: 'choices',
    title: 'Your choices',
    body: 'You may request correction or deletion of information you submitted, subject to legal, academic and record-retention requirements, by contacting the college office.',
  },
  {
    id: 'contact',
    title: 'Privacy questions',
    body: 'For privacy requests or questions, contact Gian Jyoti Institute of Bachelor Education at info@gianjyoti.com or call 92184-31945.',
  },
]

const termsSections = [
  {
    id: 'website-use',
    title: 'Use of this website',
    body: 'You may use this website for lawful purposes relating to information about Gian Jyoti Institute of Bachelor Education. You must not attempt to disrupt, misuse or gain unauthorised access to the website or its systems.',
  },
  {
    id: 'academic-information',
    title: 'Academic and admission information',
    body: 'Website content is provided for general information. Programme details, seats, fees, eligibility, dates and affiliations are subject to change by the institution or relevant authorities. Confirm important details with the college office.',
  },
  {
    id: 'enquiries',
    title: 'Enquiries and applications',
    body: 'Submitting an enquiry is not an admission offer or confirmed application. Admission remains subject to eligibility, availability, verification and policies applicable for the relevant session.',
  },
  {
    id: 'third-party',
    title: 'External links',
    body: 'The website may link to university, board or other third-party websites. Those websites operate under their own terms and privacy practices, which are outside our control.',
  },
  {
    id: 'content',
    title: 'Website content',
    body: 'College names, logos and website content may not be reproduced or used commercially without appropriate permission. Material from third parties remains the property of their respective owners.',
  },
  {
    id: 'changes',
    title: 'Changes and contact',
    body: 'These terms may be updated as services or policies change. For questions, contact info@gianjyoti.com or the college office at Rajol.',
  },
]

export default function Legal({ page }) {
  const isPrivacy = page === 'privacy'
  const sections = isPrivacy ? privacySections : termsSections
  useTitle(isPrivacy ? 'Privacy Policy' : 'Terms & Conditions')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [page])

  return (
    <div className="ab-page in-page legal-page">
      <InnerHero
        image="/banner/campus.jpg"
        position="center"
        eyebrow={isPrivacy ? 'Website policy' : 'Website terms'}
        title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        lede={isPrivacy
          ? 'How information submitted to our website is used and protected.'
          : 'The terms that apply when you use our website and enquiry services.'}
        action={<InnerCta href="#legal-document">Read the document</InnerCta>}
      >
        <ProgrammeCard />
      </InnerHero>

      <section className="ab-story legal-content" id="legal-document">
        <div className="wrap legal-layout">
          <aside className="legal-index" aria-label="On this page">
            <p>On this page</p>
            <nav>
              {sections.map((section) => (
                <a href={`#${section.id}`} key={section.id}>{section.title}</a>
              ))}
            </nav>
            <div className="legal-switch">
              <Link className={!isPrivacy ? 'is-active' : ''} to="/terms-and-conditions">Terms</Link>
              <Link className={isPrivacy ? 'is-active' : ''} to="/privacy-policy">Privacy</Link>
            </div>
          </aside>

          <article className="legal-document">
            <div className="legal-intro">
              <span>{isPrivacy ? 'Your data' : 'Website use'} · Updated December 2026</span>
              <p>{isPrivacy
                ? 'We aim to handle personal information responsibly and only for purposes relevant to our academic and administrative work.'
                : 'Please review these terms before using the website or submitting an enquiry.'}</p>
            </div>
            {sections.map((section, index) => (
              <section className="legal-section" id={section.id} key={section.id}>
                <div className="legal-section-number">{String(index + 1).padStart(2, '0')}</div>
                <div>
                  <h2>{section.title}</h2>
                  <p>{section.body}</p>
                </div>
              </section>
            ))}
            <div className="legal-contact">
              <p>Need help or clarification?</p>
              <a href="mailto:info@gianjyoti.com">info@gianjyoti.com</a>
              <span>Gian Jyoti College, Rajol · 92184-31945</span>
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}
