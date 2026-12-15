import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useLang } from '../context/LangContext'
import { LEGACY_ANCHORS } from '../routes'
import Gateway from '../components/Gateway'
import ProfileSummary from '../components/ProfileSummary'
import SelectedWork from '../components/SelectedWork'
import ExploreIndex, { type Destination } from '../components/ExploreIndex'
import GallerySection from '../components/GallerySection'
import WalkingAgent from '../components/WalkingAgent'
import DiscoveryPortal from '../components/DiscoveryPortal'

const DESTINATIONS: Destination[] = [
  { to: '/about',     title: 'About',              blurb: 'From caregiving to code — the story, the philosophy, the poems.' },
  { to: '/projects',  title: 'Projects',           blurb: 'Full-stack apps, AI agents and IoT builds, with live code.' },
  { to: '/stack',     title: 'Stack',              blurb: 'C#/.NET, React, Three.js and the architecture behind them.' },
  { to: '/lab',       title: 'Techno Science Lab', blurb: 'Algorithms, agentic AI, qubits and antimatter — interactive.' },
  { to: '/gallery',   title: 'Gallery',            blurb: 'Moments from the lab and life in Japan, season by season.' },
  { to: '/exploring', title: 'Exploring',          blurb: 'Curiosities, articles, travel chronicles and the visitor globe.' },
  { to: 'https://bhoneminthikedin.com', title: 'Vedin',   blurb: 'Vedic astrology platform — computed charts and readings.' },
  { to: '/sanctuary', title: 'Sanctuary',          blurb: 'An immersive 3D world of farewell memories.' },
  { to: '/github',    title: 'GitHub',             blurb: 'Open-source repositories and source code.' },
]

/** "/" — hero, selected work, short bio, then a directory into every dedicated page. */
export default function HomePage() {
  const { lang } = useLang()
  const { hash } = useLocation()
  const navigate = useNavigate()

  // Legacy single-page links (/#projects, /#quantum…) → their new pages.
  useEffect(() => {
    const target = LEGACY_ANCHORS[hash.slice(1)]
    if (target) navigate(target, { replace: true })
  }, [hash, navigate])

  return (
    <>
      <Gateway lang={lang} />
      <SelectedWork lang={lang} />
      <ProfileSummary lang={lang} />

      <section id="explore" className="home-section" aria-labelledby="explore-title">
        <div className="home-split">
          <h2 id="explore-title" className="section-title">Explore</h2>
          <ExploreIndex items={DESTINATIONS} />
        </div>
      </section>

      <GallerySection lang={lang} />
      <WalkingAgent lang={lang} />
      <DiscoveryPortal />
    </>
  )
}
