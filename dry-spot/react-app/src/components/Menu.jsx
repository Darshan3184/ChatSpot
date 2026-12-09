import { MENU } from '../data/menu'
import { picHtml } from '../lib/art'

export default function Menu({ filter, setFilter, photos, onOpen, onAdd }) {
  const list = MENU.filter(m => filter === 'All' || m.cat === filter)
  return (
    <main id="menu">
      <div className="tabs" role="group" aria-label="Menu filter">
        {['All', 'Starters', 'Biryani'].map(f => (
          <button key={f} className="tab" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="grid">
        {list.map(m => (
          <div className="card" key={m.id}>
            <button
              className="art"
              style={{ border: 0, borderBottom: '2px solid var(--ink)', cursor: 'pointer' }}
              aria-label={'View ' + m.n}
              onClick={() => onOpen(m)}
              dangerouslySetInnerHTML={{ __html: picHtml(m, photos) }}
            />
            <div className="info">
              <h3>{m.n}</h3>
              <p>{m.d}</p>
              <div className="row">
                <span className="price">₹{m.p}</span>
                <button className="add" aria-label={'Add ' + m.n + ' to cart'} onClick={() => onAdd(m.id)}>+</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
