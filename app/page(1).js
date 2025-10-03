
export default function Home() {
  return (
    <div>
      <section className="hero">
        <div>
          <h1>Mobile, Reliable, Phoenix‑Fast</h1>
          <p><em>Because First Impressions Don’t Happen Twice.</em> Deionized water for a spot‑free finish. Premium extractor, steamer, clay & one‑step polish.</p>
          <div style={{display:'flex', gap:12}}>
            <a href="/book" className="btn">Book Now</a>
            <a href="/services" className="btn secondary">See Packages</a>
          </div>
          <div className="tags" style={{marginTop:12}}>
            <span className="badge">2–3 hr turnarounds</span>
            <span className="badge">Pay in person</span>
            <span className="badge">SMS updates</span>
          </div>
        </div>
        <div className="card">
          <h2 className="section-title">Popular Packages</h2>
          <div className="grid">
            <div className="card">
              <h3>Quick Refresh</h3>
              <p>Exterior wash + light interior. From <b>$80</b>. 60–90 minutes.</p>
            </div>
            <div className="card">
              <h3>Complete Detail (Standard)</h3>
              <p>Clay + one‑step gloss + sealant + full interior. From <b>$180</b>. ~2–2.5 hrs.</p>
            </div>
            <div className="card">
              <h3>Ceramic Protection (1–2 yr)</h3>
              <p>Applied after prep. From <b>$300</b>.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <h2 className="section-title">Why Opia&apos;s</h2>
        <div className="grid">
          <div className="card"><b>Reliable pricing</b><p>No games for average‑condition vehicles. Heavy soil priced fairly on site.</p></div>
          <div className="card"><b>Fast & careful</b><p>Daily drivers back in 2–3 hours. Premium when you want show‑car vibes.</p></div>
          <div className="card"><b>Pro equipment</b><p>Extractor, steamer, high‑end pads, DI water pump for spot‑free results.</p></div>
        </div>
      </section>
    </div>
  );
}
