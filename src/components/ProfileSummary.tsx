import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PERSONAL } from '../data/content'
import { prefetchRoute } from '../routes'

interface ProfileText { title: string; cta: string }
const T: Record<string, ProfileText> = {
  en: { title: 'Hello, I’m Myo Thant Naing', cta: 'Read my full story' },
  jp: { title: 'こんにちは、ミョーです', cta: '私のストーリーを読む' },
  mm: { title: 'မင်္ဂလာပါ၊ ကျွန်တော် မျိုးသန့်နိုင် ပါ', cta: 'ကျွန်တော့်ဇာတ်လမ်း အပြည့်အစုံ ဖတ်ရန်' },
  vn: { title: 'Xin chào, tôi là Myo Thant Naing', cta: 'Đọc câu chuyện của tôi' },
  ne: { title: 'नमस्ते, म Myo Thant Naing', cta: 'मेरो पूरा कथा पढ्नुहोस्' },
  id: { title: 'Halo, saya Myo Thant Naing', cta: 'Baca kisah lengkap saya' },
  zh: { title: '你好，我是 Myo Thant Naing', cta: '阅读我的完整故事' },
}

const SUMMARY: Record<string, string[]> = PERSONAL.summary

interface ProfileSummaryProps { lang?: string }

/**
 * ProfileSummary — a short bio under the hero, with a hand-off to the full
 * /about page. Copy follows the visitor's language, falling back to English.
 */
export default function ProfileSummary({ lang = 'en' }: ProfileSummaryProps) {
  const t = T[lang] || T.en
  const summary = SUMMARY[lang] || SUMMARY.en

  return (
    <section id="profile" className="home-section" aria-labelledby="profile-title">
      <div className="home-split">
        <h2 id="profile-title" className="section-title">{t.title}</h2>
        <div>
          {summary.map((para, i) => (
            <p key={para.slice(0, 24)} className={`text-lg leading-relaxed ${i === 0 ? 'text-fg' : 'mt-4 text-muted'}`}>{para}</p>
          ))}
          <Link
            to="/about"
            onMouseEnter={() => prefetchRoute('/about')}
            onFocus={() => prefetchRoute('/about')}
            className="text-link mt-7"
          >
            {t.cta} <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
