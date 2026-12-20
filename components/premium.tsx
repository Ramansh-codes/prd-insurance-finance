import { useState } from "react";
import { ArrowRight } from "lucide-react";

// Illustrative only. Replace with approved insurer rates before quoting.
export function annualPremium(age: number, lakh: number) {
  return Math.round((3000 + 450 * lakh) * (1 + Math.max(0, age - 25) * 0.035));
}

export function Premium({ onSelect }: { onSelect: () => void }) {
  const [age, setAge] = useState(30);
  const [cover, setCover] = useState(5);
  const annual = annualPremium(age, cover);
  const money = (amount: number) =>
    "₹" + Math.round(amount).toLocaleString("en-IN");
  return (
    <section id="calculator">
      <div className="wrap split blockspace">
        <div>
          <b>Premium calculator</b>
          <h2>Health insurance for one adult</h2>
          <p>
            Adjust your age and cover to see how they affect the example
            premium.
          </p>
          <label>
            Age <strong>{age} years</strong>
            <input
              type="range"
              min="18"
              max="75"
              value={age}
              onChange={(e) => setAge(+e.target.value)}
            />
          </label>
          <label>
            Sum insured <strong>₹{cover} lakh</strong>
            <input
              type="range"
              min="1"
              max="50"
              value={cover}
              onChange={(e) => setCover(+e.target.value)}
            />
          </label>
        </div>
        <div className="estimate">
          Sample annual premium
          <output>{money(annual)}</output>
          About {money(annual / 12)} per month
          <p>
            For illustration only. These sample rates exclude taxes. An insurer
            will confirm the actual premium after reviewing your details.
          </p>
          <a className="cta" href="#contact" onClick={onSelect}>
            Ask about health cover <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
