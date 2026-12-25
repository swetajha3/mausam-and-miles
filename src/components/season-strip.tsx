const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

/** A year at a glance, with the best months to travel filled in. */
export function SeasonStrip({
  bestMonths,
  label,
}: {
  bestMonths: number[];
  label: string;
}) {
  return (
    <div>
      <p className="font-medium">Best from {label}</p>
      <ol aria-hidden="true" className="mt-2 grid max-w-md grid-cols-12 gap-0.5">
        {MONTHS.map((month, index) => (
          <li
            key={index}
            className={`grid h-8 place-items-center text-base ${
              bestMonths.includes(index + 1)
                ? "bg-marigold font-semibold text-ink"
                : "bg-lotus text-ink-soft"
            }`}
          >
            {month}
          </li>
        ))}
      </ol>
    </div>
  );
}
