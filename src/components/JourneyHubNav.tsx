import { NavLink } from 'react-router-dom'
import { JOURNEY_HUB, type JourneyPage } from '../data/journeyHub'

/**
 * JourneyHubNav — pill navigation shared across /bibliography, /studying, /python.
 *
 * Mobile: horizontally scrollable single row — no wrapping, no text overflow.
 * Desktop: one row.
 * Touch targets: min 44 × 44 px per WCAG 2.5.5.
 */
export default function JourneyHubNav({ active }: { active: JourneyPage }) {
  return (
    <nav
      aria-label="Journey chapter navigation"
      className="mb-8"
    >
      <div className="flex items-center gap-0 overflow-x-auto sm:gap-1">

        {JOURNEY_HUB.map((item) => {
          const Icon = item.icon
          const isActive = item.id === active
          return (
            <NavLink
              key={item.id}
              to={item.path}
              aria-current={isActive ? 'page' : undefined}
              className={({ isActive: routeActive }) =>
                [
                  // min-h + min-w ensure 44 px touch target on mobile
                  'inline-flex shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-all',
                  'min-h-[44px] min-w-[44px] sm:min-h-[38px]',
                  routeActive || isActive
                    ? 'border-fg/20 bg-card text-fg'
                    : 'border-transparent text-muted hover:text-fg',
                ].join(' ')
              }
            >
              <Icon
                size={15}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">{item.short}</span>
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
