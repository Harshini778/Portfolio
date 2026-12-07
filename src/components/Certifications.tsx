
import { motion } from 'framer-motion';
import { certifications, type Certification } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';
import { isLink } from './links';

function Laurel({ side }: { side: 'l' | 'r' }) {
  return (
    <svg viewBox="0 0 30 64" className={`h-12 w-auto text-[#d9b46a] ${side === 'r' ? '-scale-x-100' : ''}`} aria-hidden>
      <path d="M26 62C10 52 4 36 8 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {[10, 18, 26, 34, 42, 50].map((y, i) => (
        <ellipse key={y} cx={i < 2 ? 9 : 8 + i * 1.6} cy={y} rx="5" ry="2.2" fill="currentColor" opacity="0.85" transform={`rotate(-40 ${8 + i * 1.6} ${y})`} />
      ))}
    </svg>
  );
}

function Missing({ what }: { what: string }) {
  return (
    <span data-placeholder={what} className="inline-block rounded border border-dashed border-[#d9b46a]/50 px-2 py-1 text-[11px] text-bone/60">
      {what}: add yours
    </span>
  );
}

function CertCard({ c, index }: { c: Certification; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: 18 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: EASE }}
    >
      <Tilt max={6} className="group h-full rounded-2xl">
        <article className="relative flex h-full min-h-[360px] flex-col items-center overflow-hidden rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,#2a1f10,#0d0b08_60%,#07070a)] px-5 pb-6 pt-8 text-center ring-1 ring-[#d9b46a]/20 transition duration-500 group-hover:ring-[#d9b46a]/60">

          <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d9b46a]/70 to-transparent" />
          <div aria-hidden className="absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[#d9b46a]/10 blur-3xl transition duration-700 group-hover:bg-[#d9b46a]/25" />

          <div className="relative flex items-center gap-1">
            <Laurel side="l" />
            <p className="px-1 text-[9px] font-bold uppercase tracking-[0.24em] text-[#d9b46a]">
              {c.status ?? 'Credential'}
            </p>
            <Laurel side="r" />
          </div>

          <p className="relative mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#d9b46a]">
            {c.issuer}
          </p>

          <h3 className="relative mt-2 font-display text-[2rem] leading-[0.95] tracking-wide text-bone">
            {c.title ?? <Missing what="Certificate title" />}
          </h3>

          <div className="relative mt-4 flex flex-col items-center gap-2 text-[13px] text-bone/70">
            {c.date ? <p>Completed {c.date}</p> : null}
          </div>

          <div className="relative mt-auto pt-5">
            {isLink(c.link) ? (
              <a
                href={c.link}
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                className="inline-flex min-h-10 items-center gap-1 text-xs font-semibold tracking-wide text-bone underline decoration-[#d9b46a]/60 underline-offset-4 hover:decoration-[#d9b46a]"
              >
                View credential ↗
              </a>
            ) : (
              <Missing what="Credential link" />
            )}
          </div>

        </article>
      </Tilt>
    </motion.div>
  );
}

export default function Certifications() {
  return (
    <>
      <SectionHeading
        kicker="Awards season"
        title="Certifications"
        aside={
          <p className="max-w-xs text-sm text-mist">
            Credentials from NASSCOM, Google, Deloitte and IBM SkillsBuild.
          </p>
        }
      />

      <div className="gutter grid gap-4 sm:grid-cols-2 xl:grid-cols-4 [perspective:1400px]">
        {certifications.map((c, i) => (
          <CertCard key={c.id} c={c} index={i} />
        ))}
      </div>
    </>
  );
}
