import { projects } from "@/lib/site-data";
import { cn } from "@/lib/cn";

/**
 * Walkcast has no recording, so its picture is its result: the published
 * regression table, read from the case study's own data so the two can never
 * disagree. Cells land row by row, once.
 */
const table = projects.find((p) => p.slug === "walkcast")?.deepDive?.results?.[0];

export function ReplayMatrix() {
  if (!table) return null;
  const [, ...agents] = table.columns;

  return (
    <div className="bg-surface-container p-5 md:p-8">
      <table className="w-full border-collapse text-left font-body-sm text-body-sm">
        <caption className="pb-4 text-left font-medium text-text-primary">
          Five recorded failures, replayed against three versions of one agent
        </caption>
        <thead>
          <tr className="text-text-muted">
            <th className="pb-2 font-normal" scope="col">Failure</th>
            {agents.map((agent) => (
              <th className="w-[19%] pb-2 pl-2 font-normal" key={agent} scope="col">{agent}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([fixture, ...results], row) => (
            <tr className="border-t border-border-hairline" key={fixture}>
              <th className="py-2.5 pr-2 font-label-meta text-[12px] md:text-[13px] font-normal text-text-primary" scope="row">
                {fixture.replace(/ \(.*/, "")}
              </th>
              {results.map((result, column) => (
                <td className="py-1.5 pl-2" key={agents[column]}>
                  <span
                    className={cn(
                      "replay-cell block rounded-[3px] px-2 py-1 text-[13px] leading-5 font-medium",
                      result === "pass"
                        ? "bg-surface-card text-text-primary"
                        : "bg-signal text-[#0d0d0c]",
                    )}
                    style={{ animationDelay: `${row * 90 + column * 60}ms` }}
                  >
                    {result === "pass" ? "Pass" : "Fail"}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
