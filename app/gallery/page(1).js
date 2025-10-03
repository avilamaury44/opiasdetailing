
export const metadata = { title: "Gallery — Opia's Detailing" };
export default function Gallery(){
  return (
    <div className="section">
      <h1>Results</h1>
      <p>Before/after shots coming soon. Book a slot and your ride might star here.</p>
      <div className="grid">
        <div className="card" style={{height:160}}/>
        <div className="card" style={{height:160}}/>
        <div className="card" style={{height:160}}/>
      </div>
    </div>
  );
}
