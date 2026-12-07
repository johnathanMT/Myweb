import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { BadgeCheck, ShieldCheck } from 'lucide-react'
import { SITE } from '../config/site'
import {
  CERTIFICATES_NEWEST_FIRST, IBM_RAG_PROGRAMME, formatCertDate, type Certificate,
} from '../data/certificates'

/**
 * CertificateHighlights — compact "Verified certificates" strip for the About page,
 * shown above Core Competencies. Reads only from data/certificates.ts (newest first).
 *
 * Two cards side by side on phones and tablets (they fit at 360px), three from lg up. Each card lifts on
 * hover, on press and while anything inside it has keyboard focus; with reduced
 * motion it only strengthens the border and glow. Colours come from the theme
 * variables, so light mode follows automatically.
 */
export default function CertificateHighlights() {
  const p = IBM_RAG_PROGRAMME
  return (
    <section aria-labelledby="cert-highlights-title" className="mb-16">
      <p id="cert-highlights-title" className="font-mono text-xs uppercase tracking-[0.35em] text-accent">
        <BadgeCheck size={12} className="mr-2 inline -translate-y-px" aria-hidden />Verified certificates
      </p>
      <p className="mt-2 text-sm text-muted">
        {p.title} — {p.completed} of {p.total} courses
      </p>

      <ul className="mt-6 grid max-w-4xl grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {CERTIFICATES_NEWEST_FIRST.map((c) => (
          <li key={c.credentialId} className="min-w-0">
            <CertCard cert={c} />
          </li>
        ))}
      </ul>
    </section>
  )
}

function CertCard({ cert }: { cert: Certificate }) {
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
      animate={{ y: move ? -6 : 0, scale: move ? 1.02 : 1 }}
      transition={{ type: 'spring', stiffness: 380, damping: 26 }}
      className={`flex h-full flex-col overflow-hidden rounded-2xl border bg-card/70 backdrop-blur-sm transition-[border-color,box-shadow] duration-300 ${
        lifted
          ? 'border-accent/70 shadow-[0_18px_40px_-14px_rgb(var(--accent)/0.55)]'
          : 'border-accent/20 shadow-[0_6px_18px_-10px_rgb(0_0_0/0.5)]'
      }`}
      style={{ borderLeft: '3px solid rgb(var(--accent))' }}
    >
      <div className="relative bg-white p-1.5 sm:p-2" style={{ aspectRatio: `${cert.width} / ${cert.height}` }}>
        {cert.badge && (
          <img
            src={SITE.asset(cert.badge)}
            alt={`${cert.issuer} digital badge: ${cert.title}`}
            width={48}
            height={48}
            loading="lazy"
            decoding="async"
            className="absolute bottom-1 right-1 z-10 h-9 w-9 drop-shadow-md sm:bottom-2 sm:right-2 sm:h-12 sm:w-12"
          />
        )}
        {broken ? (
          <div className="grid h-full w-full place-items-center rounded-md bg-surface text-accent">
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
            className="h-full w-full rounded-md object-contain"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent sm:text-[11px]">
          {cert.issuer} · {cert.platform}
        </p>
        <h3 className="mt-1.5 line-clamp-2 text-sm font-semibold leading-snug text-fg sm:text-base" title={cert.title}>
          {cert.title}
        </h3>
        <p className="mb-3 mt-1 text-xs text-muted">
          <time dateTime={cert.date}>{formatCertDate(cert.date)}</time>
        </p>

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
