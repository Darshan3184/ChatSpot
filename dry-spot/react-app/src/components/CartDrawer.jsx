import { useState } from 'react'

export default function CartDrawer({ lines, total, count, onInc, onDec, onRemove, onClear, onClose, onOrder }) {
  const [name, setName] = useState('')
  const [done, setDone] = useState(null)

  const place = () => {
    setDone({ name: name.trim() || 'Guest', no: 'DS-' + Math.floor(1000 + Math.random() * 9000) })
    setName('')
    onOrder()
  }

  return (
    <aside id="cart" aria-label="Your cart">
      <header>
        <h2>Your order</h2>
        <button className="x" style={{ position: 'static' }} onClick={onClose} aria-label="Close cart">✕</button>
      </header>
      <div id="items">
        {!count && done ? (
          <div id="done">
            <h3>Thank you, {done.name}!</h3>
            <p>Order {done.no} is being tossed in the pan. We’ll call you when it’s ready.</p>
          </div>
        ) : count ? lines.map(l => (
          <div className="line" key={l.id}>
            <b>{l.n}</b><b>₹{l.p * l.q}</b>
            <span style={{ color: 'var(--muted)' }}>₹{l.p} each</span>
            <div className="qty">
              <button onClick={() => onDec(l.id)} aria-label="Less">−</button>
              {l.q}
              <button onClick={() => onInc(l.id)} aria-label="More">+</button>
              <button data-rm="1" onClick={() => onRemove(l.id)} aria-label={'Remove ' + l.n} title="Remove">✕</button>
            </div>
          </div>
        )) : (
          <div className="empty">Your cart is empty.<br />Pick something tasty from the menu.</div>
        )}
      </div>
      <div className="total"><span>Total</span><span>₹{total}</span></div>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name or table number" aria-label="Your name or table number" />
      <button className="pill big" id="clearCart" disabled={!count} onClick={onClear}>Clear cart</button>
      <button className="pill solid big" disabled={!count} onClick={place}>Place order</button>
    </aside>
  )
}
