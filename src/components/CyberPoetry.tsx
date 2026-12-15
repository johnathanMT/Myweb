import { useEffect, useState } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { SITE } from '../config/site'
import type { Poem, PoetryResponse } from '../types/api'

/**
 * CyberPoetry — a flip-book on plain paper
 * of techno-science poems. Poems are fetched LIVE from the public API
 * (GET /api/poetry → { poems }); if that's empty/unreachable we fall back to the
 * bundled defaults so the homepage section is never blank.
 *
 * The 3D page-turn is done with framer-motion (no extra library): each page
 * swings on its spine (rotateY) as you click the arrows or drag left/right.
 */
const API = `${SITE.apiUrl}/api/poetry`

// Fallback poems (original) — shown if the API has none yet or is offline.
const DEFAULT_POEMS: Poem[] = [
  { id: 'd1', title: '// run: becoming', subtitle: 'log_001 · ai', content: 'At 03:00 the compiler hums,\na small city of logic learning to wake.\nI feed it intention; it answers in light —\neach bug a teacher, each fix a quiet dawn.\nFrom caring hands to careful code,\nthe same warm logic, a different gate.' },
  { id: 'd2', title: '// observe: superposition', subtitle: 'log_002 · quantum', content: 'Before I look, I am every road at once —\nmaybe and maybe, folded into one.\nTo measure is only a brave decision;\ncollapse is just choosing to begin.\nSo I open my eyes, the wavefunction sings,\nand one path lights up, electric green.' },
]

const variants: Variants = {
  enter: (d: number) => ({ rotateY: d > 0 ? 78 : -78, x: d > 0 ? 70 : -70, opacity: 0 }),
  center: { rotateY: 0, x: 0, opacity: 1 },
  exit: (d: number) => ({ rotateY: d > 0 ? -78 : 78, x: d > 0 ? -70 : 70, opacity: 0 }),
}


export default function CyberPoetry() {
  const [poems, setPoems] = useState<Poem[]>(DEFAULT_POEMS)
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(0)

  // Pull live poems; keep the bundled defaults on any failure / empty result.
  useEffect(() => {
    let alive = true
    fetch(API)
      .then((r) => r.json() as Promise<Partial<PoetryResponse>>)
      .then((d) => {
        if (alive && Array.isArray(d?.poems) && d.poems.length) { setPoems(d.poems); setIndex(0) }
      })
      .catch(() => { /* keep defaults */ })
    return () => { alive = false }
  }, [])

  const n = poems.length
  const poem = poems[index]
  const go = (delta: number) => { setDir(delta); setIndex((i) => (i + delta + n) % n) }
  const lines = (poem?.content || '').split('\n')

  return (
    <section id="poetry" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="section-title">Poems on technology</h2>
        <p className="max-w-2xl leading-relaxed text-muted">Techno-science verse. Drag a page or use the arrows to turn it.</p>

        {/* ── the book ── */}
        <div className="relative mt-10" style={{ perspective: 1800 }}>

          <div className="relative mx-auto min-h-[360px] max-w-2xl">
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.article
                key={poem?.id ?? index}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: [0.42, 0, 0.2, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={(_e, info) => { if (info.offset.x < -70) go(1); else if (info.offset.x > 70) go(-1) }}
                style={{ transformStyle: 'preserve-3d', transformOrigin: dir > 0 ? 'left center' : 'right center' }}
                className="relative cursor-grab overflow-hidden rounded border border-fg/15 bg-card p-8 active:cursor-grabbing sm:p-10"
              >

                <div className="relative">
                  <div className="mb-5 flex items-center justify-between border-b border-fg/10 pb-3 text-sm">
                    <span className="font-semibold text-fg">{poem?.title}</span>
                    {poem?.subtitle && <span className="text-muted">{poem.subtitle}</span>}
                  </div>

                  <div className="space-y-1.5 text-base leading-relaxed text-fg sm:text-lg">
                    {lines.map((line, i) => (
                      <p key={i} className="flex gap-3">
                        <span>{line || ' '}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* ── controls ── */}
          <div className="mt-7 flex items-center justify-center gap-5">
            <button onClick={() => go(-1)} aria-label="Previous poem"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-accent hover:text-accent">
              <ChevronLeft size={18} />
            </button>

            {/* page dots */}
            <div className="flex items-center gap-2">
              {poems.map((p, i) => (
                <button key={p.id ?? i} onClick={() => go(i - index)} aria-label={`Go to poem ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-accent' : 'w-2 bg-white/20 hover:bg-white/40'}`} />
              ))}
            </div>

            <button onClick={() => go(1)} aria-label="Next poem"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-accent hover:text-accent">
              <ChevronRight size={18} />
            </button>
          </div>
          <p className="mt-3 text-center text-sm text-muted">{index + 1} / {n} · drag a page or use the arrows</p>
        </div>
      </div>
    </section>
  )
}
