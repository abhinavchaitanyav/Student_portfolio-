import ContactForm from '../components/ContactForm'

export default function Contact() {
  return (
    <div className="page">
      <section className="section">
        <h1 className="page-title fade-in-up">Get in touch</h1>
        <p className="page-intro fade-in-up">
          Have a project, internship opportunity, or just want to talk about
          React and DSA? Send a message — this form runs entirely in the
          browser, so nothing leaves your device.
        </p>
        <div className="contact-layout fade-in-up">
          <ContactForm />
          <aside className="contact-side">
            <h3>Find me online</h3>
            <ul className="contact-links">
              <li>
                <a href="https://github.com" target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href="https://venuefast.in" target="_blank" rel="noreferrer">
                  VenueFast ↗
                </a>
              </li>
            </ul>
            <p className="contact-note">
              Based in India · usually replies within a day or two.
            </p>
          </aside>
        </div>
      </section>
    </div>
  )
}
