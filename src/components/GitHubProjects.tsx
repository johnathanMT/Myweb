import PageStage from './PageStage'
import PageTitle from './PageTitle'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Github, ExternalLink, Bot, Coffee, Globe, CloudMoon, Cpu, Code2, Zap, ArrowUpRight, TreePine } from 'lucide-react'

/**
 * GitHubProjects — a proper React page replacing the broken static
 * myweb_github_project.html.  Each project card exposes:
 *   • Title + description
 *   • Tech-stack tags as plain labels
 *   • Category badge
 *   • Status pill (Live · In Progress · Archived)
 *   • Primary language
 *   • GitHub source button  + optional Live-demo button
 */

const GITHUB_PROFILE = 'https://github.com/johnathanMT'

type Status = 'live' | 'in-progress' | 'archived'

interface Repo {
  id: string
  title: string
  desc: string
  longDesc: string
  icon: typeof Bot
  category: string
  status: Status
  lang: string
  stack: string[]
  github: string | null
  /** Slug of the /projects/:slug case study, when one exists. */
  caseStudy?: string
  demo: string | null
  featured?: boolean
}

const REPOS: Repo[] = [
  {
    id: 'portfolio',
    title: 'MTN.Digitosphere Portfolio',
    desc: 'This very site — a full-stack SPA with WebGL 3D, AI poetry, and an interactive farewell sanctuary.',
    longDesc:
      'React 18 SPA bundled with Vite, styled with Tailwind CSS, animated with Framer Motion and Three.js. Backend: C# / .NET 8 REST API on Render with Aiven MySQL. Deployed to Vercel with strict CSP headers.',
    icon: Globe,
    category: 'Full-Stack Web',
    status: 'live',
    lang: 'TypeScript',
    stack: [
      'React 18',
      'TypeScript',
      'Three.js',
      'C# / .NET 8',
      'Tailwind CSS',
      'Vite',
    ],
    github: 'https://github.com/johnathanMT/Myweb',
    demo: 'https://myothant.dev',
    featured: true,
  },
  {
    id: 'linebot',
    title: 'Gemini AI LINE Bot',
    desc: 'Multilingual AI chatbot on LINE that answers questions, analyses images, and runs on a Python backend.',
    longDesc:
      'Integrates Google Gemini API with the LINE Messaging API. Supports text queries, image analysis via Gemini Vision, and multi-language responses. Hosted on a Python Flask server.',
    icon: Bot,
    category: 'AI / Chatbot',
    status: 'live',
    lang: 'Python',
    stack: [
      'Python',
      'Google Gemini',
      'LINE API',
      'Flask',
    ],
    github: null,
    demo: 'https://lin.ee/s72ayHD',
    caseStudy: 'ai-line-bot',
    featured: true,
  },
  {
    id: 'coffee',
    title: 'Bean Boutique Coffee Shop',
    desc: 'A modern frontend website showcasing premium coffee beans, brewing equipment, and an aesthetic shop UI.',
    longDesc:
      'Hand-crafted HTML/CSS/JS site with responsive grid layout, smooth scroll animations, and a cohesive brand identity. Zero-dependency design to demonstrate vanilla front-end skills.',
    icon: Coffee,
    category: 'Frontend Web',
    status: 'live',
    lang: 'JavaScript',
    stack: [
      'HTML5',
      'CSS3',
      'JavaScript',
    ],
    github: 'https://github.com/johnathanMT/bean-boutique-coffee-shop',
    demo: 'https://johnathanmt.github.io/bean-boutique-coffee-shop/',
  },
  {
    id: 'm5stack',
    title: 'M5Stack CoreS3 IoT Controller',
    desc: 'Hardware automation and sensor dashboarding with the M5Stack CoreS3 using Python and C#.',
    longDesc:
      'Embedded Python scripts run on the M5Stack CoreS3 device, collecting sensor data. A C# companion app on Windows reads and visualises the data in real time over serial / BLE.',
    icon: Cpu,
    category: 'IoT / Embedded',
    status: 'in-progress',
    lang: 'C#',
    stack: [
      'C#',
      'Python',
      'M5Stack',
    ],
    github: GITHUB_PROFILE,
    demo: null,
  },
  {
    id: 'live-sky-clock',
    title: 'Live Sky Clock — Tazaungdaing',
    desc: 'An animated M5Stack clock themed on Myanmar’s Festival of Lights, with a scene that follows the real sky outside.',
    longDesc:
      'MicroPython (UIFlow2) on a 320×240 M5Stack Core. Dawn, day, dusk and night follow real sunrise and sunset, with the true moon phase, live Open-Meteo weather and the Myanmar calendar. Thatbyinnyu, Shwedagon and rising fire balloons are drawn in code on an off-screen canvas for flicker-free animation.',
    icon: CloudMoon,
    category: 'IoT / Embedded',
    status: 'live',
    lang: 'Python',
    stack: [
      'MicroPython',
      'M5Stack',
      'UIFlow2',
      'Open-Meteo API',
    ],
    github: 'https://github.com/johnathanMT/-live-sky-clock-m5stack_-Tazaungdaing_version',
    caseStudy: 'live-sky-clock',
    demo: null,
  },
  {
    id: 'christmas-sky-clock',
    title: 'Christmas Sky Clock',
    desc: 'The December edition of the Live Sky Clock — a pixel-art Christmas town with Japanese-style illuminations under the real sky.',
    longDesc:
      'MicroPython (UIFlow2) on a 320×240 M5Stack Core. Illuminations switch on at the real sunset, snow appears only when it really snows, and a sleigh crosses the sky on Christmas Eve. GitHub Actions lints and compiles the code with mpy-cross, scans for secrets and renders preview screenshots with a Pillow simulator.',
    icon: TreePine,
    category: 'IoT / Embedded',
    status: 'live',
    lang: 'Python',
    stack: [
      'MicroPython',
      'M5Stack',
      'UIFlow2',
      'Open-Meteo API',
      'GitHub Actions',
    ],
    github: 'https://github.com/johnathanMT/x_mas_sky_clock',
    caseStudy: 'christmas-sky-clock',
    demo: null,
  },
  {
    id: 'python-auto',
    title: 'Python Automation Lab',
    desc: 'Everyday scripts — care-report filler, shift formatter, news scraper — built while working as a caregiver.',
    longDesc:
      'A collection of scripts solving real hospital-workflow problems: auto-filling monthly Excel care reports (openpyxl + pandas), converting shift emails to Google Calendar format, and scraping Japan IT news for a LINE daily brief.',
    icon: Code2,
    category: 'Automation',
    status: 'in-progress',
    lang: 'Python',
    stack: [
      'Python 3.12',
      'Pandas',
      'OpenPyXL',
      'Selenium',
      'Schedule',
    ],
    github: GITHUB_PROFILE,
    demo: '/python',
  },
]

