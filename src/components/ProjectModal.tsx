import { useEffect, useRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { projects, type Field, type Project } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE, Magnetic } from './fx';
import { ProjectArt } from './Poster';
import { isLink } from './links';

const block = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE } },
};

/** Clearly marked placeholder for a detail that has not been provided yet. */
function Missing({ what }: { what: string }) {
  return (
    <span data-placeholder={what} className="inline-block rounded-md border border-dashed border-white/30 px-3 py-1.5 text-sm text-mist">
      {what}: add yours in <code className="text-bone/80">src/data/portfolio.ts</code>
    </span>
  );
}

function Detail({ title, value, missing, accent }: { title: string; value: Field; missing: string; accent: string }) {
  return (
    <motion.section variants={block}>
      <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">{title}</h3>
      {value ? (
        <p className="text-[15px] leading-relaxed text-bone/85" style={{ borderLeft: `2px solid ${accent}55`, paddingLeft: '1rem' }}>
          {value}
        </p>
      ) : (
        <Missing what={missing} />
      )}
    </motion.section>
  );
}

function LinkButton({ href, label, primary, missing }: { href: Field; label: string; primary?: boolean; missing: string }): ReactNode {
  if (!isLink(href)) {
    return (
      <span data-placeholder={missing} className="flex min-h-12 items-center rounded-md border border-dashed border-white/30 px-5 text-sm text-mist">
        {missing}
      </span>
    );
  }
  return (
    <Magnetic>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        data-cursor="link"
        className={`flex min-h-12 items-center gap-2 rounded-md px-6 text-[15px] font-bold transition ${primary ? 'bg-bone text-ink hover:bg-white' : 'border border-white/25 text-bone hover:border-bone'}`}
      >
        {label} ↗
      </a>
    </Magnetic>
  );
}

export default function ProjectModal({ project, onClose, onSwitch }: { project: Project; onClose: () => void; onSwitch: (p: Project) => void }) {
  useScrollLock(true);
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const more = projects.filter((p) => p.id !== project.id);
  const accent = project.palette.accent;

  return (
    <motion.div className="fixed inset-0 z-[140]" role="dialog" aria-modal="true" aria-labelledby={`title-${project.id}-modal`}>
      <motion.div className="absolute inset-0 bg-black/80 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <div ref={scroller} data-lenis-prevent className="absolute inset-0 overflow-y-auto overscroll-contain" onClick={onClose}>
        <motion.div
          className="relative mx-auto min-h-full max-w-5xl bg-ink-2 shadow-2xl sm:my-10 sm:min-h-0 sm:rounded-2xl"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: 30, transition: { duration: 0.3 } }}
        >
          {/* billboard */}
          <div className="relative h-[44vh] min-h-[300px] overflow-hidden sm:rounded-t-2xl">
            <motion.div layoutId={`art-${project.id}`} className="absolute inset-0" transition={{ duration: 0.7, ease: EASE }}>
              <ProjectArt project={project} />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/30 to-transparent" />
            <button
              ref={closeBtn}
              type="button"
              onClick={onClose}
              data-cursor="close"
              aria-label="Close project"
              className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-lg text-bone backdrop-blur transition hover:bg-black"
            >
              ✕
            </button>
            <div className="absolute inset-x-0 bottom-0 px-5 pb-6 sm:px-10">
              <motion.p className="mb-2 flex items-center gap-2 text-[11px] font-bold tracking-[0.34em] text-bone/80" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                <span className="font-display text-xl tracking-normal text-crimson-2">S</span> ORIGINAL
              </motion.p>
              <motion.h2
                id={`title-${project.id}-modal`}
                layoutId={`title-${project.id}`}
                className="font-display text-[clamp(2.8rem,8vw,6rem)] leading-[0.86] tracking-wide text-bone"
                transition={{ duration: 0.7, ease: EASE }}
              >
                {project.title}
              </motion.h2>
            </div>
          </div>

          <motion.div className="px-5 pb-12 sm:px-10" initial="hidden" animate="show" transition={{ staggerChildren: 0.08, delayChildren: 0.25 }}>
            {/* status + links */}
            <motion.div variants={block} className="flex flex-wrap items-center gap-3">
              {project.status ? (
                <span className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink" style={{ background: accent }}>
                  {project.status}
                </span>
              ) : (
                <Missing what="Current status" />
              )}
              {project.statusNote && <span className="max-w-xl text-sm text-mist">{project.statusNote}</span>}
            </motion.div>

           <motion.div variants={block} className="mt-6 flex flex-wrap gap-3">
              <LinkButton href={project.github} label="GitHub" primary missing="GitHub link: add yours" />
              {project.demo && (
          <LinkButton href={project.demo} label="Live demo" missing="Live demo not available yet" />
           )}
  </motion.div>

            <div className="mt-12 space-y-10">
              <Detail title="Overview" value={project.description} missing="Project description" accent={accent} />
              <div className="grid gap-10 md:grid-cols-2">
                <Detail title="Problem Statement" value={project.problem} missing="Problem statement" accent={accent} />
                <Detail title="Intended Users" value={project.users} missing="Intended users" accent={accent} />
              </div>
              <Detail title="Proposed Solution" value={project.solution} missing="Proposed solution" accent={accent} />
            </div>

            <div className="mt-12 grid gap-10 md:grid-cols-2">
              <motion.section variants={block}>
                <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Key Features</h3>
                {project.features.length > 0 ? (
                  <ul className="space-y-2.5">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-bone/85">
                        <span className="text-crimson-2">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Missing what="Key features" />
                )}
              </motion.section>
              <motion.section variants={block}>
                <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Technologies Used</h3>
                {project.stack.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((t) => (
                      <span key={t} className="glass rounded-full px-3 py-1.5 text-sm font-medium text-bone">
                        {t}
                      </span>
                    ))}
                  </div>
                ) : (
                  <Missing what="Technologies used" />
                )}
              </motion.section>
            </div>

            {/* more like this */}
            <motion.section variants={block} className="mt-14 border-t border-white/10 pt-8">
              <h3 className="mb-4 font-sans text-lg font-semibold text-bone">More Originals</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {more.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    data-cursor="view"
                    onClick={() => onSwitch(p)}
                    className="group relative aspect-video overflow-hidden rounded-xl text-left ring-1 ring-white/10 transition hover:ring-white/30"
                  >
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                      <ProjectArt project={p} />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-mist">{p.status ?? 'Details to add'}</p>
                      <p className="font-display text-3xl leading-none tracking-wide text-bone">{p.title}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.section>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
