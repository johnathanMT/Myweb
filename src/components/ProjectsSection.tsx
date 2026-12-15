import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '../data/content'

interface SectionText { title: string; sub: string }
const T: Record<string, SectionText> = {
  en: { title: 'Personal Projects & Learning', sub: 'Side projects, study tracks and the journey behind my work.' },
  mm: { title: 'ကိုယ်ပိုင် ပရောဂျက်များနှင့် လေ့လာမှုများ', sub: 'ဘေးထွက် ပရောဂျက်များ၊ လေ့လာမှု လမ်းကြောင်းများနှင့် ကျွန်တော့်အလုပ်များ၏ နောက်ကွယ်မှ ခရီးစဉ်။' },
  jp: { title: '個人プロジェクトと学び', sub: 'サイドプロジェクト、学習の記録、そして私の歩み。' },
  vn: { title: 'Dự án cá nhân & Học tập', sub: 'Dự án phụ, lộ trình học tập và hành trình phía sau công việc của tôi.' },
  ne: { title: 'व्यक्तिगत परियोजना र सिकाइ', sub: 'साइड परियोजनाहरू, अध्ययन यात्रा र मेरो कामपछाडिको यात्रा।' },
  id: { title: 'Proyek Pribadi & Pembelajaran', sub: 'Proyek sampingan, jalur belajar, dan perjalanan di balik karya saya.' },
  zh: { title: '个人项目与学习', sub: '业余项目、学习路线，以及我工作背后的历程。' },
}

/**
 * Resolve the correct link element for a project entry.
 *
 * Routing rules:
 *  • ext: true  → <a target="_blank"> (external site)
 *  • url starts with '/'  → React Router <Link> (internal SPA route)
 *  • anything else → plain <a> (should not occur with current data)
 *
 * Crucially, SITE.asset() paths like '/Myweb/foo.html' also start with '/'
 * but are NOT React routes — they're static files.  All project URLs in
 * content.ts have been migrated to either a React route ('/python', '/github', …)
 * or marked ext:true, so this resolver is now unambiguous.
 */
function ProjectLink({
  project,
  className,
  children,
}: {
  project: ProjectItem
  className: string
  children: React.ReactNode
}) {
  if (project.ext) {
    // sameTab → external link that opens in the SAME tab (no new window).
    const extAttrs = project.sameTab ? {} : { target: '_blank', rel: 'noopener noreferrer' }
    return (
      <a href={project.url} {...extAttrs} className={className}>
        {children}
      </a>
    )
  }
  if (project.url.startsWith('/')) {
    return <Link to={project.url} className={className}>{children}</Link>
  }
  // Fallback: treat as external anchor (legacy safety net)
  return <a href={project.url} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
}

function ProjectTile({ project }: { project: ProjectItem }) {
  const Arrow = project.ext ? ArrowUpRight : ArrowRight
  return (
    <ProjectLink project={project} className="index-row">
      <span className="index-title">{project.title}</span>
      <span className="index-blurb">{project.desc}</span>
      <Arrow size={18} className="index-arrow" aria-hidden />
    </ProjectLink>
  )
}

export default function ProjectsSection({ lang = 'en' }: { lang?: string }) {
  const t = T[lang] || T.en
  return (
    <section id="projects" className="home-section">
      <div className="home-split">
        <div>
          <h2 className="section-title">{t.title}</h2>
          <p className="text-muted">{t.sub}</p>
        </div>
        <div className="index-list">
          {PROJECTS.map((p) => <ProjectTile key={p.id} project={p} />)}
        </div>
      </div>
    </section>
  )
}
