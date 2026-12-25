import { pageMetadata } from "@/lib/pageMeta";
import Script from "next/script";
import Link from "next/link";
import { IconScottish, IconCalculator, IconTable, IconALevel, IconIB } from "@/components/icons";
import { ValueBars } from "@/components/ValueBars";
import { UniversitiesDecideNote } from "@/components/UniversitiesDecideNote";
import {
  CURRENT_CYCLE,
  gradeList,
  pts,
  qualification,
  sameValue,
  sumGrades,
  valueBars,
} from "@/data/tariff";

const H = "scottish-higher";
const AH = "scottish-advanced-higher";
const h = (grade: string) => pts(H, grade);
const ah = (grade: string) => pts(AH, grade);

export const metadata = pageMetadata("/scottish-highers-ucas-points");

const DATE_PUBLISHED = "2026-06-01";
const DATE_MODIFIED = "2026-12-25";

const FAQ = [
  {
    q: "How many UCAS points is each Scottish Higher and Advanced Higher grade?",
    a: `Each grade has one value. Higher: ${gradeList(H)}. Advanced Higher: ${gradeList(AH)}.`,
  },
  {
    q: "How many UCAS points is an Advanced Higher A?",
    a: `An Advanced Higher A is worth ${ah("A")} UCAS Tariff points, the same as an A-Level A* or an IB Higher Level 7.`,
  },
  {
    q: "Is a Scottish Higher worth more than an AS-Level?",
    a: `Yes. A Higher A is ${h("A")} points and an AS-Level A is ${pts("as-level", "A")}. A Higher A is also just above an A-Level C (${pts("a-level", "C")}). An Advanced Higher is worth more again: ${ah("A")} points at grade A.`,
  },
  {
    q: "How do five Highers convert to UCAS points?",
    a: `Add the points for each one. AAAAA is ${sumGrades("AAAAA", H)} points, AABBB is ${sumGrades("AABBB", H)} and BBBBC is ${sumGrades("BBBBC", H)}. If you add Advanced Highers in S6, check how the university treats a Higher and an Advanced Higher in the same subject.`,
  },
];

const higherRows = qualification(H).grades;

const advancedRows = qualification(AH).grades.map(({ grade, points }) => ({
  grade,
  points,
  eq: sameValue(points, ["a-level", "ib-higher-level"]),
}));

