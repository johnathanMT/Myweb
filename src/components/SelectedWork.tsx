import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SITE } from '../config/site'
import { caseCopy, caseStudyBySlug, type CaseStudy } from '../data/caseStudies'
import { prefetchRoute } from '../routes'

/** Homepage picks, in order; the first is shown large. Copy comes from data/caseStudies.ts. */
const PICKS = ['may-dar-we', 'vedin', 'live-sky-clock']
  .map((slug) => caseStudyBySlug(slug))
  .filter((s): s is CaseStudy => Boolean(s?.thumb))

const T: Record<string, { title: string; all: string }> = {
  en: { title: 'Selected work', all: 'All projects' },
  jp: { title: '主な制作実績', all: 'すべてのプロジェクト' },
  mm: { title: 'ရွေးချယ်ထားသော ပရောဂျက်များ', all: 'ပရောဂျက်အားလုံး' },
  vn: { title: 'Dự án tiêu biểu', all: 'Tất cả dự án' },
  ne: { title: 'चुनिएका परियोजनाहरू', all: 'सबै परियोजना' },
  id: { title: 'Karya pilihan', all: 'Semua proyek' },
  zh: { title: '精选作品', all: '全部项目' },
}

export default function SelectedWork({ lang = 'en' }: { lang?: string }) {
  const t = T[lang] || T.en
  return (
    <section className="home-section" aria-labelledby="work-title">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
        <h2 id="work-title" className="section-title !mb-0">{t.title}</h2>
        <Link to="/projects" onMouseEnter={() => prefetchRoute('/projects')} className="text-link">{t.all} <ArrowRight size={16} aria-hidden /></Link>
      </div>
      <ul className="work-grid">
        {PICKS.map((study) => {
          const copy = caseCopy(study, lang)
          return (
            <li key={study.slug}>
              <Link to={`/projects/${study.slug}`} className="work-item">
                <span className="work-thumb">
                  <img src={SITE.asset(study.thumb!)} alt="" width={study.thumbSize?.[0] ?? 960} height={study.thumbSize?.[1] ?? 600} loading="lazy" decoding="async" />
                </span>
                <span className="work-kind">{copy.kind}</span>
                <h3 className="work-name">{study.name}</h3>
                <p className="work-summary">{copy.summary}</p>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
