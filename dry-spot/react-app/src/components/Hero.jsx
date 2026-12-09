import { artFor } from '../lib/art'
import { MENU } from '../data/menu'

export default function Hero() {
  const seeMenu = () => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
  return (
    <section className="hero" id="home">
      <div>
        <h1>Dry Spot</h1>
        <p>Mushroom and gobi, tossed dry and served hot. Our chaat counter has been open since 2026.</p>
        <button className="pill solid" onClick={seeMenu}>See the menu</button>
      </div>
      <div className="scene">
        <div className="svgwrap" dangerouslySetInnerHTML={{ __html: artFor(MENU[4]) }} />
        <div className="logo"><img src="/logo.png" alt="Dry Spot logo, a green mushroom, since 2026" /></div>
      </div>
    </section>
  )
}
