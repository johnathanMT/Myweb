import PageStage from './PageStage'
import PageTitle from './PageTitle'
import { Link } from 'react-router-dom'
import { Bot, GitBranch, Database, ArrowUpRight, Newspaper, Calendar, FileSpreadsheet, type LucideIcon } from 'lucide-react'
import JourneyCrosslink from './JourneyCrosslink'

/**
 * PythonAutomation — the scripts, one card each.
 * Real scripts from the caregiving → coding transition (ported from legacy HTML).
 */
interface Tool { icon: LucideIcon; name: string; file: string; cmd: string; desc: string; tags: string[]; github?: string }

const TOOLS: Tool[] = [
  {
    icon: FileSpreadsheet, name: 'Excel Report Auto-Filler', file: 'kaigo_report.py',
    cmd: 'python kaigo_report.py --month 06 --csv raw_shifts.csv',
    desc: 'Automatically fills monthly care reports at Hirashima Hospital using data exported from raw CSV files — born from real kaigo paperwork.',
    tags: ['pandas', 'openpyxl'],
  },
  {
    icon: Calendar, name: 'Shift Schedule Formatter', file: 'shift_maker.py',
    cmd: 'python shift_maker.py --inbox shifts@hospital.jp --cal gcal',
    desc: 'Parses messy shift-notification emails and converts them into a clean Google Calendar format for part-time and full-time rosters.',
    tags: ['automation', 'email'],
  },
  {
    icon: Newspaper, name: 'Daily News Scraper', file: 'news_bot.py',
    cmd: 'python news_bot.py --sources itmedia,nikkei --notify line',
    desc: 'Scrapes Japan IT news each morning and sends a concise summary to Line/Telegram — keeping study and work trends in one feed.',
    tags: ['selenium', 'beautifulsoup'],
  },
  {
    icon: Bot, name: 'Auto File Sorter', file: 'sort_files.py',
    cmd: 'python sort_files.py --watch ~/Downloads',
    desc: 'Watches a folder and auto-categorises downloads by type, date, and custom rules — coursework PDFs vs. hospital exports.',
    tags: ['os', 'watchdog'],
  },
  {
    icon: Database, name: 'Data Scraper', file: 'scrape.py',
    cmd: 'python scrape.py --site target --out data.csv',
    desc: 'Collects and cleans structured data from web pages into tidy CSVs for NCC assignments and side projects.',
    tags: ['requests', 'pandas'],
  },
  {
    icon: GitBranch, name: 'Git Batch Tools', file: 'repo_ops.py',
    cmd: 'python repo_ops.py --sync --all',
    desc: 'Batch-syncs and tags multiple portfolio repositories in one command — this site, coffee shop, and coursework repos.',
    tags: ['gitpython'],
  },
]

const STACK = ['Python 3.12', 'Pandas', 'OpenPyXL', 'Selenium', 'BeautifulSoup', 'Schedule', 'psutil']

function ToolCard({ tool }: { tool: Tool }) {
  const Icon = tool.icon
  return (
    <article className="glass-card flex min-w-0 flex-col p-6">
      <Icon size={22} strokeWidth={1.6} className="text-accent" aria-hidden />
      <h3 className="mt-4 text-lg font-semibold text-fg">{tool.name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{tool.desc}</p>
      <pre className="mt-5 overflow-x-auto rounded border border-fg/10 bg-surface px-3 py-2.5 text-xs leading-relaxed text-fg"><code>{tool.cmd}</code></pre>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
        <ul className="flex flex-wrap gap-1.5" aria-label="Libraries">
          {tool.tags.map((t) => <li key={t} className="tech-tag">{t}</li>)}
        </ul>
        <a href="https://github.com/johnathanMT" target="_blank" rel="noopener noreferrer" className="text-link text-sm">
          Source <ArrowUpRight size={14} aria-hidden />
        </a>
      </div>
    </article>
  )
}

export default function PythonAutomation() {
  return (
    <PageStage
      header={(
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <PageTitle className="mt-2">Python Automation</PageTitle>
          <p className="enter-sub mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Scripts I built while working as a caregiver in Japan — automating the boring parts of
            hospital reports, shift emails, and study research. The practical “how” after the{' '}
            <Link to="/bibliography" className="text-accent underline-offset-2 hover:underline">journey</Link>
            {' '}and alongside my{' '}
            <Link to="/studying" className="text-accent underline-offset-2 hover:underline">studying</Link>.
          </p>
        </div>
      )}
    >
    <section
      id="python-automation"
      className="relative overflow-hidden py-16 sm:py-24"
    >
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-8 flex flex-wrap gap-2">
          {STACK.map((lib) => (
            <span key={lib} className="tech-tag">
              {lib}
            </span>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((t) => <ToolCard key={t.file} tool={t} />)}
        </div>

        <div className="px-0">
          <JourneyCrosslink current="python" />
        </div>
      </div>
    </section>
    </PageStage>
  )
}
