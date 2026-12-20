import { Fragment, type CSSProperties } from 'react'
import './HeroQuote.css'

/** One dealt word; `_x_` smoulders, `*x*` is gold, `~` is a no-break space. */
function Word({ text }: { text: string }) {
  return text.replace(/~/g, '\u00a0').split(/(_[^_]+_|\*[^*]+\*)/).filter(Boolean).map((part, i) => {
    if (part[0] === '_') return <em key={i} className="hq-ember">{part.slice(1, -1)}</em>
    if (part[0] === '*') return <em key={i} className="gold-text hq-gold">{part.slice(1, -1)}</em>
    return <Fragment key={i}>{part}</Fragment>
  })
}

/** Drawn rather than the emoji, which looks different on every platform. */
function JokerCard() {
  return (
    <span className="hq-card" aria-hidden>
      <span className="hq-card-turn">
        <svg className="hq-face" viewBox="0 0 60 84">
          <rect x="1.5" y="1.5" width="57" height="81" rx="7" className="hq-paper" />
          <rect x="5" y="5" width="50" height="74" rx="4" className="hq-line" />
          <path d="M17 50C15 37 12 32 8.5 30C16 24 23 27 25.5 35C25 26 27 20 30 15C33 20 35 26 34.5 35C37 27 44 24 51.5 30C48 32 45 37 43 50Z" className="hq-ink" />
          <path d="M17 54H43L40 59H20Z" className="hq-ink" />
          <circle cx="9" cy="33" r="2.6" className="hq-bell" />
          <circle cx="30" cy="14" r="2.6" className="hq-bell" />
          <circle cx="51" cy="33" r="2.6" className="hq-bell" />
          <path d="M30 63L33 68L30 73L27 68Z" className="hq-bell" />
        </svg>
        <svg className="hq-face is-back" viewBox="0 0 60 84">
          <rect x="1.5" y="1.5" width="57" height="81" rx="7" className="hq-ground" />
          <rect x="6" y="6" width="48" height="72" rx="4" className="hq-line" />
          <path d="M30 14L48 42L30 70L12 42ZM30 26L40 42L30 58L20 42Z" className="hq-line" />
          <circle cx="30" cy="42" r="4" className="hq-bell" />
        </svg>
      </span>
    </span>
  )
}

/**
 * HeroQuote — the Home headline: < joker “quote” >, dealt word by word.
 * Words are separated by a space, or by `|` in scripts written without spaces.
 */
export default function HeroQuote({ text }: { text: string }) {
  const tokens = text.split(/([ |])/)
  const last = tokens.length - 1
  return (
    <h1 className="signature-hero-title nah-title hq">
      {tokens.map((token, i) => {
        if (token === ' ') return ' '
        if (token === '|') return <wbr key={i} />
        const word = (
          <span className="hq-word" style={{ '--i': i / 2 } as CSSProperties}>
            {i === 0 && '“'}<Word text={token} />{i === last && '”'}
          </span>
        )
        return (
          <span key={i} className="hq-keep">
            {i === 0 && <><span className="hq-bracket is-open" aria-hidden>&lt;</span><JokerCard /></>}
            {word}
            {i === last && <span className="hq-bracket is-close" aria-hidden>&gt;</span>}
          </span>
        )
      })}
    </h1>
  )
}
