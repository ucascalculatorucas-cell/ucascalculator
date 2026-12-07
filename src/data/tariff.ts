/**
 * Single source of truth for UCAS Tariff points.
 *
 * Authority: UCAS (ucas.com) only.
 * Sources:
 * - https://www.ucas.com/applying/before-you-apply/what-and-where-to-study/entry-requirements/ucas-tariff-points
 * - https://www.ucas.com/sites/default/files/new-tariff-tables.pdf
 * - UCAS Tariff points spreadsheet (ucas.com/media/150501)
 *
 * lastVerified: 2026-12-06
 */

export const TARIFF_META = {
  lastVerified: "2026-12-06",
  sourceUrl:
    "https://www.ucas.com/applying/before-you-apply/what-and-where-to-study/entry-requirements/ucas-tariff-points",
  tablesPdfUrl: "https://www.ucas.com/sites/default/files/new-tariff-tables.pdf",
  cycleNote: "2017-reform Tariff scale (still used for 2025–2027 entry)",
} as const;

export type GradePoints = Record<string, number>;
export type UnitGrade = "D*" | "D" | "M" | "P";

/** A-Level-sized vocational unit (BTEC Ext Cert / Subsidiary / OCR Intro). */
export const BTEC_UNIT: GradePoints = {
  "D*": 56,
  D: 48,
  M: 32,
  P: 16,
};

/** Half A-Level-sized BTEC Certificate. */
export const BTEC_HALF_UNIT: GradePoints = {
  "D*": 28,
  D: 24,
  M: 16,
  P: 8,
};

/** Foundation Diploma / 540 Diploma overall grades (size band ~3+3 / 4+2). */
export const BTEC_FOUNDATION: GradePoints = {
  "D*": 84,
  D: 72,
  M: 48,
  P: 24,
};

/** Parse D-star / D / M / P tokens left-to-right (match D* before D). */
export function parseBtecCombo(combo: string): UnitGrade[] {
  const out: UnitGrade[] = [];
  let i = 0;
  const s = combo.trim().toUpperCase().replace(/\s+/g, "");
  while (i < s.length) {
    if (s[i] === "D" && s[i + 1] === "*") {
      out.push("D*");
      i += 2;
    } else if (s[i] === "D" || s[i] === "M" || s[i] === "P") {
      out.push(s[i] as UnitGrade);
      i += 1;
    } else {
      throw new Error(`Cannot parse BTEC combo "${combo}" at index ${i}`);
    }
  }
  return out;
}

/** Sum per-unit points for a combo string such as "DDM" or "D*D*D". */
export function btecComboPoints(
  combo: string,
  unit: GradePoints = BTEC_UNIT
): number {
  return parseBtecCombo(combo).reduce((sum, g) => {
    const pts = unit[g];
    if (pts === undefined) {
      throw new Error(`Unknown BTEC unit grade "${g}" in combo "${combo}"`);
    }
    return sum + pts;
  }, 0);
}

function comboTable(combos: readonly string[], unit: GradePoints = BTEC_UNIT): GradePoints {
  const table: GradePoints = {};
  for (const c of combos) table[c] = btecComboPoints(c, unit);
  return table;
}

export const BTEC_EXTENDED_COMBOS = [
  "D*D*D*",
  "D*D*D",
  "D*DD",
  "DDD",
  "DDM",
  "DMM",
  "MMM",
  "MMP",
  "MPP",
  "PPP",
] as const;

export const BTEC_DIPLOMA_COMBOS = [
  "D*D*",
  "D*D",
  "DD",
  "DM",
  "MM",
  "MP",
  "PP",
] as const;

/** Official QCF 90-Credit Diploma — published totals (not 1.5× unit arithmetic). */
export const BTEC_90CREDIT: GradePoints = {
  "D*D*": 84,
  "D*D": 78,
  DD: 72,
  DM: 60,
  MM: 48,
  MP: 36,
  PP: 24,
};

export const BTEC_EXTENDED = comboTable(BTEC_EXTENDED_COMBOS);
export const BTEC_DIPLOMA = comboTable(BTEC_DIPLOMA_COMBOS);
export const BTEC_SUBSIDIARY = { ...BTEC_UNIT };
export const BTEC_CERTIFICATE = { ...BTEC_HALF_UNIT };
export const BTEC_FOUNDATION_DIPLOMA = { ...BTEC_FOUNDATION };
export const BTEC_540_DIPLOMA = { ...BTEC_FOUNDATION };

export const OCR_INTRO = { ...BTEC_UNIT };
export const OCR_DIPLOMA = comboTable(BTEC_DIPLOMA_COMBOS);
export const OCR_EXTENDED = comboTable(BTEC_EXTENDED_COMBOS);

