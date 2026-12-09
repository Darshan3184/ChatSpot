import { useEffect, useRef, useState } from 'react'
import { picHtml } from '../lib/art'

export default function ItemModal({ item, photos, onClose, onAdd, onPhoto, onResetPhoto }) {
  const last = useRef(item)
  if (item) last.current = item
  const m = last.current
  const [q, setQ] = useState(1)
  useEffect(() => { if (item) setQ(1) }, [item])

  if (!m) return <div id="modal" role="dialog" aria-modal="true" aria-label="Item details" />
  return (
    <div id="modal" role="dialog" aria-modal="true" aria-label="Item details">
      <button className="x" aria-label="Close" onClick={onClose}>✕</button>
      <div className="art" dangerouslySetInnerHTML={{ __html: picHtml(m, photos) }} />
      <div className="body">
        <h2>{m.n}</h2>
        <p>{m.d}</p>
        <div className="row">
          <span className="price">₹{m.p}</span>
          <div className="qty">
            <button aria-label="Less" onClick={() => setQ(Math.max(1, q - 1))}>−</button>
            <b>{q}</b>
            <button aria-label="More" onClick={() => setQ(q + 1)}>+</button>
          </div>
        </div>
        <button className="pill solid big" style={{ marginTop: 16 }} onClick={() => { onAdd(m.id, q); onClose() }}>Add to cart</button>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
          <label className="pill" style={{ cursor: 'pointer' }}>
            📷 Use my photo
            <input type="file" accept="image/*" hidden onChange={e => e.target.files[0] && onPhoto(m.id, e.target.files[0])} />
          </label>
          <button className="pill" onClick={() => onResetPhoto(m.id)}>Use drawing</button>
        </div>
      </div>
    </div>
  )
}
