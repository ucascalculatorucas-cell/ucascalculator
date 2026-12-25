import { OFFICIAL_CALCULATOR_URL } from "@/data/tariff";

/** Shown under every points result and table. */
export function UniversitiesDecideNote() {
  return (
    <p className="mt-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
      Universities decide which qualifications they accept and how many points they count. Check the{" "}
      <a
        href={OFFICIAL_CALCULATOR_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-indigo-600 underline underline-offset-2 dark:text-indigo-400"
      >
        official UCAS Tariff calculator
      </a>
      .
    </p>
  );
}
