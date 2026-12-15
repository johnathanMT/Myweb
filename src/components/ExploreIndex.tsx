import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { prefetchRoute } from '../routes'

export interface Destination { to: string; title: string; blurb: string }

/** ExploreIndex — a plain directory of the site's pages; external links open in place. */
export default function ExploreIndex({ items }: { items: Destination[] }) {
  return (
    <ul className="index-list">
      {items.map(({ to, title, blurb }) => {
        const external = to.startsWith('http')
        const Arrow = external ? ArrowUpRight : ArrowRight
        const body = (
          <>
            <span className="index-title">{title}</span>
            <span className="index-blurb">{blurb}</span>
            <Arrow size={18} className="index-arrow" aria-hidden />
          </>
        )
        return (
          <li key={to}>
            {external
              ? <a href={to} className="index-row">{body}</a>
              : <Link to={to} className="index-row" onMouseEnter={() => prefetchRoute(to)} onFocus={() => prefetchRoute(to)}>{body}</Link>}
          </li>
        )
      })}
    </ul>
  )
}
