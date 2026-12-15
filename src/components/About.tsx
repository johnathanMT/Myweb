import PageStage from './PageStage'
import PageTitle from './PageTitle'
import { PERSONAL, SKILLS, type SkillItem } from '../data/content'
import { pickLang } from '../data/i18n'
import { useCyberReveal } from '../hooks/useCyberReveal'
import { Link } from 'react-router-dom'
import { ArrowRight, Mail, MapPin } from 'lucide-react'
import SkillWeb from './SkillWeb'
import CertificateHighlights from './CertificateHighlights'

/** Cloudinary portrait: the whole photo, uncropped, resized server-side (the original is 4032×3024). */
const portrait = (url: string): string =>
  url.includes('res.cloudinary.com') ? url.replace('/upload/', '/upload/c_limit,w_960,q_auto,f_auto/') : url

interface AboutText { title: string; bio: string; slogan: string; skills: string; tech: string; human: string }
const T: Record<string, AboutText> = {
  mm: { title: 'ကျွန်တော့်အကြောင်း', bio: 'ဂျပန်နိုင်ငံတွင် နေထိုင်သည်။ လက်တွေ့အသုံးချ AI စနစ်များနှင့် Full-Stack Engineering ကို တည်ဆောက်ရင်း AI & Agentic AI Engineer တစ်ဦးဖြစ်လာစေရန် ရည်မှန်းလျှောက်လှမ်းနေပါသည်။', slogan: 'နောက်ကျသော်လည်း မစတင်ခြင်းထက်တော့ သာပါသည်။', skills: 'အဓိက ကျွမ်းကျင်မှုများ', tech: 'အင်ဂျင်နီယာပညာ', human: 'ဘာသာစကားနှင့် ပြုစုစောင့်ရှောက်မှု' },
  en: { title: 'About Me', bio: 'Living in Japan. Building practical AI and full-stack systems, with a focus on advancing as an AI & Agentic AI Engineer.', slogan: 'Better late than never.', skills: 'Core Competencies', tech: 'Engineering', human: 'Languages & Care' },
  jp: { title: '私について', bio: '日本在住。実践的なAIシステムとフルスタック開発に取り組みながら、AI・Agentic AIエンジニアを目指しています。', slogan: '遅れても、全くやらないよりはまし。', skills: 'コアスキル', tech: 'エンジニアリング', human: '語学・介護' },
  vn: { title: 'Về Tôi', bio: 'Sống ở Nhật Bản. Xây dựng các hệ thống AI và full-stack thực tiễn, hướng tới trở thành Kỹ sư AI & Agentic AI.', slogan: 'Thà muộn còn hơn không.', skills: 'Năng lực cốt lõi', tech: 'Kỹ thuật', human: 'Ngôn ngữ & Chăm sóc' },
  ne: { title: 'मेरो बारेमा', bio: 'जापानमा बसोबास। व्यावहारिक AI र फुल-स्ट्याक प्रणाली निर्माण गर्दै AI तथा Agentic AI इन्जिनियर बन्ने दिशामा अघि बढिरहेको छु।', slogan: 'कहिल्यै सुरु नगर्नुभन्दा ढिलो सुरु गर्नु राम्रो हो।', skills: 'मुख्य दक्षताहरू', tech: 'इन्जिनियरिङ', human: 'भाषा र हेरचाह' },
  id: { title: 'Tentang Saya', bio: 'Tinggal di Jepang. Membangun sistem AI dan full-stack yang praktis sambil melangkah menjadi AI & Agentic AI Engineer.', slogan: 'Lebih baik terlambat daripada tidak sama sekali.', skills: 'Kompetensi Inti', tech: 'Rekayasa', human: 'Bahasa & Perawatan' },
  zh: { title: '关于我', bio: '现居日本。在构建实用的 AI 与全栈系统的同时，正朝着 AI 与 Agentic AI 工程师的方向不断精进。', slogan: '迟到总比不到好。', skills: '核心能力', tech: '工程', human: '语言与护理' },
}

interface AboutProps { lang?: string }

/** `value` is one line, or several (e.g. both degrees) as { text, note } rows. */
interface QuickFact { label: string; value: string | { text: string; note: string }[] }
const QUICK_FACTS: QuickFact[] = [
  {
    label: 'Education',
    value: [
      { text: 'BA International Relations', note: 'Dagon University · Completed' },
      { text: 'Road to BSc (Hons) Computer Science', note: 'Univ. of Central Lancashire · In progress' },
    ],
  },
  { label: 'Background', value: 'International Relations & Healthcare' },
  { label: 'Focus', value: 'AI & Web Development' },
  { label: 'Languages', value: 'MY · JP · EN' },
]

