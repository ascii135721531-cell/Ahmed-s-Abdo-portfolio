import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { NAV, PROFILE } from '../data.js';
import { GitHub, LinkedIn } from './Icons.jsx';

const EASE = [0.16, 1, 0.3, 1];

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.15, 0.4, 0.75] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const active = useActiveSection(NAV.map((item) => item.id));

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <aside className="rail">
        <a className="monogram" href="#home" aria-label="Ahmed Abd-Elazeem, back to top">
          AA
        </a>
        <nav className="rail-nav" aria-label="Sections">
          {NAV.map((item) => (
            <a
              key={item.id}
              className="rail-link"
              href={`#${item.id}`}
              data-active={active === item.id}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="rail-foot">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <GitHub />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            <LinkedIn />
          </a>
        </div>
      </aside>

      <header className="topbar">
        <a className="monogram" href="#home" aria-label="Ahmed Abd-Elazeem, back to top">
          AA
        </a>
        <button
          type="button"
          className="menu-btn"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          Menu
          <span className="lines" aria-hidden="true" />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="menu-top">
              <span className="monogram">AA</span>
              <button type="button" className="menu-close" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>

            <nav className="menu-list" aria-label="Sections">
              {NAV.map((item, i) => (
                <motion.a
                  key={item.id}
                  className="menu-link"
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
                  animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.06 + i * 0.05, ease: EASE }}
                >
                  <span>{item.index}</span>
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="menu-foot">
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <a href={`tel:${PROFILE.phoneHref}`}>{PROFILE.phone}</a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                {PROFILE.githubLabel}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
