import { motion } from 'framer-motion';
import { education } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';

export default function Education() {
  const rows = [
    { k: 'Degree', v: education.degree },
    { k: 'Branch', v: education.branch },
    { k: 'Current year', v: education.year },
  ];

  return (
    <>
      <SectionHeading kicker="The Foundation" title="Education" />
      <div className="gutter">
        <motion.div
          initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <Tilt max={3} className="rounded-2xl">
            <article className="relative overflow-hidden rounded-2xl bg-[radial-gradient(120%_90%_at_85%_0%,#3b0a14,#0e0e13_55%,#07070a)] p-6 ring-1 ring-white/10 sm:p-10">
              <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-crimson/20 blur-3xl" />
              <p className="relative mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
                <span className="h-px w-8 bg-crimson-2" /> Season in progress
              </p>
              <h3 className="relative max-w-3xl font-display text-[clamp(2.2rem,5.5vw,4.4rem)] leading-[0.95] tracking-wide text-bone">{education.college}</h3>
              <dl className="relative mt-10 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-3">
                {rows.map((r) => (
                  <div key={r.k} className="bg-ink-2/90 p-5">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">{r.k}</dt>
                    <dd className="mt-2 text-base font-semibold text-bone">{r.v}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </Tilt>
        </motion.div>
      </div>
    </>
  );
}