export default function ScottishHighersPage() {
  return (
    <>
      <Script id="webpage-schema-sc" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `Scottish Highers UCAS Points, ${CURRENT_CYCLE}`,
          description:
            "Scottish SQA Higher and Advanced Higher Tariff points values for grades A through D.",
          url: "https://ucascalculator.com/scottish-highers-ucas-points",
          datePublished: DATE_PUBLISHED,
          dateModified: DATE_MODIFIED,
          inLanguage: "en-GB",
          about: [
            { "@type": "Thing", "name": "Scottish Qualifications Authority (SQA)" },
            { "@type": "Thing", "name": "Scottish Higher" },
            { "@type": "Thing", "name": "Scottish Advanced Higher" },
            { "@type": "Thing", "name": "SQA Higher and Advanced Higher grades A to D" },
          ],
        })}
      </Script>
      <Script id="breadcrumb-schema-sc" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://ucascalculator.com/" },
            { "@type": "ListItem", position: 2, name: "UCAS Tariff Points Calculator", item: "https://ucascalculator.com/" },
            { "@type": "ListItem", position: 3, name: "Scottish Highers UCAS Points", item: "https://ucascalculator.com/scottish-highers-ucas-points" },
          ],
        })}
      </Script>
      <Script id="faq-schema-sc" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        })}
      </Script>

      <article className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <header className="mb-10 border-b border-zinc-200 pb-8 dark:border-zinc-800">
          <div className="flex items-center gap-3 text-amber-600 dark:text-amber-400" aria-hidden>
            <IconScottish size={32} />
            <p className="text-xs font-semibold uppercase tracking-wider">SQA / Scotland Guide</p>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
            Scottish Highers UCAS Points
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-300">
            UCAS Tariff points for every Scottish Higher and Advanced Higher grade from A to D for{" "}
            {CURRENT_CYCLE}, with A-Level comparisons and five-Higher totals.
          </p>
          <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
            <strong>Short answer:</strong> a Scottish Higher A is {h("A")} UCAS points, B is{" "}
            {h("B")}, C is {h("C")} and D is {h("D")}. An Advanced Higher A is {ah("A")}, B is {ah("B")}, C is{" "}
            {ah("C")} and D is {ah("D")}. Five Highers at grade A add up to {sumGrades("AAAAA", H)} points.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/#calculator"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
            >
              <IconCalculator size={18} /> Calculate Scottish total now
            </Link>
            <Link
              href="/ucas-tariff-points-table"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 text-sm font-semibold text-zinc-900 shadow-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800"
            >
              <IconTable size={18} /> Full Tariff table
            </Link>
          </div>
        </header>

        <div className="space-y-12">
          {/* Higher vs Advanced Higher definition H2 */}
          <section id="how-tariffed" aria-labelledby="tariffed-heading">
            <h2 id="tariffed-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              How Scottish Highers and Advanced Highers Are Tariffed
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              Each grade has one UCAS Tariff value. Highers and Advanced Highers have separate scales: a
              Higher A is worth {h("A")} points and an Advanced Higher A is worth {ah("A")}.
            </p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-amber-200 bg-amber-50/60 p-5 text-sm leading-7 text-zinc-800 dark:border-amber-500/30 dark:bg-amber-500/5 dark:text-zinc-200">
              <strong className="text-amber-800 dark:text-amber-300">Important caveat:</strong> Make
              sure you enter each qualification at the right level. Entering an Advanced Higher A as a Higher A, or the other way round, changes your total by {ah("A") - h("A")} points.
            </div>
          </section>

          {/* Higher Table */}
          <section id="higher-table" aria-labelledby="higher-heading">
            <h2 id="higher-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              Scottish Higher UCAS Points (Grade-by-Grade)
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              Highers are typically sat in Year S5 in Scotland. Most Scottish-domiciled
              applicants present five Highers for first-round entry.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-sm">
                  <caption className="sr-only">Scottish Higher to UCAS points</caption>
                  <thead className="bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50">
                    <tr>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">Higher grade</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">UCAS points</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {higherRows.map((r) => (
                      <tr key={r.grade} className="text-zinc-800 dark:text-zinc-100">
                        <td className="px-5 py-3 font-semibold tabular-nums">{r.grade}</td>
                        <td className="px-5 py-3 tabular-nums">
                          <span className="inline-flex rounded-md bg-amber-50 px-2 py-1 font-semibold text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
                            {r.points}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Advanced Higher Table */}
          <section id="adv-higher-table" aria-labelledby="adv-heading">
            <h2 id="adv-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              Scottish Advanced Higher UCAS Points (Grade-by-Grade)
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              Advanced Highers are usually taken in S6. Each one is the size of one A-Level in the UCAS
              Tariff.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-sm">
                  <caption className="sr-only">Scottish Advanced Higher to UCAS points</caption>
                  <thead className="bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50">
                    <tr>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">Advanced Higher grade</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">UCAS points</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">Same points as</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {advancedRows.map((r) => (
                      <tr key={r.grade} className="text-zinc-800 dark:text-zinc-100">
                        <td className="px-5 py-3 font-semibold tabular-nums">{r.grade}</td>
                        <td className="px-5 py-3 tabular-nums">
                          <span className="inline-flex rounded-md bg-orange-50 px-2 py-1 font-semibold text-orange-700 dark:bg-orange-500/10 dark:text-orange-300">
                            {r.points}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-xs leading-6 text-zinc-600 dark:text-zinc-400">{r.eq}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* A-Level Equivalence Chart */}
          <section id="equiv-chart" aria-labelledby="equiv-heading">
            <h2 id="equiv-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              Advanced Higher vs A-Level vs Higher Equivalence Chart
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              Each bar is one grade in one subject. Grades on the same line are worth the same number of
              UCAS points.
            </p>
            <ValueBars rows={valueBars([AH, H, "a-level", "ib-higher-level"])} />
            <UniversitiesDecideNote />
          </section>

          {/* 5 Highers Profile Examples */}
          <section id="profiles" aria-labelledby="profile-heading">
            <h2 id="profile-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              Five-Higher S5 Profile Examples and Total Tariff Points
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              Many S5 students take five Highers. These are worked examples of how the points in the
              table above add up.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                { grades: "AAAAA", accent: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300" },
                { grades: "AABBB", accent: "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300" },
                { grades: "BBBBC", accent: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" },
              ].map((p) => (
                <div key={p.grades} className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                  <div className={`p-4 text-sm font-semibold ${p.accent}`}>Five Highers: {p.grades}</div>
                  <div className="p-5">
                    <p className="text-xs leading-6 text-zinc-600 dark:text-zinc-400">Total S5 Tariff points:</p>
                    <p className="mt-2 text-3xl font-bold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-50">{sumGrades(p.grades, H)}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              Scottish Highers UCAS Points — Frequently Asked Questions
            </h2>
            <div className="mt-6 divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
              {FAQ.map((f, i) => (
                <details key={f.q} className="group px-5 py-4" open={i === 1}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left">
                    <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{f.q}</span>
                    <span aria-hidden className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-transform group-open:rotate-45 dark:bg-zinc-800 dark:text-zinc-300">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Cross links */}
          <section id="crosslinks" aria-labelledby="xl-heading" className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/60">
            <h2 id="xl-heading" className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl dark:text-zinc-50">
              Compare Scottish Highers to other Level 3 pathways
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <Link
                href="/a-level-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconALevel size={24} className="text-indigo-600 dark:text-indigo-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-50 dark:group-hover:text-indigo-400">A-Level UCAS Points Guide</h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">A-Level and AS points for every grade, with counting rules.</p>
              </Link>
              <Link
                href="/ib-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconIB size={24} className="text-emerald-600 dark:text-emerald-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-emerald-600 dark:text-zinc-50 dark:group-hover:text-emerald-400">IB UCAS Points Guide</h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">Points for Higher Level, Standard Level, Extended Essay and Theory of Knowledge.</p>
              </Link>
              <Link
                href="/access-epq-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconTable size={24} className="text-violet-600 dark:text-violet-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-violet-600 dark:text-zinc-50 dark:group-hover:text-violet-400">Access to HE &amp; EPQ Guide</h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">Access Diploma credit combinations, plus EPQ and Welsh Bacc points.</p>
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
