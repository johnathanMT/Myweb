import { useState, useEffect } from 'react'
import { BLOG_POSTS, type BlogPost } from '../data/content'
import { pickLang } from '../data/i18n'
import { useCyberReveal } from '../hooks/useCyberReveal'

const SIZE_CLASS: Record<string, string> = { large: 'bento-large', medium: 'bento-medium', wide: 'bento-wide' }

const LANG_LABELS: Record<string, string> = {
  en: 'English', mm: 'မြန်မာ', jp: '日本語', vn: 'Tiếng Việt', ne: 'नेपाली', id: 'Bahasa',
}

function BentoCard({ post, onClick, lang }: { post: BlogPost; onClick: (post: BlogPost) => void; lang: string }) {
  const sizeClass = SIZE_CLASS[post.size] || 'bento-medium'
  const tr = pickLang(post.translations, lang)
  const title = pickLang(post.title, lang)

  return (
    <div className={`bento-card ${sizeClass} group`} onClick={() => onClick(post)}>
      <div className="bg-layer" style={{ backgroundImage: `url(${post.img})` }} />
      <div className="overlay" />
      <div className="info">
        <p className="on-photo mb-1.5 text-sm">{post.tag} · {post.date}</p>
        <h3 className="on-photo mb-1.5 text-xl font-semibold leading-snug">{title}</h3>
        <p className="on-photo text-sm leading-relaxed line-clamp-2">{tr.excerpt}</p>
      </div>
    </div>
  )
}

function Modal({ post, lang, setLang, onClose }: { post: BlogPost | null; lang: string; setLang: (code: string) => void; onClose: () => void }) {
  const isOpen = Boolean(post)

  useEffect(() => {
    if (!isOpen) return
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', h); document.body.style.overflow = '' }
  }, [isOpen, onClose])

  if (!post) return null

  const tr    = pickLang(post.translations, lang)
  const title = pickLang(post.title, lang)

  return (
    <div
      className={`modal-overlay ${isOpen ? 'open' : ''}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="modal-box">
        {/* Hero image */}
        <div className="relative h-60 overflow-hidden rounded-t-3xl">
          <img src={post.img} alt={title} className="w-full h-full object-cover" />
          <button onClick={onClose} aria-label="Close"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 flex items-center justify-center text-white transition-all z-10">
            <i className="fas fa-times text-sm" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8">
          {/* Language switcher */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {Object.entries(LANG_LABELS).map(([code, label]) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border ${
                  lang === code
                    ? 'bg-accent border-accent'
                    : 'bg-white/5 border-white/10 text-gray-500 hover:text-white hover:border-white/20'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <p className="mb-2 text-sm text-muted">{post.tag} · {post.date}</p>

          <h2 className="text-2xl font-bold text-white mb-6 leading-tight">{title}</h2>

          <div className="space-y-4 border-l-2 border-accent/40 pl-5">
            {tr.body.split('\n\n').map((para, i) => (
              <p key={i} className="text-gray-300 text-sm leading-[1.85]">{para}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function TravelChronicles({ lang, setLang }: { lang: string; setLang: (code: string) => void }) {
  const [activePost, setActivePost] = useState<BlogPost | null>(null)
  const sectionRef = useCyberReveal()   // GSAP ScrollTrigger reveals, synced to the 3D camera

  return (
    <section id="blog" ref={sectionRef} className="relative py-24 border-t border-white/5 text-legible">


      <div className="section-container relative z-10">
        {/* Header */}
        <div data-reveal className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h2 className="section-title">Travel chronicles</h2>
            <p className="section-subtitle">Journey through the lens of a developer.</p>
          </div>

          {/* Global language switcher for cards */}
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(LANG_LABELS).map(([code, label]) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  lang === code
                    ? 'bg-accent border-accent'
                    : 'bg-white/4 border-white/8 text-gray-500 hover:text-white hover:bg-white/8'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div data-reveal className="bento-grid">
          {BLOG_POSTS.map((post) => (
            <BentoCard key={post.id} post={post} lang={lang} onClick={setActivePost} />
          ))}
        </div>
      </div>

      <Modal post={activePost} lang={lang} setLang={setLang} onClose={() => setActivePost(null)} />
    </section>
  )
}
