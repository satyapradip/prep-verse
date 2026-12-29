"use client";
import { useState } from "react";
import { Printer } from "lucide-react";
export default function Experiment() {
  const [count, setCount] = useState(0);
  return (
    <section className="experiment">
      <noscript>
        <style>{".experiment .exampleTools { display:none }"}</style>
      </noscript>
      <div className="between exampleTools">
        <label>
          Tickets on Pine{" "}
          <select
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
          >
            {[0, 1, 2, 3].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <button className="row" onClick={() => window.print()}>
          <Printer size={16} />
          Print note
        </button>
      </div>
      <div className="tables">
        <table>
          <caption>Before grouping</caption>
          <thead>
            <tr>
              <th>Route</th>
              <th>Ticket ID</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cedar</td>
              <td>41</td>
            </tr>
            <tr>
              <td>Cedar</td>
              <td>42</td>
            </tr>
            {Array.from({ length: Math.max(1, count) }, (_, i) => (
              <tr key={i}>
                <td>Pine</td>
                <td>{count ? 51 + i : "NULL"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <table>
          <caption>After grouping</caption>
          <thead>
            <tr>
              <th>Route</th>
              <th>Joined rows</th>
              <th>Tickets</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cedar</td>
              <td>2</td>
              <td>2</td>
            </tr>
            <tr>
              <td>Pine</td>
              <td>{Math.max(count, 1)}</td>
              <td>{count}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p aria-live="polite">
        {count === 0
          ? "Pine contributes one row with a NULL ticket ID. COUNT(*) returns 1 and COUNT(t.id) returns 0."
          : "Every Pine row now has a ticket ID. Both counts return " +
            count +
            "."}
      </p>
    </section>
  );
}
