import PageStage from './PageStage'
import PageTitle from './PageTitle'
import { useRef, useState } from 'react'
import { INTERESTS, PERSONAL } from '../data/content'
import { useCyberReveal } from '../hooks/useCyberReveal'
import { getSceneImage } from '../lib/sceneImage'

/**
 * Exploring — "Polymath" interests with CINEMATIC HOVER PREVIEWS.
 *
 *  On hover each card cross-fades (opacity + scale) to a cinematic scene + an
 *  original life-philosophy slogan over a dark scrim for readability.
 *
 *  Scene source (layered fallback, all graceful):
 *    1. Local still  src/assets/images/scenes/<slug>.webp   (zero-config, fastest)
 *    2. Lazy Unsplash fetch by THEME query (royalty-free) — only on first hover
 *    3. Themed Batman/Old-Gold gradient if nothing loads → never a broken image.
 */

// Local stills (optional). Bind by interest slug.
const SCENES = import.meta.glob<string>(
  '../assets/images/scenes/*.{webp,jpg,jpeg,png,avif}',
  { eager: true, import: 'default', query: '?url' },
)
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const localScene = (title: string): string | null => {
  const key = `/${slugify(title)}.`
  const hit = Object.entries(SCENES).find(([p]) => p.toLowerCase().includes(key))
  return hit ? hit[1] : null
}

// Original cinematic slogans (themes: growth · discipline · journey).
const SLOGANS: Record<string, string> = {
  'Cosmology': 'We are stardust, learning to read the sky.',
  'Quantum Theory': 'Observe boldly — reality answers the curious mind.',
  'Linguistics': 'Every language learned is another window on the world.',
  'FE / IT Study': 'Master the fundamentals; the future is built on them.',
  'Occultism': 'The hidden is only knowledge waiting for the brave.',
  'Fortune Prediction': 'The future favours a mind that prepares for it.',
  'General Knowledge': 'Curiosity is the engine of every great journey.',
  'Unconditional Joke': 'Laughter is the shortest distance between two minds.',
}

// Royalty-free Unsplash search query per interest (evokes the cinematic mood).
const QUERIES: Record<string, string> = {
  'Cosmology': 'galaxy nebula cosmos',
  'Quantum Theory': 'abstract light particles',
  'Linguistics': 'old library books',
  'FE / IT Study': 'code developer screen night',
  'Occultism': 'mystic candles dark',
  'Fortune Prediction': 'tarot cards mystical',
  'General Knowledge': 'grand library knowledge',
  'Unconditional Joke': 'theatre stage spotlight',
}

interface Interest { title: string; desc: string; icon: string; color: string; page: string }

function ExploreCard({ item }: { item: Interest }) {
  const { title, desc, icon, page } = item
  const slogan = SLOGANS[title] || PERSONAL.slogan
  const [remote, setRemote] = useState<string | null>(null)
  const tried = useRef(false)

  // Lazy-fetch a scene the first time the card is hovered (not on mount).
  const onEnter = () => {
    if (tried.current) return
    tried.current = true
    if (!localScene(title)) getSceneImage(QUERIES[title] || title).then((u) => { if (u) setRemote(u) })
  }

  const scene = localScene(title) || remote

  return (
    <a
      href={page}
      onMouseEnter={onEnter}
      onFocus={onEnter}
      className="glass-card group relative isolate flex min-h-[190px] flex-col gap-4 overflow-hidden p-5"
      
    >
      <i className={`${icon} text-xl text-accent`} aria-hidden />
      <div className="flex-1">
        <h3 className="mb-1.5 text-base font-semibold leading-snug text-fg">{title}</h3>
        <p className="text-sm leading-relaxed text-muted">{desc}</p>
      </div>


      {/* ── cinematic hover overlay (cross-fade: opacity + scale) ── */}
      <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100">
        {/* scene still (local or fetched) OR themed gradient fallback */}
        <span
          className="absolute inset-0 scale-105 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-100"
          style={scene
            ? { backgroundImage: `url(${scene})` }
            : { background: '#1b4f72' }}
        />
        {/* dark scrim for perfect text readability */}
        <span className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/60 to-black/45" />
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-5 text-center">
          <span className="on-photo text-base font-medium leading-snug [text-shadow:0_2px_12px_rgba(0,0,0,0.95)]">
            “{slogan}”
          </span>
        </span>
      </span>
    </a>
  )
}

export default function Exploring() {
  const sectionRef = useCyberReveal()

  return (
    <PageStage
      header={(
        <div className="mx-auto max-w-6xl px-6">
          <PageTitle className="mb-4">Exploring the Infinite</PageTitle>
          <p className="enter-sub text-lg text-muted">Interests beyond engineering: science, language, history and a little mischief.</p>
        </div>
      )}
    >
    <section id="exploring" ref={sectionRef} className="relative text-legible">


      <div className="section-container relative z-10">
        {/* Heinlein quote */}
        <div data-reveal className="mb-14 max-w-3xl">
          <blockquote className="text-lg leading-relaxed text-muted">{PERSONAL.heinlein}</blockquote>
        </div>

        {/* Interest grid — cinematic hover preview per card */}
        <div data-reveal className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {INTERESTS.map((item) => <ExploreCard key={item.title} item={item} />)}
        </div>
      </div>
    </section>
    </PageStage>
  )
}
