
export const metadata = { title: "Services & Pricing — Opia's Detailing" };

const sizes = ["C (Coupe/Sedan)", "M (Small SUV/Truck)", "L (3-row/Full-size)"];

const packages = [
  {
    name: "Quick Refresh (Exterior + Light Interior)",
    prices: ["$80", "$95", "$110"],
    includes: [
      "Hand wash, wheels & tires, dry",
      "Interior vacuum & wipe",
      "Glass cleaned"
    ],
    duration: "60–90 min"
  },
  {
    name: "Interior Refresh Only",
    prices: ["$85", "$100", "$120"],
    includes: [
      "Vacuum, wipe plastics/vents",
      "Light stain spot + light steam",
      "Interior glass"
    ],
    duration: "60–90 min"
  },
  {
    name: "Complete Detail (Standard)",
    prices: ["$180", "$220", "$260"],
    includes: [
      "Decon wash + light clay",
      "One‑step gloss polish",
      "6–9 month sealant",
      "Full interior (targeted extraction)",
      "Door jambs & fuel door"
    ],
    duration: "~2–2.5 hrs"
  },
  {
    name: "Full Interior + Full Exterior (Mid‑Premium)",
    prices: ["$240", "$290", "$340"],
    includes: [
      "Everything in Complete Detail",
      "Deeper extraction/steam",
      "Leather clean & condition",
      "More thorough one‑step",
      "Trim protect"
    ],
    duration: "2.5–3.5 hrs"
  },
  {
    name: "Ceramic Protection (1–2 yr)",
    prices: ["$300", "$360", "$420"],
    includes: [
      "Applied after exterior prep",
      "Paint + glass + wheel faces"
    ],
    duration: "Add-on time varies"
  },
  {
    name: "Paint Correction / Show‑Car Grade",
    prices: ["$400", "$520", "$650"],
    includes: [
      "Multi‑step correction",
      "Full interior + full exterior",
      "Ceramic included"
    ],
    duration: "Quote after inspection"
  }
];

export default function Services() {
  return (
    <div className="section">
      <h1>Services & Pricing</h1>
      <p><b>Sizes:</b> {sizes.join(" • ")}</p>
      <table className="size-table">
        <thead>
          <tr>
            <th>Package</th><th>C</th><th>M</th><th>L</th><th>What’s included</th><th>Time</th>
          </tr>
        </thead>
        <tbody>
          {packages.map(p => (
            <tr key={p.name}>
              <td><b>{p.name}</b></td>
              <td>{p.prices[0]}</td>
              <td>{p.prices[1]}</td>
              <td>{p.prices[2]}</td>
              <td><ul>{p.includes.map(i => <li key={i}>{i}</li>)}</ul></td>
              <td>{p.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="note" style={{marginTop:16}}>
        Heavy soil/pet hair/odor/trash fees: +25–50% after on‑site inspection. Travel surcharge may apply for distant zones.
      </div>
      <p style={{marginTop:16}}>
        Ready to roll? <a className="btn" href="/book">Book Now</a>
      </p>
    </div>
  );
}
