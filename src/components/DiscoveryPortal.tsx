import { ArrowUpRight } from 'lucide-react'

const PORTAL_URL = 'https://www.myothantnaing.com'
const PORTAL_IMG =
  'https://res.cloudinary.com/dhlhzmmtt/image/upload/f_auto,q_auto,c_limit,w_900/v1787551393/IMG_3878_copy_num8bp.jpg'

/** DiscoveryPortal — hand-off to the personal photo-journey site, myothantnaing.com. */
export default function DiscoveryPortal() {
  return (
    <section id="discovery-portal" className="home-section">
      <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer" className="portal-card">
        <div>
          <h2 className="section-title">A Journey of Discovery</h2>
          <p className="max-w-md text-lg leading-relaxed text-muted">
            My personal site: a visual story across technology, art and adventure, told in photographs.
          </p>
          <span className="text-link mt-7">Visit myothantnaing.com <ArrowUpRight size={16} aria-hidden /></span>
        </div>
        <img src={PORTAL_IMG} alt="" loading="lazy" decoding="async" />
      </a>
    </section>
  )
}
