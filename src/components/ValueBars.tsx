const COLORS = [
  "from-indigo-500 to-violet-600",
  "from-fuchsia-500 to-pink-600",
  "from-sky-500 to-blue-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-rose-500 to-red-600",
];

/** Bar chart of points values. Bars are scaled to the largest value given. */
export function ValueBars({ rows }: { rows: { label: string; points: number }[] }) {
  const max = Math.max(...rows.map((r) => r.points));
  return (
    <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <ul role="list" className="space-y-5">
        {rows.map((row, i) => (
          <li key={row.label}>
            <div className="mb-1.5 flex items-center justify-between gap-3 text-xs font-medium text-zinc-700 dark:text-zinc-200">
              <span>{row.label}</span>
              <span className="shrink-0 tabular-nums">{row.points} pts</span>
            </div>
            <div aria-hidden className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${COLORS[i % COLORS.length]}`}
                style={{ width: `${(row.points / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
