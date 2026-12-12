"use client";

import { useState } from "react";

const fields = [
  { label: "Monthly subscription (USD)", initial: "299" },
  { label: "One-time development (USD)", initial: "7500" },
  { label: "Monthly running costs (USD)", initial: "50" },
  { label: "Comparison period (years)", initial: "5" },
];
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function DashboardCostCalculator() {
  const [values, setValues] = useState(fields.map(field => field.initial));
  const [monthly, development, running, years] = values.map(Number);
  const subscription = monthly * years * 12;
  const custom = development + running * years * 12;
  const valid = values.every(value => value.trim() && Number.isFinite(Number(value)) && Number(value) >= 0)
    && years > 0 && Number.isInteger(years) && Number.isFinite(subscription + custom);
  return (
    <section className="rounded-xl border p-5" aria-label="Illustrative dashboard cost calculator">
      <h3>Custom dashboard cost calculator</h3>
      <div className="my-4 grid gap-4 sm:grid-cols-2">
        {fields.map((field, i) => (
          <label className="grid gap-1" key={field.label}>{field.label}
            <input className="w-full rounded border bg-white p-2 text-black" type="number" min={i === 3 ? 1 : 0} step={i === 3 ? 1 : "any"} value={values[i]}
              onChange={event => setValues(values.map((value, index) => index === i ? event.target.value : value))} />
          </label>
        ))}
      </div>
      <div aria-live="polite">
        {valid ? <><p>Subscription total: {currency.format(subscription)}</p><p>Custom total: {currency.format(custom)}</p>
          <p><strong>{custom <= subscription ? "Potential savings" : "Additional custom cost"}: {currency.format(Math.abs(subscription - custom))}</strong></p>
          <figure className="mt-4 space-y-2"><figcaption>Relative total cost over the selected period</figcaption>
            {[["Subscription", subscription], ["Custom", custom]].map(([label, value]) => <div key={label}><span>{label}</span><div className="h-4 rounded bg-purple-100"><div className="h-full rounded bg-purple-800" style={{ width: (100 * (Number(value) / Math.max(subscription, custom, 1))) + "%" }} /></div></div>)}
          </figure></> : <p>Enter a non-negative amount in each cost field and a positive whole number of years.</p>}
      </div>
    </section>
  );
}
