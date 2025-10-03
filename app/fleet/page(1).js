
export const metadata = { title: "Fleet & Company Plans — Opia's Detailing" };
export default function Fleet(){
  return (
    <div className="section">
      <h1>Fleet & Company Plans</h1>
      <p>Keep your trucks on brand — clean, protected, on schedule.</p>
      <ul className="card">
        <li>Wash & Interior Lite: <b>$35/vehicle</b> (5–10 vehicles) • <b>$30</b> (10+)</li>
        <li>Wash + Spray Sealant + Interior Lite: <b>$45–$55/vehicle</b></li>
        <li>Deep Interior Rotation every 4–6 weeks</li>
      </ul>
      <p><a className="btn" href="/contact">Request Fleet Quote</a></p>
    </div>
  );
}
