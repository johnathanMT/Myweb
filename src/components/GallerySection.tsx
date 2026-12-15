import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useGallery } from '../hooks/useGallery'

/**
 * GallerySection — homepage "Memory Gallery" (HIGHLIGHTS ONLY).
 *
 *  Photos are sourced from src/assets/images/highlights/ via useGallery();
 *  the full collection lives on the dedicated /gallery page. No modal/lightbox —
 *  captions sit under each photo on hover/focus.
 */

interface SectionText { title: string; accent: string; sub: string; cta: string; all: string }

// Section copy (i18n). Per-photo captions come from galleryData.ts (optional).
const T: Record<string, SectionText> = {
  en: { title: 'A collection of', accent: 'moments & memories', sub: 'Photos from the journey — places, projects, and people along the way.', cta: 'Read the blog', all: 'See all photos' },
  mm: { title: 'စုဆောင်းထားသော', accent: 'အမှတ်တရ အခိုက်အတန့်များ',     sub: 'ခရီးတစ်လျှောက်မှ ဓာတ်ပုံများ — နေရာများ၊ ပရောဂျက်များနှင့် လူများ။',        cta: 'ဘလော့ဂ် ဖတ်ရန်', all: 'ဓာတ်ပုံအားလုံး' },
  jp: { title: '集めた',          accent: '瞬間と思い出',       sub: '旅の写真 — 場所、プロジェクト、出会った人々。',                                cta: 'ブログを読む', all: 'すべて見る' },
  vn: { title: 'Bộ sưu tập',     accent: 'khoảnh khắc & kỷ niệm', sub: 'Ảnh từ hành trình — địa điểm, dự án và những con người.',                  cta: 'Đọc blog', all: 'Xem tất cả ảnh' },
  ne: { title: 'संग्रह',          accent: 'क्षण र सम्झनाहरू',    sub: 'यात्राका तस्बिरहरू — ठाउँ, परियोजना र मानिसहरू।',                            cta: 'ब्लग पढ्नुहोस्', all: 'सबै तस्बिर हेर्नुहोस्' },
  id: { title: 'Koleksi',        accent: 'momen & kenangan',   sub: 'Foto dari perjalanan — tempat, proyek, dan orang-orang.',                  cta: 'Baca blog', all: 'Lihat semua foto' },
  zh: { title: '收藏',           accent: '瞬间与回忆',          sub: '旅途中的照片 —— 地方、项目与遇见的人。',                                      cta: '阅读博客', all: '查看全部照片' },
}

export default function GallerySection({ lang = 'en' }: { lang?: string }) {
  const t = T[lang] || T.en
  const { highlights, captionOf, altOf } = useGallery(lang)

  return (
    <section id="gallery" className="home-section">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div>
          <h2 className="section-title !mb-0">{t.title} {t.accent}</h2>
          <p className="mt-3 max-w-md leading-relaxed text-muted">{t.sub}</p>
        </div>
        <div className="flex flex-wrap gap-x-7 gap-y-2">
          <Link to="/gallery" className="text-link">{t.all} <ArrowRight size={16} aria-hidden /></Link>
          <Link to="/exploring#articles" className="text-link">{t.cta} <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </div>

      {highlights.length === 0 ? (
        <p className="text-sm text-muted">
          Drop images into <code>src/assets/images/highlights/</code> — they appear here automatically.
        </p>
      ) : (
        <div className="photo-grid">
          {highlights.map((it) => (
            <figure key={it.id}>
              <img src={it.url} alt={altOf(it)} loading="lazy" decoding="async" />
              <figcaption>{captionOf(it)}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  )
}
