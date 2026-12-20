import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PERSONAL } from '../data/content'
import { prefetchRoute } from '../routes'
import { ScrollStage } from './PageStage'
import NeuralAttentionHero from './hero/NeuralAttentionHero'
import HeroQuote from './hero/HeroQuote'
import './Gateway.css'

/** `title` uses HeroQuote's small markup: _ember_, *gold*, | = break without a space. */
interface HeroText { eyebrow: string; title: string; summary: string; work: string; about: string }

const T: Record<string, HeroText> = {
  en: {
    eyebrow: 'AI RESEARCH & SOFTWARE ENGINEERING',
    title: 'The toll of _ignorance_ invariably outweighs the price of *knowledge.*',
    summary: 'Building practical AI and full-stack systems, with a focus on advancing as an AI & Agentic AI Engineer: autonomous agents, intelligent orchestration and resilient architecture.',
    work: 'Explore Case Studies',
    about: 'About & Background',
  },
  jp: {
    eyebrow: 'AI研究 & ソフトウェアエンジニアリング',
    title: '_無知_の|代償は、|必ず|*知識*の|対価を|上回る。',
    summary: '実践的なAIシステムとフルスタック開発に取り組みながら、自律型エージェント、オーケストレーション、堅牢な設計を強みとするAI・Agentic AIエンジニアを目指しています。',
    work: '開発事例を見る',
    about: '経歴・プロフィール',
  },
  mm: {
    eyebrow: 'AI သုတေသနနှင့် ဆော့ဖ်ဝဲ အင်ဂျင်နီယာပညာ',
    title: '_မသိနားမလည်မှု_၏ တန်ကြေးသည် *အသိပညာ*၏ တန်ဖိုးထက် အမြဲ ပိုကြီးမားသည်။',
    summary: 'လက်တွေ့အသုံးချ AI စနစ်များနှင့် Full-Stack Engineering ကို တည်ဆောက်ရင်း AI & Agentic AI Engineer တစ်ဦးဖြစ်လာစေရန် ရည်မှန်းလျှောက်လှမ်းနေပါသည်။',
    work: 'Case Study များ ကြည့်ရန်',
    about: 'ကျွန်တော့်အကြောင်းနှင့် နောက်ခံ',
  },
  vn: {
    eyebrow: 'NGHIÊN CỨU AI & KỸ THUẬT PHẦN MỀM',
    title: 'Cái giá của _sự~thiếu~hiểu~biết_ luôn đắt hơn cái giá của *tri~thức.*',
    summary: 'Xây dựng hệ thống AI và full-stack thực tiễn, hướng tới trở thành Kỹ sư AI & Agentic AI: tác tử tự chủ, điều phối thông minh và kiến trúc bền vững.',
    work: 'Xem các dự án tiêu biểu',
    about: 'Giới thiệu & Hành trình',
  },
  ne: {
    eyebrow: 'AI अनुसन्धान र सफ्टवेयर इन्जिनियरिङ',
    title: '_अज्ञानताको_ मूल्य सधैँ *ज्ञानको* मूल्यभन्दा महँगो हुन्छ।',
    summary: 'व्यावहारिक AI र फुल-स्ट्याक प्रणाली निर्माण गर्दै, स्वायत्त एजेन्ट र भरपर्दो संरचनामा केन्द्रित AI तथा Agentic AI इन्जिनियर बन्ने दिशामा अघि बढिरहेको छु।',
    work: 'केस स्टडी हेर्नुहोस्',
    about: 'परिचय र पृष्ठभूमि',
  },
  id: {
    eyebrow: 'RISET AI & REKAYASA PERANGKAT LUNAK',
    title: 'Harga _ketidaktahuan_ selalu lebih mahal daripada harga *pengetahuan.*',
    summary: 'Membangun sistem AI dan full-stack yang praktis sambil melangkah menjadi AI & Agentic AI Engineer: agen otonom, orkestrasi cerdas, dan arsitektur tangguh.',
    work: 'Jelajahi Studi Kasus',
    about: 'Profil & Latar Belakang',
  },
  zh: {
    eyebrow: 'AI 研究与软件工程',
    title: '_无知_的|代价，|永远|高于|*知识*的|价格。',
    summary: '专注构建实用的 AI 与全栈系统，并朝着 AI 与 Agentic AI 工程师的方向不断精进：自主智能体、智能编排与稳健架构。',
    work: '查看案例研究',
    about: '关于我与背景',
  },
}

const TITLES: Record<string, string> = PERSONAL.titles

const warm = (to: string) => ({ onMouseEnter: () => prefetchRoute(to), onFocus: () => prefetchRoute(to) })

/** Gateway — the homepage hero: vision statement first, authorship right beneath. */
export default function Gateway({ lang = 'en', children }: { lang?: string; children: ReactNode }) {
  const t = T[lang] || T.en

  return (
    <ScrollStage
      className="is-home"
      headClass="nah"
      artDrift={56}
      headId="home"
      art={<NeuralAttentionHero />}
      header={(
      <div className="nah-copy">
        <p className="nah-eyebrow enter-eyebrow">{t.eyebrow}</p>
        <HeroQuote key={lang} text={t.title} />
        <p className="nah-byline enter-sub"><strong>{PERSONAL.name}</strong><span>{TITLES[lang] || TITLES.en}</span></p>
        <p className="nah-summary enter-late">{t.summary}</p>
        <div className="nah-cta enter-late">
          <Link to="/projects" className="nah-btn is-primary" {...warm('/projects')}>
            {t.work} <ArrowRight size={16} aria-hidden />
          </Link>
          <Link to="/about" className="nah-btn is-line" {...warm('/about')}>{t.about}</Link>
        </div>
      </div>
      )}
    >
      {children}
    </ScrollStage>
  )
}
