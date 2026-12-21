import { motion } from 'framer-motion';
import { PROFILE } from '../data.js';
import { Reveal, SectionHead } from './Reveal.jsx';
import portrait from '../assets/Ahmed_abdo.jpg';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <SectionHead index="02" kicker="About" title={<>Who I am and <em>where I am</em></>} />

        <div className="about-grid">
          <Reveal className="about-copy">
            <div className="portrait">
              <img src={portrait} alt="Ahmed Abd-Elazeem" loading="lazy" />
              <p className="who">
                Ahmed Abd-Elazeem
                <span>Cairo, Egypt · 18</span>
              </p>
            </div>

            <p>
              I&apos;m 18, in my final year at <strong>WE Applied Technology School</strong> in Cairo,
              and I&apos;ve been building websites for real use rather than for practice: an Arabic RTL
              site for a contracting and hospitality group, a restaurant site, and a storefront
              I&apos;m rebuilding from PHP into React and Laravel.
            </p>
            <p>
              I care about how a page feels as much as what it says. Most of what I know came from
              shipping something, watching it break on a phone, and fixing it properly.
            </p>
            <p>
              Right now I&apos;m finishing school, graduating in July 2027, and looking for a junior
              front-end or full-stack role where I can own a build from the first component to the
              last deploy.
            </p>
          </Reveal>

          <div className="about-cards">
            <motion.div
              className="card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <h3>Education</h3>
              <dl>
                <div>
                  <dt>School</dt>
                  <dd>
                    WE Applied Technology School
                    <small>Cairo, Egypt</small>
                  </dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>
                    Third secondary year
                    <small>Graduating July 2027</small>
                  </dd>
                </div>
              </dl>
            </motion.div>

            <motion.div
              className="card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <h3>Right now</h3>
              <dl>
                <div>
                  <dt>Building</dt>
                  <dd>
                    Arabic RTL e-commerce store
                    <small>PHP → React + Laravel</small>
                  </dd>
                </div>
                <div>
                  <dt>Looking for</dt>
                  <dd>
                    Junior front-end or full-stack role
                    <small>Cairo, or remote</small>
                  </dd>
                </div>
              </dl>
            </motion.div>

            <motion.div
              className="card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              <h3>Elsewhere</h3>
              <dl>
                <div>
                  <dt>Code</dt>
                  <dd>
                    <a href={PROFILE.github} target="_blank" rel="noreferrer">
                      {PROFILE.githubLabel}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Work</dt>
                  <dd>
                    <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                      {PROFILE.linkedinLabel}
                    </a>
                  </dd>
                </div>
              </dl>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
