import PageStage from './PageStage'
import PageTitle from './PageTitle'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  GraduationCap, Building2, PlaneTakeoff, School, AwardIcon, Briefcase, Hotel, Utensils, University, BrainCircuit,
  type LucideIcon,
} from 'lucide-react'
import JourneyCrosslink from './JourneyCrosslink'
import { SITE } from '../config/site'
import { useLang } from '../context/LangContext'
import './Bibliography.css'

/**
 * Bibliography — a vertical chronological timeline of the journey.
 *
 * Layout strategy:
 *   xs/sm: single-column list, all cards flush left, icon dot on the left edge.
 *   md+:   two-column alternating layout (left/right), icon dot centred on spine.
 */
/** `photo` — image across the top of the card; `logo` — small badge (for places with only a logo). Files live in public/Myweb_photo/. */
/** `partners` — two institutions shown side by side with a handshake badge (joint programmes). */
interface Partner { name: string; photo: string; credit?: string }
/** `org` — employer line under the title; `i18n` — translated copy by LangContext code (English otherwise). */
interface EntryText { year: string; title: string; text: string; org?: string }
interface TimelineEntry extends EntryText { icon: LucideIcon; i18n?: Record<string, EntryText>; photo?: string; logo?: string; partners?: [Partner, Partner] }

const img = (name: string): string => SITE.asset(`Myweb_photo/timeline-${name}.webp`)

const TIMELINE: TimelineEntry[] = [
  {
    year: '2019, December', icon: GraduationCap, title: 'Bachelor of Arts in International Relations',
    text: 'Graduated from Dagon University. Studied International Politics, Diplomacy, Law & Economics.',
    logo: img('dagon-university')
  },
  {
    year: '2020, December', icon: Building2, title: 'Worked at MPT & KDDI Joint Operations',
    text: 'Worked with resilience during the COVID-19 pandemic, including remote work, before resigning in February 2022.',
    logo: img('mpt')
  },
  {
    year: '2022, September', icon: PlaneTakeoff, title: 'Arrived in Japan',
    text: 'A new adventure began. Exciting times ahead...',
    photo: img('osaka-castle')
  },
  {
    year: '2022, September', icon: School, title: 'Enrolled at WELL Japanese Language School',
    text: 'Formal studies began — Japanese language, culture, and society.',
    logo: img('well-school')
  },
  {
    year: '2022, November', icon: Hotel, title: 'Part-Time Role at Hotel Monterey Le Frere',
    text: 'Supported hotel operations and learned Japanese work culture firsthand.',
    photo: img('hotel-monterey')
  },
  {
    year: '2023, July', icon: Utensils, title: 'Part-Time Role at Tendon Tenya Restaurant Namba',
    text: 'Worked as a cook and food prep in a busy tourist district.',
    photo: img('tendon-tenya')
  },
  {
    year: '2023, July', icon: AwardIcon, title: 'Passed JLPT N3, JFT-Basic A2 & Care Worker Evaluation Tests',
    text: 'Fully qualified to commence a professional caregiving career in Japan.'
  },
  {
    year: '2024, May', icon: GraduationCap, title: 'Graduated from WELL Japanese Language School',
    text: 'Secured a position as a care worker in a hospital.',
    logo: img('well-school')
  },
  {
    year: '2024, March', icon: Briefcase, title: 'Caregiver at Medical Corporation Shojinkai, Hirashima Hospital',
    text: 'Providing compassionate patient care whilst honing interpersonal and problem-solving skills.',
    photo: img('hirashima-hospital')
  },
  {
    year: '2025, May', icon: University, title: 'Road to BSc (Hons) Computer Science',
    text: 'Pursuing a BSc in Computer Science from the University of Central Lancashire (UK), in partnership with Strategy First International College.',
    partners: [
      // CC BY-SA 4.0 — credit required wherever the photo is shown.
      { name: 'University of Central Lancashire', photo: img('uclan-campus'), credit: 'Photo: Bruce Lamberton, CC BY-SA 4.0' },
      { name: 'Strategy First International College', photo: img('strategy-first-campus') },
    ]
  },
  {
    // Employer is confidential (NDA): never name it here or in any translation.
    year: '2026, November – Present', icon: BrainCircuit, title: 'AI Research & Development Engineer Intern', org: 'Tokyo-based tech company',
    text: 'Engaging in applied AI research, verification, and practical software/system development within an engineering environment in Tokyo.',
    i18n: {
      jp: { year: '2026年11月 – 現在', title: 'AI研究開発エンジニア インターン', org: '東京のテック企業', text: '東京のエンジニアリング環境で、応用AIの研究・検証と、実践的なソフトウェア／システム開発に取り組んでいます。' },
      mm: { year: '၂၀၂၆၊ နိုဝင်ဘာ – လက်ရှိ', title: 'AI Research & Development Engineer Intern', org: 'တိုကျိုရှိ နည်းပညာကုမ္ပဏီတစ်ခု', text: 'တိုကျိုရှိ အင်ဂျင်နီယာ လုပ်ငန်းခွင်တွင် လက်တွေ့အသုံးချ AI သုတေသန၊ စမ်းသပ်အတည်ပြုခြင်းနှင့် ဆော့ဖ်ဝဲ/စနစ် ဖွံ့ဖြိုးတည်ဆောက်ခြင်းတို့တွင် ပါဝင်လုပ်ဆောင်နေပါသည်။' },
      vn: { year: 'Tháng 11, 2026 – Hiện tại', title: 'Thực tập sinh Kỹ sư Nghiên cứu & Phát triển AI', org: 'Công ty công nghệ tại Tokyo', text: 'Tham gia nghiên cứu AI ứng dụng, kiểm chứng và phát triển phần mềm/hệ thống thực tiễn trong môi trường kỹ thuật tại Tokyo.' },
      ne: { year: '२०२६, नोभेम्बर – हालसम्म', title: 'AI अनुसन्धान तथा विकास इन्जिनियर इन्टर्न', org: 'टोकियोस्थित प्रविधि कम्पनी', text: 'टोकियोको इन्जिनियरिङ वातावरणमा व्यावहारिक AI अनुसन्धान, प्रमाणीकरण तथा सफ्टवेयर/प्रणाली विकासमा संलग्न।' },
      id: { year: 'November 2026 – Sekarang', title: 'Magang Insinyur Riset & Pengembangan AI', org: 'Perusahaan teknologi di Tokyo', text: 'Terlibat dalam riset AI terapan, verifikasi, dan pengembangan perangkat lunak/sistem praktis di lingkungan rekayasa di Tokyo.' },
      zh: { year: '2026年11月 – 至今', title: 'AI 研发工程师实习生', org: '东京某科技公司', text: '在东京的工程环境中参与应用型 AI 研究、验证以及实用的软件与系统开发。' },
    },
  },
]


