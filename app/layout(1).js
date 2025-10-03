
import './globals.css';

export const metadata = {
  title: "Opia's Detailing — Phoenix Mobile Detailing",
  description: "Reliable mobile detailing in Phoenix. Book online, upload photos, pay in person. Because First Impressions Don’t Happen Twice.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <div className="container">
            <nav>
              <div className="brand">
                <img src="/logo.svg" alt="Opia's" width={32} height={32}/>
                <span>Opia&apos;s Detailing</span>
              </div>
              <div className="links">
                <a href="/">Home</a>
                <a href="/services">Services</a>
                <a href="/book" className="btn">Book Now</a>
                <a href="/fleet">Fleet</a>
                <a href="/gallery">Gallery</a>
                <a href="/reviews">Reviews</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
              </div>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer>
          <div className="container inner">
            <div>© {new Date().getFullYear()} Opia&apos;s Detailing</div>
            <div><small className="mono">Phoenix, AZ • Mobile • DI Water • Insured</small></div>
          </div>
        </footer>
      </body>
    </html>
  );
}
