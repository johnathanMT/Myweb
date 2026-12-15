import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { BadgeCheck, ShieldCheck } from 'lucide-react'
import { SITE } from '../config/site'
import {
  CERTIFICATES_SORTED, formatCertDate, type Certificate,
} from '../data/certificates'

/**
 * CertificateHighlights — compact "Verified certificates" strip for the About page,
 * shown above Core Competencies. Reads only from data/certificates.ts.
 *
 * The professional certificate is the large lead card; course certificates follow as
 * smaller rows. Cards stack image-over-text on phones. Each card lifts on
 * hover, on press and while anything inside it has keyboard focus; with reduced
 * motion it only strengthens the border and glow. Colours come from the theme
 * variables, so light mode follows automatically.
 */
export default function CertificateHighlights() {
  return (
    <section aria-labelledby="cert-highlights-title" className="mb-16">
      <p id="cert-highlights-title" className="font-mono text-xs uppercase tracking-[0.35em] text-accent">
        <BadgeCheck size={12} className="mr-2 inline -translate-y-px" aria-hidden />Verified certificates
      </p>
      <ul className="mt-6 grid max-w-4xl gap-4 sm:gap-5">
        {CERTIFICATES_SORTED.map((c) => (
          <li key={c.credentialId} className="min-w-0">
            <CertCard cert={c} />
          </li>
        ))}
      </ul>
    </section>
  )
}

function CertCard({ cert }: { cert: Certificate }) {
  const main = cert.kind === 'professional'
  const reduce = useReducedMotion()
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [focused, setFocused] = useState(false)
  const [broken, setBroken] = useState(false)
  const lifted = hovered || pressed || focused
  const move = lifted && !reduce

  return (
    <motion.article
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onTapStart={() => setPressed(true)}
      onTap={() => setPressed(false)}
      onTapCancel={() => setPressed(false)}
      // focus/blur bubble in React, so keyboard focus on the Verify link lifts the card
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      animate={{ y: move ? -6 : 0, scale: move ? 1.01 : 1 }}
      transition={{ type: 'spring', stiffness: 380, damping: 26 }}
      className={`flex h-full flex-col overflow-hidden sm:flex-row sm:items-stretch rounded-2xl border bg-card/70 backdrop-blur-sm transition-[border-color,box-shadow] duration-300 ${
        lifted
          ? 'border-accent/70 shadow-[0_18px_40px_-14px_rgb(var(--accent)/0.55)]'
          : 'border-accent/20 shadow-[0_6px_18px_-10px_rgb(0_0_0/0.5)]'
      }`}
      style={{ borderLeft: '3px solid rgb(var(--accent))' }}
    >
      <div className={`relative flex shrink-0 items-center bg-white p-1.5 sm:p-2 ${main ? 'sm:w-1/2' : 'sm:w-1/3'}`}>
        {cert.badge && (
          <img
            src={SITE.asset(cert.badge.image)}
            alt={`${cert.issuer} digital badge: ${cert.badge.title}`}
            width={80}
            height={80}
            loading="lazy"
            decoding="async"
            className="absolute right-2 top-2 z-10 h-14 w-14 rounded-full drop-shadow-md sm:right-3 sm:top-3 sm:h-20 sm:w-20"
          />
        )}
        {broken ? (
          <div className="grid aspect-[4/3] w-full place-items-center rounded-md bg-surface text-accent">
            <BadgeCheck size={28} strokeWidth={1.4} aria-hidden />
          </div>
        ) : (
          <img
            src={SITE.asset(cert.image)}
            alt={`${cert.title} certificate from ${cert.issuer}`}
            width={cert.width}
            height={cert.height}
            loading="lazy"
            decoding="async"
            onError={() => setBroken(true)}
            className="h-auto w-full rounded-md"
          />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent sm:text-[11px]">
          {cert.issuer} · {cert.platform} · {main ? 'Professional Certificate' : 'Course Certificate'}
        </p>
        <h3 className={`mt-1.5 font-semibold leading-snug text-fg ${main ? 'text-lg sm:text-2xl' : 'text-sm sm:text-base'}`}>
          {cert.title}
        </h3>
        <p className="mb-3 mt-1 text-xs text-muted">
          <time dateTime={cert.date}>{formatCertDate(cert.date)}</time>
          {cert.courses && <> · {cert.courses.length} courses completed</>}
        </p>
        {main && (
          <ul className="mb-4 flex flex-wrap gap-1.5" aria-label="Skills covered">
            {cert.skills.map((s) => (
              <li key={s} className="rounded-full border border-accent/30 px-2 py-0.5 text-[11px] text-muted">{s}</li>
            ))}
          </ul>
        )}

        <a
          href={cert.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Verify credential: ${cert.title} (opens in a new tab)`}
          className="mt-auto flex w-full items-center justify-center gap-1.5 rounded-xl border border-accent/50 bg-accent/10 px-2 py-2 text-xs font-semibold text-fg transition-colors hover:bg-accent/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:mt-auto sm:text-sm"
        >
          <ShieldCheck size={15} className="shrink-0 text-accent" aria-hidden />
          <span className="sm:hidden">Verify</span>
          <span className="hidden sm:inline">Verify credential</span>
        </a>
      </div>
    </motion.article>
  )
}