function Entry({ item, i }: { item: TimelineEntry; i: number }) {
  const { lang } = useLang()
  const copy = item.i18n?.[lang] ?? item
  const Icon = item.icon
  const left = i % 2 === 0

  return (
    <div className="relative flex items-start">
      {/* xs/sm: dot on the left edge (card is offset by ml-12); md+: centred on the spine */}
      <span className="tl-dot absolute left-[18px] top-5 z-10 grid h-9 w-9 shrink-0 -translate-x-1/2 place-items-center rounded-full md:left-1/2">
        <Icon size={15} strokeWidth={1.7} aria-hidden />
      </span>

      <motion.article
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
        className={`tl-card ml-12 w-full overflow-hidden md:ml-0 md:w-[44%] ${left ? 'md:mr-auto' : 'md:ml-auto'}`}
      >
        {item.photo && <img src={item.photo} alt="" loading="lazy" decoding="async" className="h-40 w-full object-cover sm:h-44" />}
        {item.partners && (
          <div className="grid grid-cols-2 gap-px">
            {item.partners.map((pt) => (
              <figure key={pt.name}>
                <img src={pt.photo} alt="" loading="lazy" decoding="async" className="h-28 w-full object-cover sm:h-32" />
                <figcaption className="px-5 pt-2 text-xs leading-tight text-muted">{pt.name}</figcaption>
              </figure>
            ))}
          </div>
        )}
        <div className="p-5 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <p className="text-sm text-muted">{copy.year}</p>
            {item.logo && <img src={item.logo} alt="" loading="lazy" decoding="async" className="tl-logo h-7 w-auto max-w-[110px] object-contain" />}
          </div>
          <h3 className="mt-1.5 text-lg font-semibold leading-snug text-fg">{copy.title}</h3>
          {copy.org && <p className="mt-1 text-sm font-medium text-accent">{copy.org}</p>}
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{copy.text}</p>
          {item.partners?.some((pt) => pt.credit) && (
            <p className="mt-3 text-[11px] text-muted">
              {item.partners.filter((pt) => pt.credit).map((pt) => pt.credit).join(' · ')}
            </p>
          )}
        </div>
      </motion.article>
    </div>
  )
}

/** `embedded` — rendered inside /about, so skip the journey-hub crosslink footer. */
export default function Bibliography({ embedded = false }: { embedded?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  const intro = (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {embedded
        ? <h2 className="section-title">My Journey</h2>
        : <PageTitle className="mt-2">My Journey</PageTitle>}
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        The "where" in my story — from International Relations in Myanmar to caregiving in Osaka,
        and now a BSc in Computer Science. This timeline connects to what I study in{' '}
        <Link to="/studying" className="text-accent-light underline-offset-2 hover:underline">Personal Studying</Link>
        {' '}and the scripts I build in{' '}
        <Link to="/python" className="text-accent-light underline-offset-2 hover:underline">Python Automation</Link>.
      </p>
    </div>
  )

  const timeline = (
    <section id="bibliography" className="relative overflow-hidden bg-transparent py-16 sm:py-24">
      {embedded && <div className="mb-14">{intro}</div>}

      <div ref={ref} className="relative mx-auto max-w-5xl px-4 sm:px-6">
        {/* Static grey spine */}
        <div className="absolute left-[18px] top-0 h-full w-px -translate-x-1/2 bg-fg/15 md:left-1/2" aria-hidden />
        {/* the line fills in as you scroll */}
        <motion.div aria-hidden className="absolute left-[18px] top-0 h-full w-px origin-top -translate-x-1/2 bg-accent md:left-1/2" style={{ scaleY: lineScale }} />

        <div className="space-y-10 sm:space-y-14">
          {TIMELINE.map((item, i) => <Entry key={i} item={item} i={i} />)}
        </div>
      </div>

      {!embedded && (
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <JourneyCrosslink current="bibliography" />
        </div>
      )}
    </section>
  )

  if (embedded) return timeline
  return <PageStage header={intro}>{timeline}</PageStage>
}
