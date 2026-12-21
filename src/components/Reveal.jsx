import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

export function SectionHead({ index, kicker, title }) {
  const reduce = useReducedMotion();

  return (
    <header className="sec-head">
      <div className="sec-meta">
        <span className="num">{index}</span>
        <span>{kicker}</span>
        <span className="rule" />
      </div>
      <h2 className="sec-title">
        <motion.span
          className="mask"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span
            className="mask-inner"
            variants={
              reduce
                ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
                : { hidden: { y: '110%' }, show: { y: '0%' } }
            }
            transition={{ duration: reduce ? 0.5 : 0.6, ease: EASE }}
          >
            {title}
          </motion.span>
        </motion.span>
      </h2>
    </header>
  );
}

export function Reveal({ children, delay = 0, y = 26, className, as = 'div' }) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduce ? 0.5 : 0.75, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}
