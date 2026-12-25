/**
 * Runs before every build (see "build" in package.json). Any failure stops the build.
 * 1. Checks the values in tariff-verified-v1.json against the agreed list below.
 * 2. Checks that no page has a typed Tariff value, an old year or a removed qualification.
 * Run on its own: npm run test:tariff
 */
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import {
  ACCESS, accessPoints, aLevelSet, BENCHMARKS, CERT, DIPLOMA, ED, EXT_CERT, FOUNDATION, pts, sumGrades,
  T_PASS_HIGH, T_PASS_LOW, TARIFF_QUALIFICATIONS, totalPoints,
} from "../src/data/tariff.ts";

const eq = (actual, expected, label) =>
  assert.equal(actual, expected, `${label} should be ${expected}, got ${actual}`);

for (const [id, grade, expected] of [
  ["a-level", "A*", 56], ["a-level", "E", 16],
  ["as-level", "A", 20], ["as-level", "E", 6],
  [ED, "D*D*D*", 168], [ED, "DDM", 128], [ED, "DMM", 112], [ED, "MMM", 96], [ED, "PPP", 48],
  [DIPLOMA, "MP", 48], [EXT_CERT, "M", 32], [FOUNDATION, "D", 72], [CERT, "D*", 28],
  ["t-level", "Merit", 120], ["t-level", T_PASS_HIGH, 96], ["t-level", T_PASS_LOW, 72],
  ["ib-higher-level", "5", 32], ["ib-higher-level", "3", 12], ["ib-standard-level", "5", 16],
  ["ib-extended-essay", "B", 10],
  ["scottish-higher", "A", 33], ["scottish-advanced-higher", "A", 56],
  ["epq", "A*", 28], ["epq", "E", 8], ["core-maths", "A", 20],
  ["welsh-bacc-advanced-skills-challenge", "A*", 56],
]) eq(pts(id, grade), expected, `${id} ${grade}`);

for (const [grades, expected] of [
  ["AAA", 144], ["AAB", 136], ["ABB", 128], ["BBB", 120], ["BBC", 112], ["A*A*A*", 168],
]) eq(sumGrades(grades), expected, grades);

for (const [d, m, p, expected] of [
  [45, 0, 0, 144], [0, 45, 0, 96], [0, 0, 45, 48], [24, 21, 0, 122], [15, 30, 0, 112], [18, 24, 3, 112],
]) eq(accessPoints(d, m, p), expected, `Access ${d}D ${m}M ${p}P`);

eq(aLevelSet(pts(ED, "MMP"), 3), "CDD", "BTEC MMP as three A-Levels");
eq(aLevelSet(pts(DIPLOMA, "DM"), 2), "BB", "BTEC DM as two A-Levels");
eq(aLevelSet(pts(FOUNDATION, "D*"), 1.5), "", "No whole set for one and a half A-Levels");

// AS and A-Level in the same subject: only the higher counts.
const aLevelB = { qualKey: "a-level", points: pts("a-level", "B"), subject: "Maths" };
const asB = { qualKey: "as-level", points: pts("as-level", "B"), subject: " maths " };
eq(totalPoints([asB, aLevelB]), 40, "AS B + A-Level B in the same subject");
eq(totalPoints([{ ...asB, subject: "Physics" }, aLevelB]), 56, "AS B + A-Level B in different subjects");
eq(totalPoints([{ ...asB, subject: "" }, { ...aLevelB, subject: "" }]), 56, "AS B + A-Level B, no subject");
eq(
  totalPoints([
    { ...asB, points: pts("as-level", "A") },
    { ...aLevelB, points: pts("a-level", "E") },
  ]),
  20,
  "AS A + A-Level E in the same subject"
);

// Shape of the data.
eq(ACCESS.profiles.length, 136, "Access combinations");
for (const { d, m, p } of ACCESS.profiles) eq(d + m + p, ACCESS.gradedCredits, `Access ${d}/${m}/${p} credits`);
for (const q of TARIFF_QUALIFICATIONS)
  eq(new Set(q.grades.map((g) => g.grade)).size, q.grades.length, `${q.id} unique grades`);
for (let i = 1; i < BENCHMARKS.length; i++)
  assert.ok(BENCHMARKS[i].points > BENCHMARKS[i - 1].points, "Benchmarks must go up");

// Nothing typed by hand, nothing that was removed from v1.
const BANNED = [
  [/\b\d{1,3}\s*(?:UCAS |Tariff )*(?:points?|pts)\b/i, "typed points value"],
  [/(?:\b[A-EDMP]\*?|\b[HS]L \d|Distinction\*?|Merit|Pass)\s*=\s*\d/, "typed grade value"],
  [/202[4-7][/–-](?:20)?2\d|202[4-7] (?:and 202\d )?entry/, "typed entry year"],
  [
    /Near Pass|Pre-U|Leaving Cert|QCF|(?:BTEC |National )Subsidiary|Subsidiary (?:Diploma|D|M|P)\b|Double Award|IBCP|Cambridge Technical|540 Diploma|Band[ -]?[12]\b|half-scale/i,
    "removed qualification or wording",
  ],
  [/^\s*keywords: \[/, "meta keywords", /blogSeo/],
];
const root = new URL("../", import.meta.url);
const files = ["src/app", "src/components", "src/lib"].flatMap((dir) =>
  readdirSync(new URL(dir, root), { recursive: true })
    .map((f) => `${dir}/${f}`.replaceAll("\\", "/"))
    .filter((f) => /\.(tsx?|webmanifest)$/.test(f))
);
const problems = [...files, "public/llms.txt"].flatMap((file) =>
  readFileSync(new URL(encodeURI(file).replaceAll("[", "%5B").replaceAll("]", "%5D"), root), "utf8")
    .split("\n")
    .flatMap((line, i) =>
      BANNED.filter(([re, , skip]) => re.test(line) && !skip?.test(file)).map(
        ([, why]) => `${file}:${i + 1} ${why}: ${line.trim().slice(0, 100)}`
      )
    )
);
assert.deepEqual(problems, [], `Fix these before building:\n${problems.join("\n")}`);

console.log("All tariff checks passed.");