const STATUS_LABEL: Record<Status, string> = { live: 'Live', 'in-progress': 'In progress', archived: 'Archived' }

function RepoCard({ repo, i }: { repo: Repo; i: number }) {
  const Icon = repo.icon
  
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className={[
        'group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-300',
        'bg-card',
        repo.featured
          ? 'border-fg/20 hover:border-fg/35'
          : 'border-white/[0.08] hover:border-white/15',
      ].join(' ')}
    >

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Header row */}
        <div className="mb-4 flex items-start gap-3">
          <Icon size={22} strokeWidth={1.6} className="mt-0.5 shrink-0 text-accent" aria-hidden />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold leading-tight text-white">{repo.title}</h3>
              {repo.featured && (
                <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-light">
                  Featured
                </span>
              )}
            </div>

            {/* Category + Status on the same row */}
            <p className="mt-1 text-sm text-muted">{repo.category} · {STATUS_LABEL[repo.status]}</p>
          </div>
        </div>

        {/* Description */}
        <p className="mb-4 text-sm leading-relaxed text-muted">{repo.desc}</p>

        {/* Long description — shown on md+ */}
        <p className="mb-5 hidden text-xs leading-relaxed text-muted sm:block">
          {repo.longDesc}
        </p>

        {/* Tech stack tags */}
        <div className="mb-5 flex flex-wrap gap-1.5">
          {repo.stack.map((t) => <span key={t} className="tech-tag">{t}</span>)}
        </div>

        {/* Footer: language indicator + stats + action buttons */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
          <div className="flex items-center gap-3">
            {/* Primary language */}
            <span className="flex items-center gap-1.5 text-xs text-muted">
              {repo.lang}
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            {repo.caseStudy && (
              <Link
                to={`/projects/${repo.caseStudy}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-muted transition-all hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
              >
                <ArrowUpRight size={13} />
                Case study
              </Link>
            )}
            {repo.github && (
              <a
                href={repo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-muted transition-all hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
              >
                <Github size={13} />
                Source
              </a>
            )}
            {repo.demo && (
              repo.demo.startsWith('/') ? (
                <a
                  href={repo.demo}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent-light transition-all hover:bg-accent/20"
                >
                  <Zap size={13} />
                  View
                </a>
              ) : (
                <a
                  href={repo.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent-light transition-all hover:bg-accent/20"
                >
                  <ExternalLink size={13} />
                  Live Demo
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function GitHubProjects() {
  const totalStack = [...new Set(REPOS.flatMap((r) => r.stack))].length

  return (
    <PageStage
      header={(
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <PageTitle className="mt-3">GitHub Projects</PageTitle>
          <p className="enter-sub mt-4 max-w-xl text-lg leading-relaxed text-muted">
            A catalogue of repositories — from AI bots and IoT hardware to full-stack web apps and automation scripts.
          </p>

          {/* GitHub profile CTA */}
          <a
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-white transition-all hover:border-white/35 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
          >
            <Github size={16} />
            @johnathanMT on GitHub
            <ArrowUpRight size={14} className="opacity-60" />
          </a>
        </div>
      )}
    >
    <section
      id="github-projects"
      className="relative overflow-hidden py-16 sm:py-24"
    >

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">


        {/* Project grid: 1-col on xs, 2-col on lg */}
        <div className="grid gap-5 sm:grid-cols-2">
          {REPOS.map((repo, i) => (
            <RepoCard key={repo.id} repo={repo} i={i} />
          ))}
        </div>

        {/* Bottom strip: stack count + open-source note */}
        <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-sm text-muted">
              <span className="font-semibold text-white">{totalStack} technologies</span> across all projects.
            </p>
            <p className="mt-0.5 text-xs text-muted">
              More repositories and experiments on GitHub.
            </p>
          </div>
          <a
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-sm font-medium text-white transition-all hover:bg-white/10"
          >
            <Github size={15} />
            View all on GitHub
            <ArrowUpRight size={13} className="opacity-50" />
          </a>
        </div>
      </div>
    </section>
    </PageStage>
  )
}
