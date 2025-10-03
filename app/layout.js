
import '../styles/globals.css';

export const metadata = {
  title: "Opia's Detailing — Phoenix Mobile Detailing",
  description: "Reliable mobile detailing in Phoenix. Book online, upload photos, pay in person.",
};

export default function RootLayout({ children }){
  return (
    <html lang="en">
      <body>
        <header>
          <nav style={{padding: '12px', background: '#fff', borderBottom: '1px solid #eee'}}>
            <a href="/">Opia&apos;s Detailing</a> | 
            <a href="/services"> Services</a> | 
            <a href="/book"> Book</a>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
