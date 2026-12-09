import { useEffect, useMemo, useRef, useState } from 'react'
import { MENU } from './data/menu'
import { useLocal } from './lib/useLocal'
import Header from './components/Header'
import Hero from './components/Hero'
import Menu from './components/Menu'
import ItemModal from './components/ItemModal'
import CartDrawer from './components/CartDrawer'
import Billing from './components/Billing'
import { About, Contact, Footer } from './components/Sections'

const reduceMotion = () => matchMedia('(prefers-reduced-motion:reduce)').matches

export default function App() {
  const [cart, setCart] = useLocal('dryspot-cart', {})
  const [photos, setPhotos] = useLocal('dryspot-photos', {})
  const [upi, setUpi] = useLocal('dryspot-upi', '')
  const [filter, setFilter] = useState('All')
  const [cartOpen, setCartOpen] = useState(false)
  const [item, setItem] = useState(null)
  const [navOpen, setNavOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [cust, setCust] = useState('')
  const [bill, setBill] = useState(null)
  const [notice, setNotice] = useState('')
  const [pm, setPmState] = useState('Cash')
  const [recv, setRecv] = useState('')
  const badgeRef = useRef(null)

  const lines = useMemo(() => MENU.filter(m => cart[m.id] > 0).map(m => ({ ...m, q: cart[m.id] })), [cart])
  const total = lines.reduce((a, l) => a + l.p * l.q, 0)
  const count = lines.reduce((a, l) => a + l.q, 0)

  // Body classes drive the "page moves" animation in styles.css
  useEffect(() => { document.body.classList.toggle('cart-open', cartOpen) }, [cartOpen])
  useEffect(() => { document.body.classList.toggle('modal-open', !!item) }, [item])
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') { setCartOpen(false); setItem(null) } }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => {
    const io = new IntersectionObserver(
      es => es.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ;['home', 'menu', 'bill', 'about', 'contact'].forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  useEffect(() => { if (count) setNotice('') }, [count])

  const bump = () => {
    if (reduceMotion()) return
    badgeRef.current?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.7)' }, { transform: 'scale(1)' }], { duration: 400 })
    document.getElementById('page')?.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-7px)' }, { transform: 'translateY(0)' }], { duration: 380, easing: 'ease-out' })
  }

  const change = (id, d) => {
    setCart(c => {
      const n = Math.max(0, (c[id] || 0) + d)
      const next = { ...c, [id]: n }
      if (!n) delete next[id]
      return next
    })
    setBill(null)
    if (d > 0) bump()
  }
  const add = (id, q = 1) => change(id, q)
  const remove = id => { setCart(c => { const n = { ...c }; delete n[id]; return n }); setBill(null) }
  const clear = () => { setCart({}); setBill(null) }

  const setPm = x => { setPmState(x); setBill(null) }
  const generate = () => {
    if (!count) { setNotice('Add items first'); return }
    setBill({ no: 'DS-' + Math.floor(1000 + Math.random() * 9000), at: new Date().toLocaleString() })
  }
  const newBill = () => { clear(); setCust(''); setRecv(''); setNotice('') }

  const setPhoto = (id, file) => {
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        const k = Math.min(1, 720 / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * k)
        canvas.height = Math.round(img.height * k)
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
        setPhotos(p => ({ ...p, [id]: canvas.toDataURL('image/jpeg', 0.82) }))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  }
  const resetPhoto = id => setPhotos(p => { const n = { ...p }; delete n[id]; return n })

  return (
    <>
      <div id="page">
        <Header active={active} count={count} onCart={() => setCartOpen(true)} navOpen={navOpen} setNavOpen={setNavOpen} badgeRef={badgeRef} />
        <Hero />
        <Menu filter={filter} setFilter={setFilter} photos={photos} onOpen={setItem} onAdd={id => add(id)} />
        <Billing
          cart={cart} lines={lines} total={total} onChange={change}
          cust={cust} setCust={setCust} bill={bill} notice={notice}
          onGenerate={generate} onNew={newBill}
          pm={pm} setPm={setPm} upi={upi} setUpi={setUpi} recv={recv} setRecv={setRecv}
        />
        <About />
        <Contact />
        <Footer />
      </div>

      <div className="scrim" onClick={() => { setCartOpen(false); setItem(null) }} />
      <CartDrawer
        lines={lines} total={total} count={count}
        onInc={id => change(id, 1)} onDec={id => change(id, -1)} onRemove={remove} onClear={clear}
        onClose={() => setCartOpen(false)} onOrder={() => { setCart({}); setBill(null) }}
      />
      <ItemModal item={item} photos={photos} onClose={() => setItem(null)} onAdd={add} onPhoto={setPhoto} onResetPhoto={resetPhoto} />
    </>
  )
}
