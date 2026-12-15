import { createContext, useContext, type ReactNode } from 'react'
import { useInView } from '../hooks/useInView'
import { HEADER_MOTIFS, type HeaderMotif } from './headerMotifs'

/** Links that sit above a page's header (PageShell sets them). */
export const StageTop = createContext<ReactNode>(null)

/** Line-art header, used by the Sanctuary world; drifts only while on screen. */
export function HeaderArt({ motif, soft }: { motif: HeaderMotif; soft?: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.02 })
  const Motif = HEADER_MOTIFS[motif]
  return (
    <div ref={ref} className={`stage-art is-${motif} ${soft ? 'is-soft' : ''} ${inView ? 'is-live' : ''}`} aria-hidden>
      <div className="stage-box"><Motif /></div>
      <div className="stage-scrim" />
    </div>
  )
}

interface PageStageProps { header: ReactNode; className?: string; children: ReactNode }

/** An inner page: a plain typographic header, then its content. */
export default function PageStage({ header, className = '', children }: PageStageProps) {
  const top = useContext(StageTop)
  return (
    <div className={className}>
      <div className="page-head">{top}{header}</div>
      {children}
    </div>
  )
}
