import { pageMetadata } from "@/lib/pageMeta";
import Script from "next/script";
import Link from "next/link";
import { IconALevel, IconCalculator, IconTable, IconBTEC, IconIB } from "@/components/icons";
import { ValueBars } from "@/components/ValueBars";
import { UniversitiesDecideNote } from "@/components/UniversitiesDecideNote";
import {
  A_LEVEL_SIZED,
  CURRENT_CYCLE,
  gradeList,
  pts,
  qualification,
  sumGrades,
  valueBars,
} from "@/data/tariff";

const a = (grade: string) => pts("a-level", grade);
const as = (grade: string) => pts("as-level", grade);

export const metadata = pageMetadata("/a-level-ucas-points");

const DATE_PUBLISHED = "2026-06-01";
const DATE_MODIFIED = "2026-12-25";

const FAQ = [
  {
    q: "How many UCAS points is an A-Level A* grade?",
    a: `An A-Level A* is worth ${a("A*")} UCAS Tariff points for ${CURRENT_CYCLE}. Before 2017 entry UCAS used a different, much larger scale, so any site showing a higher number for an A* is using retired values.`,
  },
  {
    q: "Do AS-Levels count if I continue to full A-Level in the same subject?",
    a: "Not on top of the A-Level. If you hold an AS and an A-Level in the same subject, UCAS counts only the higher of the two. An AS and an A-Level in different subjects both count.",
  },
  {
    q: "How many UCAS points is AAA at A-Level and what is the maximum with three subjects?",
    a: `AAA is ${sumGrades("AAA")} UCAS Tariff points (three times ${a("A")}). The most you can get from three A-Levels is A*A*A*, which is ${sumGrades("A*A*A*")} points. An EPQ at A* adds ${pts("epq", "A*")} points, if the university counts it.`,
  },
  {
    q: "Are A-Level resits and retakes counted differently in the UCAS Tariff?",
    a: "No. The Tariff gives the same points for a grade whether it came from a first sitting or a resit. A university can still set its own resit rules for a course, so check the course page.",
  },
];

const aLevelRows = qualification("a-level").grades.map(({ grade, points }) => ({
  grade,
  points,
  three: grade.repeat(3),
  threePoints: sumGrades(grade.repeat(3)),
}));

const asLevelRows = qualification("as-level").grades;