/** Languages & Care: a slim pill with a small flag or icon. */
function HumanPill({ skill }: { skill: SkillItem }) {
  const { name, logos, Icon } = skill
  return (
    <li className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-1.5 pr-4 transition-colors hover:border-white/25">
      {logos ? (
        <img src={logos[0]} alt="" className="h-6 w-8 rounded-[5px] object-cover" loading="lazy" decoding="async" />
      ) : Icon ? (
        <span className="grid h-6 w-8 place-items-center rounded-[5px] bg-accent/10 text-accent" ><Icon size={14} aria-hidden /></span>
      ) : null}
      <span className="text-sm font-medium text-white">{name}</span>
    </li>
  )
}

export default function About({ lang = 'en' }: AboutProps) {
  const t = T[lang] || T.en
  // GSAP ScrollTrigger reveals, synced to the same scroll as the 3D camera.
  const sectionRef = useCyberReveal()

  return (
    <PageStage
      header={(
        <div className="mx-auto max-w-6xl px-6">
          <PageTitle>{t.title}</PageTitle>
        </div>
      )}
    >
    <section id="about" ref={sectionRef} className="relative overflow-hidden text-legible">


      <div className="section-container relative z-10">

        {/* Profile — portrait → identity, then story → motto. */}
        <div data-reveal className="mb-20">

          {/* portrait (left) → identity + facts (right) */}
          <div className="grid items-center gap-8 py-8 md:grid-cols-12 md:gap-10">
            <figure className="mx-auto w-full max-w-[420px] md:col-span-5 md:max-w-none">
              <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-card">
                <span aria-hidden className="absolute inset-0 grid place-items-center text-4xl font-bold text-accent/25 select-none">MTN</span>
                <img src={portrait(PERSONAL.photo)} alt={PERSONAL.name} width="960" height="720"
                  className="relative h-full w-full object-contain" loading="eager" decoding="async" fetchPriority="high"
                  onError={(e) => { e.currentTarget.style.visibility = 'hidden' }} />
              </div>
              </div>
            </figure>

            <div className="md:col-span-7">
              <h3 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">{PERSONAL.name}</h3>
              <p className="mt-1 font-mono text-sm text-accent-light">{PERSONAL.handle}</p>
              <p className="mt-3 text-[15px] text-muted">{pickLang(PERSONAL.titles, lang)}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Open to opportunities
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-fg">
                  <MapPin size={12} className="text-accent" aria-hidden /> Based in Japan
                </span>
              </div>

              {/* spec sheet */}
              <dl className="mt-6 divide-y divide-fg/10 border-y border-fg/10">
                {QUICK_FACTS.map(({ label, value }) => (
                  <div key={label} className="grid grid-cols-[6rem_1fr] items-baseline gap-3 py-3 sm:grid-cols-[8rem_1fr]">
                    <dt className="text-sm text-muted">{label}</dt>
                    <dd className="text-sm font-semibold text-white">
                      {typeof value === 'string' ? value : (
                        <ul className="space-y-1.5">
                          {value.map((v) => (
                            <li key={v.text}>
                              {v.text}
                              <span className="block text-[11px] font-normal text-muted">{v.note}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>


          {/* story (left) → motto + contact (right) */}
          <div className="grid gap-8 py-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-7">
              <h3 className="section-title">Story</h3>
              <div className="mt-4 space-y-4">
                {lang === 'en'
                  ? PERSONAL.aboutBio.map((para, i) => (
                      <p key={para.slice(0, 24)} className={`leading-relaxed text-gray-300 ${i === 0 ? 'text-[17px]' : 'text-[15px]'}`}>{para}</p>
                    ))
                  : <p className="text-[17px] leading-relaxed text-gray-300">{t.bio}</p>}
              </div>
            </div>

            <aside className="flex flex-col gap-5 md:col-span-5">
              <figure className="border-t border-fg/15 pt-6">
                <blockquote className="text-2xl font-medium leading-snug text-fg">
                  “{t.slogan}”
                </blockquote>
              </figure>
              <div className="flex flex-wrap gap-3">
                <a href={`mailto:${PERSONAL.email}`} className="btn-primary"><Mail size={15} aria-hidden /> Get in touch</a>
                <Link to="/projects" className="btn-glass">View projects <ArrowRight size={15} aria-hidden /></Link>
              </div>
            </aside>
          </div>
        </div>

        {/* Verified certificates — directly above Core Competencies */}
        <CertificateHighlights />

        {/* Skills */}
        <div data-reveal>
          <h2 className="section-title">{t.skills}</h2>
          <SkillWeb />

          <p className="mb-3 mt-10 text-sm font-semibold text-fg">{t.human}</p>
          <ul className="flex flex-wrap gap-2.5">
            {SKILLS.filter((s) => s.group === 'human').map((skill) => <HumanPill key={skill.name} skill={skill} />)}
          </ul>
        </div>
      </div>
    </section>
    </PageStage>
  )
}
