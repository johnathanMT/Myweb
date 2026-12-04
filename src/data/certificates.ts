/**
 * Verified course certificates — the single source for the "Verified certificates"
 * section on /studying, the certificate count stat and the portfolio chat assistant.
 * Add the next certificate by appending one entry; the list is sorted newest
 * first at render time, so order here does not matter.
 */

/** Certificates with a public verification page: the card links straight to the issuer's record. */
export interface Certificate {
  title: string
  issuer: string
  platform: string
  /** ISO date (YYYY-MM-DD); shown as "4 December 2026" via `formatCertDate`. */
  date: string
  credentialId: string
  verifyUrl: string
  /** Path inside public/ (resolved with SITE.asset). */
  image: string
  /** Intrinsic image size, so the card reserves space before the image loads. */
  width: number
  height: number
  skills: string[]
}

export const CERTIFICATES: Certificate[] = [
  {
    title: 'Develop Generative AI Applications: Get Started',
    issuer: 'IBM', platform: 'Coursera', date: '2026-12-02',
    credentialId: '76CTDX3OY9XD',
    verifyUrl: 'https://coursera.org/verify/76CTDX3OY9XD',
    image: 'Myweb_photo/cert-ibm-develop-genai-apps.webp', width: 1159, height: 890,
    skills: ['LangChain', 'Prompt Templates', 'Chains', 'Agents', 'Flask', 'JSON Output Parsing', 'Model Evaluation'],
  },
  {
    title: 'Build RAG Applications: Get Started',
    issuer: 'IBM', platform: 'Coursera', date: '2026-12-04',
    credentialId: 'B1F4YXL612AT',
    verifyUrl: 'https://coursera.org/verify/B1F4YXL612AT',
    image: 'Myweb_photo/cert-ibm-build-rag-apps.webp', width: 1200, height: 927,
    skills: ['Retrieval-Augmented Generation (RAG)', 'LlamaIndex'],
  },
]

/** The professional certificate these courses count towards (in progress). */
export const IBM_RAG_PROGRAMME = {
  title: 'IBM RAG and Agentic AI Professional Certificate',
  completed: 2,
  total: 10,
} as const

/** Newest first. */
export const CERTIFICATES_NEWEST_FIRST: Certificate[] = [...CERTIFICATES].sort((a, b) => b.date.localeCompare(a.date))

/** Number of IBM certificates — drives the stat and the chat assistant. */
export const IBM_CERT_COUNT = CERTIFICATES.filter((c) => c.issuer === 'IBM').length

/** British date format: "4 December 2026". Parsed as UTC so it never shifts a day. */
export function formatCertDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  })
}

/** e.g. "2 IBM course certificates". */
export function ibmCertSummary(): string {
  return `${IBM_CERT_COUNT} IBM course certificate${IBM_CERT_COUNT === 1 ? '' : 's'}`
}
