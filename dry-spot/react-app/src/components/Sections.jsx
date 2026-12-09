export function About() {
  return (
    <section className="info-sec alt" id="about">
      <div className="wrap">
        <h2>About Dry Spot</h2>
        <p>We cook mushrooms and cauliflower the dry way: hot pan, little oil, big flavour. Every starter is tossed to order, and the biryani is layered fresh.</p>
        <div className="facts">
          <div><b>Tossed to order</b><span>Nothing sits under a lamp.</span></div>
          <div><b>Mushroom first</b><span>Five of our seven dishes are built around mushrooms.</span></div>
          <div><b>Open since 2026</b><span>A new spot with a short, honest menu.</span></div>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="info-sec alt" id="contact">
      <div className="wrap">
        <h2>Visit us</h2>
        <p>Order here, or come to the counter. Replace the details below with your own.</p>
        <div className="facts">
          <div><b>Find us</b><span>[Your address]</span></div>
          <div><b>Call to order</b><span>[Your phone number]</span></div>
          <div><b>Opening hours</b><span>[Your opening hours]</span></div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return <footer>Dry Spot, since 2026. Fresh, dry and full of flavour.</footer>
}
