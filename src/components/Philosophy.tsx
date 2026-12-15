import { PERSONAL } from '../data/content'

/** Philosophy — the closing quote on /about. */
export default function Philosophy() {
  return (
    <section className="home-section">
      <blockquote className="max-w-4xl text-3xl font-medium leading-tight tracking-tight text-fg sm:text-5xl sm:leading-[1.12]">
        “{PERSONAL.quote}”
      </blockquote>
    </section>
  )
}
