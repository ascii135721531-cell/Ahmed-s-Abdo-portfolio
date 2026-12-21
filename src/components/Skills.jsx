import { SKILLS } from '../data.js';
import { Reveal, SectionHead } from './Reveal.jsx';

function Row({ items, reverse }) {
  const loop = [...items, ...items];

  return (
    <div className={`marquee${reverse ? ' marquee--rev' : ''}`}>
      <div className="marquee-track">
        {loop.map((item, index) => (
          <span className="chip" key={`${item}-${index}`} aria-hidden={index >= items.length}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="section" id="toolkit">
      <div className="wrap">
        <SectionHead index="03" kicker="Toolkit" title={<>What I actually <em>reach for</em></>} />

        <div className="marquees">
          <Row items={SKILLS.rowOne} />
          <Row items={SKILLS.rowTwo} reverse />
        </div>

        <Reveal>
          <p className="toolkit-note">
            Front end is where I&apos;m strongest: React, plain JavaScript and CSS that has to survive
            a 360px screen. On the back end I work in Node and PHP, and I&apos;m moving a live store
            from PHP to Laravel.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
