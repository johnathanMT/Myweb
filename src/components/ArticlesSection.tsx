import { useEffect, useState } from 'react'
import { Heart, ArrowUpRight } from 'lucide-react'
import { api } from '../lib/portfolioApi'
import { ASSETS } from '../config/assets'
import type { Article, EntityId } from '../types/api'

/** ArticlesSection — the latest blog posts, from the portfolio API. */
export default function ArticlesSection() {
  const [items, setItems] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.wake()
    ;(async () => {
      try {
        const r = await api.getArticles({ pageSize: 9 })
        setItems([...(r?.data?.items ?? [])])   // Paged.items is readonly → copy into mutable state
      } catch (e) { setError(e instanceof Error ? e.message : 'Failed to load') } finally { setLoading(false) }
    })()
  }, [])

  const blogHref = (id: EntityId) => `${import.meta.env.BASE_URL}blog.html?id=${id}`
  const preview = (a: Article): string => a.imageUrls?.[0] || a.imageUrl || ASSETS.fallback
  const reactTotal = (a: Article): number => {
    const r: Record<string, number> = a.reactions ?? {}
    return Object.values(r).reduce((s, n) => s + (n || 0), 0)
  }

  return (
    <section id="articles" className="home-section">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="section-title !mb-0">Articles</h2>
        <a href={`${import.meta.env.BASE_URL}blog.html`} className="text-link">All posts <ArrowUpRight size={16} aria-hidden /></a>
      </div>

      {loading && <p className="text-muted">Loading articles…</p>}
      {error && !loading && <p className="text-muted">Articles couldn’t be loaded right now. Try the full blog instead.</p>}
      {!loading && !error && items.length === 0 && <p className="text-muted">No articles yet.</p>}

      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a) => (
          <a key={a.id} href={blogHref(a.id)} className="work-item">
            <span className="work-thumb"><img src={preview(a)} alt="" loading="lazy" decoding="async"
              onError={(e) => { const el = e.currentTarget; if (el.src !== ASSETS.fallback) { el.onerror = null; el.src = ASSETS.fallback } }} /></span>
            <h3 className="work-name line-clamp-2 !text-lg !leading-[1.65]">{a.title}</h3>
            <p className="mt-1.5 text-sm text-muted">
              {a.author}{a.publishedDate ? ` · ${new Date(a.publishedDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}` : ''}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted"><Heart size={14} aria-hidden /> {(a.likeCount || 0) + reactTotal(a)} reactions</p>
          </a>
        ))}
      </div>
    </section>
  )
}
