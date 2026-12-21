import { useRef } from 'react';
import { motion } from 'framer-motion';
import { asset, PROJECTS } from '../data.js';
import { useTilt } from '../hooks/useTilt.js';
import { SectionHead } from './Reveal.jsx';
import { External, GitHub } from './Icons.jsx';

const EASE = [0.16, 1, 0.3, 1];

function Media({ project }) {
  if (project.image) {
    return (
      <div className="project-media">
        <img src={asset(project.image)} alt={`${project.title} — screenshot`} loading="lazy" />
        <span className="project-glow" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="media-ph">
      <span className="gridlines" aria-hidden="true" />
      <span className="ph-label">PHP → React + Laravel</span>
      <span className="ph-ar" lang="ar" dir="rtl">
        قيد الإنشاء
      </span>
      <span className="ph-bar" aria-hidden="true">
        <i />
      </span>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const tiltRef = useRef(null);
  useTilt(tiltRef);

  return (
    <motion.article
      className={`project${project.wide ? ' project--wide' : ''}`}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: EASE }}
    >
      <div className="tilt" ref={tiltRef}>
        <div className="project-inner">
          <Media project={project} />

          <div className="project-body">
            <div className="project-top">
              <h3 className="project-title">{project.title}</h3>
              {project.arabic ? (
                <span className="project-ar" lang="ar" dir="rtl">
                  {project.arabic}
                </span>
              ) : null}
            </div>

            <p className="project-desc">{project.summary}</p>

            <div className="tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
              {project.status ? <span className="tag tag--status">{project.status}</span> : null}
            </div>

            {project.live || project.repo ? (
              <div className="project-links">
                {project.live ? (
                  <a
                    className="pill pill--live"
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <External />
                    View live
                  </a>
                ) : null}
                {project.repo ? (
                  <a className="pill" href={project.repo} target="_blank" rel="noreferrer">
                    <GitHub />
                    Repo
                  </a>
                ) : null}
              </div>
            ) : (
              <div className="project-links">
                <span className="pill" aria-disabled="true">
                  In progress — no link yet
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <SectionHead
          index="04"
          kicker="Work"
          title={
            <>
              Real builds, <em>two live</em>
            </>
          }
        />

        <div className="projects">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
