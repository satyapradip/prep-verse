import { ArrowRight, Database } from "lucide-react";
import PublicHeader from "../../../components/PublicHeader";
import { metadataFor } from "../../../lib/publicPages";
import { challengePath } from "../../../lib/share";
import Experiment from "./Experiment";
import { reportQuery } from "../../../lib/report";
export const metadata = metadataFor("guide");
export default function Guide() {
  return (
    <main className="guide">
      <PublicHeader />
      <article>
        <span className="row eyebrow">
          <Database size={16} />
          SQL · Aggregates
        </span>
        <h1>Why does a LEFT JOIN count one instead of zero?</h1>
        <p className="lead">
          <code>COUNT(*)</code> counts every joined row, including the one kept
          for an unmatched record. To count matches, use{" "}
          <code>COUNT(t.id)</code> with a non-null key from the right table.
        </p>
        <h2>Trace the rows first</h2>
        <p>
          We need a ticket count for each route. Cedar has two tickets and Pine
          has none. Start with routes on the left so Pine stays in the report.
        </p>
        <pre>
          <code>{reportQuery}</code>
        </pre>
        <Experiment />
        <h2>Common mistake</h2>
        <p>
          Counting a nullable field such as a passenger’s email misses tickets
          with no email address. Count the ticket ID instead. Group by the route
          ID as well as the name so two routes with the same name stay separate.
        </p>
        <aside>
          <strong>Revision note</strong>
          <p>
            Keep every left row. Count a non-null right key. Test one row with
            no matches.
          </p>
        </aside>
        <a className="cta" href={challengePath}>
          Practise SQL in the challenge <ArrowRight size={17} />
        </a>
      </article>
    </main>
  );
}
