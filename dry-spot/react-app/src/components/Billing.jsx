import { QRCodeSVG } from 'qrcode.react'
import { MENU } from '../data/menu'

export default function Billing({
  cart, lines, total, onChange, cust, setCust, bill, notice, onGenerate, onNew,
  pm, setPm, upi, setUpi, recv, setRecv,
}) {
  const received = pm === 'Cash' ? Number(recv) || 0 : 0
  let payLine = 'Payment: ' + pm
  if (received) {
    payLine += received >= total
      ? ` · Received ₹${received} · Change ₹${received - total}`
      : ` · Received ₹${received} · Balance ₹${total - received}`
  }
  if (pm === 'UPI' && upi) payLine += ' · ' + upi
  payLine += ' · ' + (bill ? (received && received < total ? 'BALANCE DUE' : 'PAID') : 'Pending')

  // The amount is built into the QR code, so the customer cannot pay a wrong amount.
  const upiUrl = `upi://pay?pa=${encodeURIComponent(upi)}&pn=Dry%20Spot&am=${total}.00&cu=INR&tn=${encodeURIComponent('Bill ' + (bill ? bill.no : 'Dry Spot'))}`

  return (
    <section className="info-sec" id="bill">
      <div className="wrap">
        <h2>Make a bill</h2>
        <p>Add items, type the customer’s name, then generate the bill.</p>
        <div className="billgrid">
          <div className="bpick">
            <label htmlFor="cust"><b>Customer name</b></label>
            <input id="cust" placeholder="e.g. Ravi Kumar" autoComplete="off" value={cust} onChange={e => setCust(e.target.value)} />
            <div id="quick">
              {MENU.map(m => (
                <div className="qrow" key={m.id}>
                  <span>{m.n}<small>₹{m.p}</small></span>
                  <div className="qty">
                    <button aria-label={'Less ' + m.n} onClick={() => onChange(m.id, -1)}>−</button>
                    <b>{cart[m.id] || 0}</b>
                    <button aria-label={'Add ' + m.n} onClick={() => onChange(m.id, 1)}>+</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="pay">
              <b>Payment method</b>
              <div className="paym" role="group" aria-label="Payment method">
                {['Cash', 'UPI', 'Card'].map(x => (
                  <button key={x} className="pm" aria-pressed={pm === x} onClick={() => setPm(x)}>{x}</button>
                ))}
              </div>
              {pm === 'Cash' && (<>
                <label htmlFor="recv">Amount received (₹)</label>
                <input id="recv" type="number" min="0" inputMode="numeric" placeholder="e.g. 500" value={recv} onChange={e => setRecv(e.target.value)} />
              </>)}
              {pm === 'UPI' && (<>
                <label htmlFor="upi">Your UPI ID</label>
                <input id="upi" value={upi} onChange={e => setUpi(e.target.value.trim())} placeholder="yourname@bank" autoComplete="off" />
                <small>The customer scans the QR on the bill with any UPI app. Check your phone for the payment before you generate the bill.</small>
              </>)}
              {pm === 'Card' && <small>Take the payment on your card machine, then generate the bill.</small>}
            </div>
          </div>

          <div className="sheet" id="billsheet">
            <div className="sh-h"><b>DRY SPOT</b><span>{bill ? 'Bill ' + bill.no : notice || 'Draft bill'}</span></div>
            <div className="sh-m">Customer: <b>{cust.trim() || '–'}</b><br /><span>{bill ? bill.at : 'Not generated yet'}</span></div>
            <table>
              <thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
              <tbody>
                {lines.length ? lines.map(l => (
                  <tr key={l.id}><td>{l.n}</td><td>{l.q}</td><td>₹{l.p}</td><td>₹{l.p * l.q}</td></tr>
                )) : <tr><td colSpan="4" style={{ color: 'var(--muted)' }}>No items yet.</td></tr>}
              </tbody>
            </table>
            <div className="sh-t"><span>Total</span><b>₹{total}</b></div>
            <div className="sh-p">{payLine}</div>
            <div className="bqr" hidden={pm !== 'UPI'}>
              {!upi || total <= 0 ? (
                <span className="qnote">{!upi ? 'Enter your UPI ID to show the payment QR code on the bill.' : 'Add items to show the payment QR code.'}</span>
              ) : (<>
                <div className="qrbox"><QRCodeSVG value={upiUrl} size={150} /></div>
                <div className="qrtxt"><b>Scan to pay ₹{total}</b><span>The amount is already filled in. Scan, check ₹{total} and pay.</span></div>
              </>)}
            </div>
            <div className="sh-a">
              <button className="pill solid" onClick={onGenerate}>Generate bill</button>
              <button className="pill" onClick={() => window.print()}>Print</button>
              <button className="pill" onClick={onNew}>New bill</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
