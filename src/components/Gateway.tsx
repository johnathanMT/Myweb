import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PERSONAL } from '../data/content'
import { prefetchRoute } from '../routes'
import { SITE } from '../config/site'
import './Gateway.css'

interface HeroText { title: [string, string, string]; summary: string; work: string; about: string }

const T: Record<string, HeroText> = {
  en: {
    title: ['Engineering Intelligent Systems with ', 'Precision.', ''],
    summary: 'Building practical AI and full-stack systems, with a focus on advancing as an AI & Agentic AI Engineer: autonomous agents, intelligent orchestration and resilient architecture.',
    work: 'Explore Case Studies',
    about: 'About & Background',
  },
  jp: {
    title: ['知的システムを、', '精緻に', '設計する。'],
    summary: '実践的なAIシステムとフルスタック開発に取り組みながら、自律型エージェント、オーケストレーション、堅牢な設計を強みとするAI・Agentic AIエンジニアを目指しています。',
    work: '開発事例を見る',
    about: '経歴・プロフィール',
  },
  mm: {
    title: ['ဉာဏ်ရည်မြင့် စနစ်များကို ', 'တိကျစွာ', ' တည်ဆောက်ခြင်း။'],
    summary: 'လက်တွေ့အသုံးချ AI စနစ်များနှင့် Full-Stack Engineering ကို တည်ဆောက်ရင်း AI & Agentic AI Engineer တစ်ဦးဖြစ်လာစေရန် ရည်မှန်းလျှောက်လှမ်းနေပါသည်။',
    work: 'Case Study များ ကြည့်ရန်',
    about: 'ကျွန်တော့်အကြောင်းနှင့် နောက်ခံ',
  },
  vn: {
    title: ['Kiến tạo hệ thống thông minh với ', 'độ chính xác.', ''],
    summary: 'Xây dựng hệ thống AI và full-stack thực tiễn, hướng tới trở thành Kỹ sư AI & Agentic AI: tác tử tự chủ, điều phối thông minh và kiến trúc bền vững.',
    work: 'Xem các dự án tiêu biểu',
    about: 'Giới thiệu & Hành trình',
  },
  ne: {
    title: ['बौद्धिक प्रणालीहरूको ', 'सटीक', ' निर्माण।'],
    summary: 'व्यावहारिक AI र फुल-स्ट्याक प्रणाली निर्माण गर्दै, स्वायत्त एजेन्ट र भरपर्दो संरचनामा केन्द्रित AI तथा Agentic AI इन्जिनियर बन्ने दिशामा अघि बढिरहेको छु।',
    work: 'केस स्टडी हेर्नुहोस्',
    about: 'परिचय र पृष्ठभूमि',
  },
  id: {
    title: ['Merekayasa Sistem Cerdas dengan ', 'Presisi.', ''],
    summary: 'Membangun sistem AI dan full-stack yang praktis sambil melangkah menjadi AI & Agentic AI Engineer: agen otonom, orkestrasi cerdas, dan arsitektur tangguh.',
    work: 'Jelajahi Studi Kasus',
    about: 'Profil & Latar Belakang',
  },
  zh: {
    title: ['以', '精确', '构建智能系统。'],
    summary: '专注构建实用的 AI 与全栈系统，并朝着 AI 与 Agentic AI 工程师的方向不断精进：自主智能体、智能编排与稳健架构。',
    work: '查看案例研究',
    about: '关于我与背景',
  },
}

const TITLES: Record<string, string> = PERSONAL.titles

const warm = (to: string) => ({ onMouseEnter: () => prefetchRoute(to), onFocus: () => prefetchRoute(to) })

/** Gateway — the homepage hero: statement and authorship left, portrait right. */
export default function Gateway({ lang = 'en' }: { lang?: string }) {
  const t = T[lang] || T.en

  return (
    <section id="home" className="hero">
      <div className="hero-copy">
        <p className="hero-byline"><strong>{PERSONAL.name}</strong><span>{TITLES[lang] || TITLES.en}</span></p>
        <h1 className="signature-hero-title hero-title">{t.title.join('')}</h1>
        <p className="hero-summary">{t.summary}</p>
        <div className="hero-cta">
          <Link to="/projects" className="btn-primary" {...warm('/projects')}>
            {t.work} <ArrowRight size={16} aria-hidden />
          </Link>
          <Link to="/about" className="btn-glass" {...warm('/about')}>{t.about}</Link>
        </div>
      </div>
      <img
        src={SITE.asset('Myweb_photo/portrait-suit.webp')}
        alt={PERSONAL.name}
        width={960} height={1035}
        className="hero-photo"
        decoding="async" fetchPriority="high"
      />
    </section>
  )
}
