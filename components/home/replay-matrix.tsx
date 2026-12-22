import { projects } from "@/lib/site-data";
import { cn } from "@/lib/utils";

/**
 * Walkcast has no recording, so its picture is its result: the published
 * regression table, read from the case study's own data so the two can never
 * disagree.
 */
const table = projects.find((p) => p.slug === "walkcast")?.deepDive?.results?.[0];

export function ReplayMatrix() {
  if (!table) return null;
  const [, ...agents] = table.columns;

  return (
    <div className="p-5 md:p-8">
      <table className="w-full border-collapse text-left text-body-sm">
        <caption className="pb-5 text-left text-body-md font-medium text-text-primary">
          Five recorded failures, replayed against three versions of one agent
        </caption>
        <thead>
          <tr className="text-text-muted">
            <th className="pb-2.5 font-normal" scope="col">Failure</th>
            {agents.map((agent) => (
              <th className="w-[21%] pb-2.5 pl-2 font-normal" key={agent} scope="col">{agent}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([fixture, ...results]) => (
            <tr className="border-t border-border-hairline" key={fixture}>
              <th className="py-2 pr-2 font-mono text-[12px] font-normal text-text-primary md:text-[13px]" scope="row">
                {fixture.replace(/ \(.*/, "")}
              </th>
              {results.map((result, column) => (
                <td className="py-1.5 pl-2" key={agents[column]}>
                  <span
                    className={cn(
                      "flex h-8 items-center rounded-md px-3 font-medium",
                      result === "pass" ? "bg-surface-container text-text-secondary" : "bg-signal text-[#2b0d05]",
                    )}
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
