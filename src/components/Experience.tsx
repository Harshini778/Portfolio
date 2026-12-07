import { motion } from 'framer-motion';
import { experience } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';

export default function Experience() {
  const rows = [
    { k: 'Position', v: experience.position },
    { k: 'Duration', v: experience.duration },
    { k: 'Department', v: experience.department },
    { k: 'Work mode', v: experience.workMode },
  ];

  return (
    <>
      <SectionHeading kicker="Behind the Scenes" title="Experience" />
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
                <span className="h-px w-8 bg-crimson-2" /> Internship
              </p>
              <h3 className="relative max-w-3xl font-display text-[clamp(2.2rem,5.5vw,4.4rem)] leading-[0.95] tracking-wide text-bone">{experience.company}</h3>
              <dl className="relative mt-10 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
                {rows.map((r) => (
                  <div key={r.k} className="bg-ink-2/90 p-5">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">{r.k}</dt>
                    <dd className="mt-2 text-base font-semibold text-bone">{r.v}</dd>
                  </div>
                ))}
              </dl>
              <div className="relative mt-8">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">Responsibilities</h4>
                <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {experience.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-[15px] text-bone/90">
                      <span aria-hidden className="mt-2.5 h-px w-5 shrink-0 bg-crimson-2" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Tilt>
        </motion.div>
      </div>
    </>
  );
}
