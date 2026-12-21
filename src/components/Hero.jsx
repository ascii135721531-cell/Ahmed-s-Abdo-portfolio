import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import Scene from './Scene.jsx';
import Scene2D from './Scene2D.jsx';
import SceneBoundary from './SceneBoundary.jsx';
import { detectWebGL } from '../hooks/useWebGL.js';
import { PROFILE, ROLES } from '../data.js';
import { ArrowRight, Download, LinkedIn } from './Icons.jsx';

const EASE = [0.16, 1, 0.3, 1];

function Chars({ text, delay = 0, gradient = false }) {
  const reduce = useReducedMotion();
  const chars = text.split('');
  const total = Math.max(1, chars.length - 1);

  return chars.map((char, index) => {
    const gradientStyle = gradient
      ? {
          backgroundImage:
            'linear-gradient(94deg, #ffffff 0%, #d6ecff 34%, #2be8ff 64%, #ff3bd4 100%)',
          backgroundSize: `${chars.length * 100}% 100%`,
          backgroundPosition: `${(index / total) * 100}% 0`,
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
        }
      : undefined;

    return (
      <motion.span
        key={`${char}-${index}`}
        className="char"
        style={gradientStyle}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0.5 : 0.7, delay: delay + index * 0.025, ease: EASE }}
      >
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    );
  });
}

export default function Hero() {
  const reduce = useReducedMotion();
  const heroRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [webgl, setWebgl] = useState(() => detectWebGL());
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const canvasOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.15]);

  useEffect(() => {
    if (reduce) return undefined;
    const id = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % ROLES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <motion.div
        className="hero-canvas"
        style={reduce ? undefined : { opacity: canvasOpacity }}
        aria-hidden="true"
      >
        {webgl ? (
          <SceneBoundary onFail={() => setWebgl(false)}>
            <Scene onFail={() => setWebgl(false)} />
          </SceneBoundary>
        ) : (
          <Scene2D animate={!reduce} />
        )}
      </motion.div>

      <div className="wrap hero-inner">
        <span className="eyebrow">
          <span className="dot" />
          Cairo, Egypt · open to junior roles
        </span>

        <h1 className="hero-name">
          <span className="sr-only">
            {PROFILE.fullName} — {PROFILE.role}
          </span>
          <span className="l1" aria-hidden="true">
            <Chars text="Ahmed" delay={0.1} />
          </span>
          <span className="l2" aria-hidden="true">
            <Chars text="Abd-Elazeem" delay={0.34} gradient />
            <span className="caret" />
          </span>
        </h1>

        <div className="role-mask" aria-live="polite">
          <AnimatePresence initial={false}>
            <motion.span
              key={roleIndex}
              className="role"
              initial={reduce ? { opacity: 0 } : { y: '110%', opacity: 0 }}
              animate={reduce ? { opacity: 1 } : { y: '0%', opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: '-110%', opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              {ROLES[roleIndex]}
            </motion.span>
          </AnimatePresence>
        </div>

        <p className="hero-lead">
          I&apos;m 18, in my final year at WE Applied Technology School in Cairo, and I&apos;ve already
          built and shipped real websites: an Arabic RTL site for a contracting group, a restaurant
          site, and a storefront I&apos;m rebuilding in React and Laravel.
        </p>

        <div className="btn-row">
          <a className="btn btn--primary" href="#work">
            <span>See the work</span>
            <ArrowRight />
          </a>
          <a className="btn" href={PROFILE.cv} download>
            <Download />
            <span>Download CV</span>
          </a>
          <a className="btn" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            <LinkedIn />
            <span>LinkedIn</span>
          </a>
        </div>

        <div className="hero-foot">
          <span className="scroll-cue">
            <span className="bar" aria-hidden="true" />
            Scroll
          </span>
          <span className="coords">30.0444° N · 31.2357° E</span>
          <span>Built with React · Three.js</span>
        </div>
      </div>
    </section>
  );
}
