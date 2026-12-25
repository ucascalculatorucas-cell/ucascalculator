import {
  ACCESS,
  accessLabel,
  BENCHMARKS,
  compareToALevels,
  TARIFF_QUALIFICATIONS,
} from "@/data/tariff";

export type GradeOption = { value: string; label: string; points: number };

export type QualificationOption = {
  key: string;
  name: string;
  grades: GradeOption[];
};

/** Every qualification on the site: the verified JSON plus its Access to HE table. */
export const QUALIFICATION_LIST: QualificationOption[] = [
  ...TARIFF_QUALIFICATIONS.map((q) => ({
    key: q.id,
    name: q.name,
    grades: q.grades.map((g) => ({ value: g.grade, label: g.grade, points: g.points })),
  })),
  {
    key: ACCESS.id,
    name: ACCESS.name,
    grades: [...ACCESS.profiles].reverse().map((p) => ({
      value: `${p.d}-${p.m}-${p.p}`,
      label: accessLabel(p),
      points: p.points,
    })),
  },
];

export const QUALIFICATIONS: Record<string, QualificationOption> = Object.fromEntries(
  QUALIFICATION_LIST.map((q) => [q.key, q])
);

export type AddedQualification = {
  id: string;
  qualKey: string;
  gradeValue: string;
  gradeLabel: string;
  points: number;
  subject?: string;
};

export function interpretPoints(total: number): string {
  return `${total} UCAS points is ${compareToALevels(total)}.`;
}

/** How far the total is from the next common set of A-Level grades. */
export function nextBenchmarkHint(total: number): string {
  const next = BENCHMARKS.find((b) => b.points > total);
  if (!next) return `You have reached ${BENCHMARKS[BENCHMARKS.length - 1].label}.`;
  return `${next.label} is ${next.points} points: ${next.points - total} more to go.`;
}
