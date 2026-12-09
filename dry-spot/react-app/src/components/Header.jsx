const LINKS = [['home', 'Home'], ['menu', 'Menu'], ['bill', 'Bill'], ['about', 'About'], ['contact', 'Contact']]

export default function Header({ active, count, onCart, navOpen, setNavOpen, badgeRef }) {
  const toggleTheme = () => {
    const root = document.documentElement
    const dark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme:dark)').matches
    root.dataset.theme = dark ? 'light' : 'dark'
  }
  return (
    <header>
      <div className="brand"><img src="/logo.png" alt="" />DRY SPOT</div>
      <nav className={'nav' + (navOpen ? ' open' : '')} id="nav" aria-label="Main menu">
        {LINKS.map(([id, text]) => (
          <a key={id} href={'#' + id} className={active === id ? 'on' : ''} onClick={() => setNavOpen(false)}>{text}</a>
        ))}
      </nav>
      <div className="hbtns">
        <button className="pill" id="burger" aria-label="Menu" aria-expanded={navOpen} onClick={() => setNavOpen(!navOpen)}>☰</button>
        <button className="pill" onClick={toggleTheme} aria-label="Toggle dark mode">◐</button>
        <button className="pill solid" id="cartBtn" onClick={onCart}>Cart <span id="badge" ref={badgeRef}>{count}</span></button>
      </div>
    </header>
  )
}