export const A_LEVEL: GradePoints = {
  "A*": 56,
  A: 48,
  B: 40,
  C: 32,
  D: 24,
  E: 16,
};

export const AS_LEVEL: GradePoints = {
  A: 20,
  B: 16,
  C: 12,
  D: 10,
  E: 6,
};

export const EPQ: GradePoints = {
  "A*": 28,
  A: 24,
  B: 20,
  C: 16,
  D: 12,
  E: 8,
};

export const IB_HL: GradePoints = {
  "7": 56,
  "6": 48,
  "5": 32,
  "4": 24,
  "3": 12,
  "2": 0,
  "1": 0,
};

export const IB_SL: GradePoints = {
  "7": 28,
  "6": 24,
  "5": 16,
  "4": 12,
  "3": 6,
  "2": 0,
  "1": 0,
};

/** Individually certificated EE / TOK (not the old 0–3 diploma bonus). */
export const IB_EE_TOK: GradePoints = {
  A: 12,
  B: 10,
  C: 8,
  D: 6,
  E: 4,
};

export const SCOTTISH_HIGHER: GradePoints = {
  A: 33,
  B: 27,
  C: 21,
  D: 15,
};

export const SCOTTISH_ADVANCED_HIGHER: GradePoints = {
  A: 56,
  B: 48,
  C: 40,
  D: 32,
};

export const T_LEVEL: GradePoints = {
  "Distinction*": 168,
  Distinction: 144,
  Merit: 120,
  "Pass (C or above)": 96,
  "Pass (below C)": 72,
};

export const T_LEVEL_CORE: GradePoints = {
  "Distinction*": 84,
  Distinction: 72,
  Merit: 60,
  "Pass (C or above)": 48,
  "Pass (below C)": 36,
  Unclassified: 0,
};

export const CORE_MATHS: GradePoints = { ...AS_LEVEL };

export const A_LEVEL_DOUBLE: GradePoints = {
  "A*A*": 112,
  "A*A": 104,
  AA: 96,
  AB: 88,
  BB: 80,
  BC: 72,
  CC: 64,
  CD: 56,
  DD: 48,
  DE: 40,
  EE: 32,
};

/** Official UCAS “A level with AS (additional)” combined awards. */
export const A_LEVEL_WITH_AS: GradePoints = {
  "A*A*": 80,
  "A*A": 76,
  AA: 68,
  AB: 64,
  BB: 56,
  BC: 52,
  CC: 44,
  CD: 42,
  DD: 34,
  DE: 30,
  EE: 22,
};

export const AS_LEVEL_DOUBLE: GradePoints = {
  AA: 40,
  AB: 36,
  BB: 32,
  BC: 28,
  CC: 24,
  CD: 22,
  DD: 20,
  DE: 16,
  EE: 12,
};

export const PRE_U_PRINCIPAL: GradePoints = {
  D1: 56,
  D2: 56,
  D3: 52,
  M1: 44,
  M2: 40,
  M3: 36,
  P1: 28,
  P2: 24,
  P3: 20,
};

export const PRE_U_SHORT: GradePoints = {
  D1: 28,
  D2: 28,
  D3: 24,
  M1: 22,
  M2: 20,
  M3: 16,
  P1: 12,
  P2: 10,
  P3: 6,
};

/** WJEC Advanced Skills Challenge Certificate (Welsh Baccalaureate). */
export const WELSH_BACC_SKILLS: GradePoints = {
  "A*": 56,
  A: 48,
  B: 40,
  C: 32,
  D: 24,
  E: 16,
};

/**
 * Common Access to HE 45-credit profiles from the official UCAS matrix
 * (Distinction / Merit / Pass credit counts → Tariff points).
 */
export const ACCESS_TO_HE: GradePoints = {
  "45D": 144, // 45 / 0 / 0
  "30D15M": 128, // 30 / 15 / 0
  "24D21M": 122, // 24 / 21 / 0
  "15D30M": 112, // 15 / 30 / 0
  "45M": 96, // 0 / 45 / 0
  "30M15P": 80, // 0 / 30 / 15
  "15M30P": 64, // 0 / 15 / 30
  "45P": 48, // 0 / 0 / 45
};

export function pointsOf(table: GradePoints, grade: string): number {
  const v = table[grade];
  if (v === undefined) throw new Error(`Unknown grade "${grade}"`);
  return v;
}

/** Build calculator GradeOption[] from a grade→points map (preserves key order). */
export function toGradeOptions(
  table: GradePoints,
  valueMap?: Record<string, string>
): { label: string; value: string; points: number }[] {
  return Object.entries(table).map(([label, points]) => ({
    label,
    value: valueMap?.[label] ?? slugGrade(label),
    points,
  }));
}

function slugGrade(label: string): string {
  return label
    .toLowerCase()
    .replace(/\*/g, "star")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
