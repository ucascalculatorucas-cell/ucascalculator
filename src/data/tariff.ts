/**
 * The only place the site reads Tariff values from. Every number comes from
 * tariff-verified-v1.json: change that file, never a value in a page.
 */
import data from "./tariff-verified-v1.json" with { type: "json" };

export const TARIFF_META = data.meta;

/** e.g. "2027 entry (2026/27 cycle)". The one setting every page reads the year from. */
export const CURRENT_CYCLE = data.meta.tariffYear;
/** e.g. "2027" */
export const ENTRY_YEAR = CURRENT_CYCLE.slice(0, 4);
/** e.g. "2026/2027 Tariff tables" */
export const TARIFF_TABLES_NAME = `${Number(ENTRY_YEAR) - 1}/${ENTRY_YEAR} Tariff tables`;
export const OFFICIAL_TABLES_URL = data.meta.officialSource.url;
export const OFFICIAL_CALCULATOR_URL = data.sources.S1.url;

export type Grade = { grade: string; points: number };
export type Qualification = {
  id: string;
  name: string;
  category: string;
  sizeInALevels: string;
  grades: Grade[];
};

export const TARIFF_QUALIFICATIONS: Qualification[] = data.qualifications;
export const ACCESS = data.accessToHE;

export const ED = "btec-national-extended-diploma";
export const DIPLOMA = "btec-national-diploma";
export const FOUNDATION = "btec-national-foundation-diploma";
export const EXT_CERT = "btec-national-extended-certificate";
export const CERT = "btec-national-certificate";
export const T_PASS_HIGH = "Pass (C or above on the core)";
export const T_PASS_LOW = "Pass (D or E on the core)";

export function qualification(id: string): Qualification {
  const q = TARIFF_QUALIFICATIONS.find((x) => x.id === id);
  if (!q) throw new Error(`Unknown qualification: ${id}`);
  return q;
}

/** Points for one grade. Throws on an unknown grade so a typo fails the build. */
export function pts(id: string, grade: string): number {
  const g = qualification(id).grades.find((x) => x.grade === grade);
  if (!g) throw new Error(`Unknown grade: ${id} ${grade}`);
  return g.points;
}

/** Total for a string of A-Level (or other single letter) grades, e.g. "A*AB". */
export function sumGrades(grades: string, id = "a-level"): number {
  return (grades.match(/[A-Z]\*?/g) ?? []).reduce((sum, g) => sum + pts(id, g), 0);
}

/** "A* = 56, A = 48, ..." */
export function gradeList(id: string): string {
  return qualification(id)
    .grades.map((g) => `${g.grade} = ${g.points}`)
    .join(", ");
}

/** Looks up a stored Access to HE profile. Credits must be one of the published combinations. */
export function accessPoints(d: number, m: number, p: number): number {
  const row = ACCESS.profiles.find((x) => x.d === d && x.m === m && x.p === p);
  if (!row) throw new Error(`Unknown Access to HE profile: ${d}D ${m}M ${p}P`);
  return row.points;
}

export function accessLabel(row: { d: number; m: number; p: number }): string {
  return [
    row.d && `${row.d} Distinction`,
    row.m && `${row.m} Merit`,
    row.p && `${row.p} Pass`,
  ]
    .filter(Boolean)
    .join(", ");
}

/**
 * The most even set of `count` A-Level grades worth exactly `points`, e.g. (80, 2) is "BB".
 * Empty when there is none.
 */
export function aLevelSet(points: number, count: number): string {
  if (!Number.isInteger(count)) return "";
  const grades = qualification("a-level").grades;
  for (let i = 0; i < grades.length; i++) {
    for (let lower = 0; lower < count; lower++) {
      const set = [
        ...Array(count - lower).fill(grades[i]),
        ...Array(lower).fill(grades[Math.min(i + 1, grades.length - 1)]),
      ] as Grade[];
      if (set.reduce((sum, g) => sum + g.points, 0) === points) return set.map((g) => g.grade).join("");
    }
  }
  return "";
}

/** Common three A-Level profiles, lowest first, with the exact same total elsewhere. */
export const BENCHMARKS = [
  "EEE", "DDD", "CCC", "BCC", "BBC", "BBB", "ABB", "AAB", "AAA", "A*AA", "A*A*A", "A*A*A*",
].map((grades) => {
  const points = sumGrades(grades);
  const same = [
    ...qualification(ED).grades
      .filter((g) => g.points === points)
      .map((g) => `BTEC Extended Diploma ${g.grade}`),
    ...qualification("t-level").grades
      .filter((g) => g.points === points)
      .map((g) => `T Level ${g.grade}`),
  ];
  return { grades, label: `${grades} at A-Level`, points, same: same.join("; ") };
});

/** "same as AAA at A-Level" / "between BBC and BBB at A-Level", from the data. */
export function compareToALevels(points: number): string {
  const above = BENCHMARKS.find((b) => b.points >= points);
  if (!above) return `above ${BENCHMARKS[BENCHMARKS.length - 1].label}`;
  if (above.points === points) return `the same as ${above.label}`;
  const below = [...BENCHMARKS].reverse().find((b) => b.points < points);
  return below ? `between ${below.grades} and ${above.label}` : `below ${above.label}`;
}

const SHORT_NAMES: Record<string, string> = {
  "as-level": "AS",
  "scottish-higher": "Higher",
  "scottish-advanced-higher": "Advanced Higher",
  [EXT_CERT]: "BTEC Extended Certificate",
  [CERT]: "BTEC Certificate",
  "ib-higher-level": "IB HL",
  "ib-standard-level": "IB SL",
  epq: "EPQ",
};

/** The A-Level sized qualifications the guide pages compare with each other. */
export const A_LEVEL_SIZED = [
  "a-level", EXT_CERT, "ib-higher-level", "scottish-advanced-higher",
];

/** Single grades in `ids` worth exactly `points`, e.g. "A-Level A* / IB HL 7". */
export function sameValue(points: number, ids: string[]): string {
  return ids
    .flatMap((id) =>
      qualification(id)
        .grades.filter((g) => g.points === points)
        .map((g) => `${SHORT_NAMES[id] ?? qualification(id).name} ${g.grade}`)
    )
    .join(" / ");
}

/** One bar per distinct value across `ids`, highest first. */
export function valueBars(ids: string[]) {
  const values = [...new Set(ids.flatMap((id) => qualification(id).grades.map((g) => g.points)))];
  return values
    .sort((a, b) => b - a)
    .map((points) => ({ label: sameValue(points, ids), points }));
}

export type CountedItem = { qualKey: string; points: number; subject?: string };

/**
 * True when an entry must not be counted: the same subject is held at both AS and
 * A-Level, and the other entry is worth more (UCAS counts only the higher one).
 */
export function isExcluded(item: CountedItem, items: CountedItem[]): boolean {
  const subject = item.subject?.trim().toLowerCase();
  const other = { "a-level": "as-level", "as-level": "a-level" }[item.qualKey];
  if (!subject || !other) return false;
  return items.some(
    (x) =>
      x.qualKey === other &&
      x.subject?.trim().toLowerCase() === subject &&
      (x.points > item.points || (x.points === item.points && item.qualKey === "as-level"))
  );
}

export function totalPoints(items: CountedItem[]): number {
  return items.reduce((sum, i) => sum + (isExcluded(i, items) ? 0 : i.points), 0);
}
