import PageStage from './PageStage'
import PageTitle from './PageTitle'
import { useCyberReveal } from '../hooks/useCyberReveal'
import { Database, ShieldCheck, type LucideIcon } from 'lucide-react'
// Authentic CC0 brand icons, bundled locally from the `simple-icons` npm package
// → ZERO external CDN. Tree-shaken: only these 11 icons ship in the bundle.
import {
  siReact, siVite, siTailwindcss, siThreedotjs, siFramer, siGreensock,
  siDotnet, siMysql, siCloudinary, siVercel, siRender,
  type SimpleIcon,
} from 'simple-icons'

/**
 * TechStack — "Architecture & Journey" section.
 *  Left  : professional narrative (transition into IT / software engineering in JP).
 *  Right : the real senior-level stack, grouped by category.
 *  Data-driven: edit STACK / T below — no JSX surgery needed. Theme-token colours
 *  (text-accent etc.) so it follows the theme palette automatically.
 */

// ── LOGO MAPPING (single source of truth, 100% local) ───────────────────────
// name → simple-icons icon object ({ path, hex, title }). No network, no CDN.
const techLogos: Record<string, SimpleIcon> = {
  'React': siReact,
  'Vite': siVite,
  'Tailwind CSS': siTailwindcss,
  'Three.js': siThreedotjs,
  'Framer Motion': siFramer,
  'GSAP': siGreensock,
  'C# / .NET 8': siDotnet,
  'MySQL · Aiven': siMysql,
  'Cloudinary': siCloudinary,
  'Vercel': siVercel,
  'Render': siRender,
}

// Each item is just a name (→ looked up in techLogos) or a lucide `icon`.
interface StackItem { name: string; icon?: LucideIcon }
interface StackGroup { group: string; items: StackItem[] }

const STACK: StackGroup[] = [
  {
    group: 'Frontend',
    items: [
      { name: 'React' }, { name: 'Vite' }, { name: 'Tailwind CSS' },
      { name: 'Three.js' }, { name: 'Framer Motion' }, { name: 'GSAP' },
    ],
  },
  {
    group: 'Backend & API',
    items: [
      { name: 'C# / .NET 8' },
      { name: 'EF Core', icon: Database },            // no brand logo → lucide icon
      { name: 'JWT Auth', icon: ShieldCheck },
    ],
  },
  {
    group: 'Data & Cloud',
    items: [
      { name: 'MySQL · Aiven' }, { name: 'Cloudinary' },
      { name: 'Vercel' }, { name: 'Render' },
    ],
  },
]

// i18n. Only `en` is fully written; other languages fall back to en per key.
interface StackText {
  badge: string
  title: string
  accent: string
  intro: string
  paras: string[]
  chips: string[]
  stackHead: string
}

const EN: StackText = {
  badge: 'ARCHITECTURE & JOURNEY',
  title: 'AI Engineering my way',
  accent: 'from care to code',
  intro: '',
  paras: ['International Relations graduate turned Software Engineer. By day, I support those in need as a care worker; by night, I’m deep-diving into CS and building Agentic AI systems. I bring human-centric perspective to every line of code I write.',
    'That path shaped how I build: patient, detail-driven, and focused on people. I taught myself to ship full-stack systems end-to-end — from database schema to deployed UI.',
    'My core strength is robust backend engineering with C# / .NET 8 (REST APIs, EF Core, JWT auth, rate limiting), paired with a modern React + Vite + Tailwind frontend and 3D WebGL experiences.',
    'Everything here runs on a decoupled, security-hardened architecture: a Vercel-hosted frontend talking to a .NET API on Render, backed by Aiven MySQL and Cloudinary media.',
  ],
  chips: ['C# / .NET 8', 'React', 'Distributed Systems', 'Security', 'AI'],
  stackHead: 'The Stack',
}

const T: Record<string, Partial<StackText>> = {
  en: EN,
  mm: { badge: 'ဗိသုကာနှင့် ခရီးစဉ်', title: 'ပြုစုစောင့်ရှောက်ခြင်းမှ', accent: 'ကုဒ်ရေးခြင်းဆီသို့', stackHead: 'နည်းပညာများ' },
  jp: { badge: 'アーキテクチャと歩み', title: 'ケアからコードへ', accent: '私の道のり', stackHead: '技術スタック' },
  zh: { badge: '架构与历程', title: '从护理', accent: '到代码', stackHead: '技术栈' },
}

// First alphanumeric character → monogram fallback (e.g. "C# / .NET 8" → "C").
const monogram = (name: string): string => (name.match(/[A-Za-z0-9]/)?.[0] || '?').toUpperCase()

// Inline SVG built from the bundled icon's path data — always renders, can never
// 404 or be rate-limited (it's part of the JS bundle, not a network request).
function BrandIcon({ icon }: { icon: SimpleIcon }) {
  return (
    <svg role="img" aria-label={`${icon.title} logo`} viewBox="0 0 24 24" className="h-7 w-7 text-fg" fill="currentColor">
      <path d={icon.path} />
    </svg>
  )
}

function LogoTile({ item }: { item: StackItem }) {
  const Icon = item.icon
  const brand = techLogos[item.name]        // bundled simple-icons object (or undefined)
  return (
    <div className="group flex flex-col items-center gap-2 text-center">
      <div className="flex h-12 items-center justify-center">
        {Icon ? (
          <Icon size={26} strokeWidth={1.6} className="text-fg" />
        ) : brand ? (
          <BrandIcon icon={brand} />
        ) : (
          <span className="font-mono text-lg font-bold text-accent">{monogram(item.name)}</span>
        )}
      </div>
      <span className="text-[11px] font-medium leading-tight text-gray-300">{item.name}</span>
    </div>
  )
}

interface TechStackProps { lang?: string }

export default function TechStack({ lang = 'en' }: TechStackProps) {
  const t: StackText = { ...EN, ...(T[lang] || {}) }   // fall back to en per missing key
  const ref = useCyberReveal()

  return (
    <PageStage
      header={(
        <div className="mx-auto max-w-6xl px-6">
          <PageTitle className="max-w-[12em]" accent={t.accent}>{t.title}</PageTitle>
        </div>
      )}
    >
    <section id="stack" ref={ref} className="relative overflow-hidden py-20 text-legible">


      <div className="relative z-10 mx-auto grid max-w-6xl items-start gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        {/* ── LEFT: journey narrative ── */}
        <div data-reveal>
          {t.intro && <p className="text-lg leading-relaxed text-fg">{t.intro}</p>}
          {t.paras.map((p, i) => (
            <p key={i} className="mt-4 leading-relaxed text-gray-400">{p}</p>
          ))}

          <div className="mt-7 flex flex-wrap gap-2">
            {t.chips.map((c) => (
              <span key={c} className="tech-tag">
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* ── RIGHT: tech-stack category cards ── */}
        <div data-reveal className="space-y-5">
          <h3 className="section-title">{t.stackHead}</h3>
          {STACK.map((cat) => (
            <div
              key={cat.group}
              className="border-t border-fg/15 pb-3 pt-5"
            >
              <p className="mb-4 font-semibold text-fg">{cat.group}</p>
              <div className="grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-4">
                {cat.items.map((it) => <LogoTile key={it.name} item={it} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </PageStage>
  )
}
