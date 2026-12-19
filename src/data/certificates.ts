/**
 * Verified course certificates — the single source for the "Verified certificates"
 * section on /studying, the certificate count stat and the portfolio chat assistant.
 * Add the next certificate by appending one entry; professional certificates are
 * shown first, then newest first, so order here does not matter.
 */

/** Certificates with a public verification page: the card links straight to the issuer's record. */
export interface Certificate {
  /** 'professional' = a full multi-course programme, shown first as the main certificate. */
  kind: 'professional' | 'course'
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
  /** Optional digital badge (square, path inside public/), shown beside the certificate. */
  badge?: { image: string; title: string }
  /** Courses that make up a professional certificate. */
  courses?: string[]
  skills: string[]
}

export const CERTIFICATES: Certificate[] = [
  {
    kind: 'professional',
    title: 'IBM RAG and Agentic AI Professional Certificate',
    issuer: 'IBM', platform: 'Coursera', date: '2026-12-15',
    credentialId: '1YHF9T1B9WJB',
    verifyUrl: 'https://coursera.org/verify/professional-cert/1YHF9T1B9WJB',
    image: 'Myweb_photo/cert-ibm-rag-agentic-ai-professional.webp', width: 1600, height: 1236,
    badge: { image: 'Myweb_photo/badge-ibm-rag-agentic-ai-capstone.webp', title: 'RAG and Agentic AI Capstone Project' },
    skills: ['Retrieval-Augmented Generation (RAG)', 'Agentic AI', 'Multimodal AI', 'LangChain', 'LangGraph', 'CrewAI', 'MCP', 'Function Calling', 'Vector Databases'],
    courses: [
      'Develop Generative AI Applications: Get Started',
      'Build RAG Applications: Get Started',
      'Vector Databases for RAG: An Introduction',
      'Advanced RAG with Vector Databases and Retrievers',
      'Build Multimodal Generative AI Applications',
      'Fundamentals of Building AI Agents',
      'Agentic AI with LangChain and LangGraph',
      'Agentic AI with LangGraph, CrewAI, AutoGen and BeeAI',
      'Build AI Agents using MCP',
      'RAG and Agentic AI Capstone Project',
    ],
  },
  {
    kind: 'course',
    title: 'Agentic AI',
    issuer: 'DeepLearning.AI', platform: 'Coursera', date: '2026-12-16',
    credentialId: 'HUF0XVFSZ8H9',
    verifyUrl: 'https://coursera.org/verify/HUF0XVFSZ8H9',
    image: 'Myweb_photo/cert-deeplearning-ai-agentic-ai.webp', width: 1200, height: 919,
    skills: ['Agentic AI', 'Reflection', 'Tool Use', 'Planning', 'Multi-Agent Systems', 'Evaluation'],
  },
  {
    kind: 'course',
    title: 'Machine Learning with Python: Build Real-World ML Models',
    issuer: 'IBM', platform: 'Coursera', date: '2026-12-09',
    credentialId: 'Q9TTXBPJ609B',
    verifyUrl: 'https://coursera.org/share/eeb1c56206e123e8d7928b52099c6068',
    image: 'Myweb_photo/cert-ibm-machine-learning-python.webp', width: 1200, height: 921,
    skills: ['Python', 'Scikit-learn', 'Supervised Learning', 'Unsupervised Learning', 'Regression Analysis', 'Dimensionality Reduction', 'Model Evaluation'],
  },
]

/** Display order: professional certificates first, then newest first. */
export const CERTIFICATES_SORTED: Certificate[] = [...CERTIFICATES].sort((a, b) =>
  Number(b.kind === 'professional') - Number(a.kind === 'professional') || b.date.localeCompare(a.date))

/** Number of IBM certificates — drives the stat and the chat assistant. */
export const IBM_CERT_COUNT = CERTIFICATES.filter((c) => c.issuer === 'IBM').length

/** British date format: "4 December 2026". Parsed as UTC so it never shifts a day. */
export function formatCertDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  })
}

/** e.g. "2 IBM certificates". */
export function ibmCertSummary(): string {
  return `${IBM_CERT_COUNT} IBM certificate${IBM_CERT_COUNT === 1 ? '' : 's'}`
}
