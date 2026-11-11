import { formatArea, formatKes } from "@/lib/format";
import { STATUS_LABELS } from "@/lib/listings/labels";
import type { Plot } from "@/lib/listings/types";
import { ListingBadge } from "./listing-badge";

// The wrapper scrolls sideways on narrow screens, so the page itself never does.
export function PlotsTable({ plots }: { plots: Plot[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full min-w-[32rem] text-left text-sm">
        <caption className="sr-only">Plots in this development</caption>
        <thead className="bg-muted text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">Plot</th>
            <th scope="col" className="px-4 py-3 font-medium">Size</th>
            <th scope="col" className="px-4 py-3 font-medium">Price</th>
            <th scope="col" className="px-4 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {plots.map((plot) => (
            <tr key={plot.id}>
              <th scope="row" className="px-4 py-3 font-medium text-foreground">{plot.plotNumber}</th>
              <td className="px-4 py-3 text-foreground">{formatArea(plot.sizeAcres)}</td>
              <td className="px-4 py-3 text-foreground">{formatKes(plot.priceKes)}</td>
              <td className="px-4 py-3">
                <ListingBadge tone={plot.status}>{STATUS_LABELS[plot.status]}</ListingBadge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