export default function ALevelUcasPointsPage() {
  return (
    <>
      <Script id="webpage-schema-al" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `A-Level UCAS Points, ${CURRENT_CYCLE}`,
          description:
            `A-Level and AS-Level UCAS Tariff points for every grade, with counting rules, for ${CURRENT_CYCLE}.`,
          url: "https://ucascalculator.com/a-level-ucas-points",
          datePublished: DATE_PUBLISHED,
          dateModified: DATE_MODIFIED,
          inLanguage: "en-GB",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://ucascalculator.com/a-level-ucas-points" },
          about: [
            { "@type": "Thing", "name": "GCE Advanced Level (A-Level)" },
            { "@type": "Thing", "name": "Advanced Subsidiary (AS-Level)" },
          ],
        })}
      </Script>
      <Script id="breadcrumb-schema-al" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://ucascalculator.com/" },
            { "@type": "ListItem", position: 2, name: "UCAS Tariff Points Calculator", item: "https://ucascalculator.com/" },
            { "@type": "ListItem", position: 3, name: "A-Level UCAS Points", item: "https://ucascalculator.com/a-level-ucas-points" },
          ],
        })}
      </Script>
      <Script id="faq-schema-al" type="application/ld+json" strategy="afterInteractive">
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
        {/* Hero + H1 */}
        <header className="mb-10 border-b border-zinc-200 pb-8 dark:border-zinc-800">
          <div className="flex items-center gap-3 text-indigo-600 dark:text-indigo-400" aria-hidden>
            <IconALevel size={32} />
            <p className="text-xs font-semibold uppercase tracking-wider">
              A-Level Guide: {CURRENT_CYCLE}
            </p>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
            A-Level UCAS Points
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-300">
            UCAS Tariff points for every A-Level and AS-Level grade for {CURRENT_CYCLE}, with
            three-subject totals, a comparison with BTEC, IB and Scottish Advanced Highers, and the
            counting rules most applicants get wrong.
          </p>
          <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
            <strong>Short answer:</strong> A-Level UCAS points run from {a("E")} for a
            grade E to {a("A*")} for an A*, per subject. AAA is {sumGrades("AAA")} points, A*A*A* is{" "}
            {sumGrades("A*A*A*")}, ABB is {sumGrades("ABB")} and BBC is {sumGrades("BBC")}. AS-Levels
            have their own scale ({gradeList("as-level")}), and there is no A* at AS.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/#calculator"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
            >
              <IconCalculator size={18} /> Calculate your total now
            </Link>
            <Link
              href="/ucas-tariff-points-table"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 text-sm font-semibold text-zinc-900 shadow-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800"
            >
              <IconTable size={18} /> Open full Tariff table
            </Link>
          </div>
        </header>

        <div className="space-y-12">
          {/* A-Level Table */}
          <section id="a-level-table" aria-labelledby="a-level-table-heading">
            <h2
              id="a-level-table-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              A-Level UCAS Points Grade-by-Grade Table
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              Each A-Level grade has one fixed UCAS Tariff value. The right-hand column shows the total
              for three A-Levels at the same grade.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-sm">
                  <caption className="sr-only">
                    A-Level grade to UCAS Tariff points, {CURRENT_CYCLE}
                  </caption>
                  <thead className="bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50">
                    <tr>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">A-Level grade</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">Points per subject</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">Three-subject total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {aLevelRows.map((r) => (
                      <tr key={r.grade} className="text-zinc-800 dark:text-zinc-100">
                        <td className="px-5 py-3 font-semibold text-lg tabular-nums">{r.grade}</td>
                        <td className="px-5 py-3 tabular-nums">
                          <span className="inline-flex rounded-md bg-indigo-50 px-2 py-1 font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                            {r.points}
                          </span>
                        </td>
                        <td className="px-5 py-3 tabular-nums">{r.three} = <strong>{r.threePoints}</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* AS Level Table */}
          <section id="as-level-table" aria-labelledby="as-heading">
            <h2
              id="as-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              AS-Level UCAS Points
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              An AS-Level is worth about 40% of an A-Level in the UCAS Tariff. Grade A at AS is{" "}
              {as("A")} points, compared with {a("A")} for grade A at A-Level, and there is no A* at AS.
              If you hold AS and A-Level in the same subject, only the higher one counts.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-sm">
                  <caption className="sr-only">AS-Level to UCAS Tariff points</caption>
                  <thead className="bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50">
                    <tr>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">AS grade</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">Points per subject</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">Full A-Level equivalent</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {asLevelRows.map((r) => (
                      <tr key={r.grade} className="text-zinc-800 dark:text-zinc-100">
                        <td className="px-5 py-3 font-semibold tabular-nums">{r.grade}</td>
                        <td className="px-5 py-3 tabular-nums">
                          <span className="inline-flex rounded-md bg-violet-50 px-2 py-1 font-semibold text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">
                            {r.points}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-zinc-600 dark:text-zinc-400">
                          A-Level {r.grade} = {a(r.grade)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* A-Level Equivalence Visual */}
          <section id="a-level-equivalence" aria-labelledby="equiv-heading">
            <h2
              id="equiv-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              How A-Levels Compare to BTEC and IB UCAS Points
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              Each bar is one grade in one subject. Grades on the same line are worth the same number
              of UCAS points.
            </p>
            <ValueBars rows={valueBars(A_LEVEL_SIZED)} />
            <UniversitiesDecideNote />
          </section>

          {/* Rules & Gotchas */}
          <section id="a-level-rules" aria-labelledby="rules-heading">
            <h2
              id="rules-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              A-Level Tariff Rules and Common Counting Gotchas
            </h2>
            <h3 className="mt-6 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              What changed in the UCAS Tariff for 2017 entry?
            </h3>
            <p className="mt-2 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              Before 2017 entry UCAS used a much larger scale. The current Tariff gave every
              qualification new, lower values, and an A* at A-Level is now {a("A*")} points. Never mix
              figures from the two scales, because the old ones will inflate your total.
            </p>
            <h3 className="mt-8 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Which A-Level combinations cannot be double-counted?
            </h3>
            <ul role="list" className="mt-3 space-y-2.5 pl-6 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              <li className="relative">
                <span aria-hidden className="absolute -left-6 top-2 h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                <strong className="text-zinc-900 dark:text-zinc-50">Same subject AS + full A-Level:</strong> only the higher value counts. With AS Maths B ({as("B")}) and A-Level Maths B ({a("B")}), you count {a("B")} points, not both added together.
              </li>
              </ul>
            <h3 className="mt-8 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Do universities count every A-Level result or only the best three?
            </h3>
            <p className="mt-2 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              That is up to each university. Many offers are based on three A-Levels, and a fourth
              A-Level, an EPQ or Core Maths may or may not count as well. A high Tariff total never
              guarantees an offer, because courses can also ask for certain subjects and grades.
            </p>
          </section>

          {/* FAQ */}
          <section id="faq" aria-labelledby="faq-heading">
            <h2
              id="faq-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              A-Level UCAS Points — Frequently Asked Questions
            </h2>
            <div className="mt-6 divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
              {FAQ.map((f) => (
                <details key={f.q} className="group px-5 py-4" open={f.q.startsWith("How many UCAS points is an A-Level A*")}>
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

          {/* Cross links + CTA */}
          <section
            id="crosslinks"
            aria-labelledby="xl-heading"
            className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/60"
          >
            <h2
              id="xl-heading"
              className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl dark:text-zinc-50"
            >
              Compare A-Levels to other Level 3 pathways
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <Link
                href="/btec-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconBTEC size={24} className="text-fuchsia-600 dark:text-fuchsia-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-fuchsia-600 dark:text-zinc-50 dark:group-hover:text-fuchsia-400">
                  BTEC UCAS Points Guide
                </h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
                  Points for every BTEC National size, compared with A-Levels.
                </p>
              </Link>
              <Link
                href="/ib-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconIB size={24} className="text-emerald-600 dark:text-emerald-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-emerald-600 dark:text-zinc-50 dark:group-hover:text-emerald-400">
                  IB UCAS Points Guide
                </h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
                  IB Higher and Standard Level grade-by-grade Tariff values, plus individual
                  EE and TOK certificate points.
                </p>
              </Link>
              <Link
                href="/access-epq-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconTable size={24} className="text-violet-600 dark:text-violet-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-violet-600 dark:text-zinc-50 dark:group-hover:text-violet-400">
                  Access to HE &amp; EPQ UCAS Points Guide
                </h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
                  Access to HE Diploma credit combinations, EPQ and the Welsh Bacc Advanced Skills Challenge Certificate.
                </p>
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
