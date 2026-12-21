import { PROFILE } from '../data.js';
import { Reveal, SectionHead } from './Reveal.jsx';

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <SectionHead index="05" kicker="Contact" title={<>Say <em>hello</em></>} />

        <Reveal>
          <h3 className="contact-title">
            Hiring, or need a site built properly? <em>The fastest way</em> is email.
          </h3>
          <a className="mail" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>

          <div className="contact-grid">
            <div className="contact-item">
              <span>Phone</span>
              <a href={`tel:${PROFILE.phoneHref}`}>{PROFILE.phone}</a>
            </div>
            <div className="contact-item">
              <span>GitHub</span>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                {PROFILE.githubLabel}
              </a>
            </div>
            <div className="contact-item">
              <span>LinkedIn</span>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                {PROFILE.linkedinLabel}
              </a>
            </div>
          </div>

          <footer className="footer">
            <span>© {new Date().getFullYear()} Ahmed Abd-Elazeem</span>
            <span>Cairo, Egypt</span>
            <a href="#home">Back to top ↑</a>
          </footer>
        </Reveal>
      </div>
    </section>
  );
}
