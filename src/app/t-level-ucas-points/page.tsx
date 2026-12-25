import { pageMetadata } from "@/lib/pageMeta";
import Script from "next/script";
import Link from "next/link";
import { IconTLevel, IconCalculator, IconTable, IconBTEC, IconALevel } from "@/components/icons";

import { ValueBars } from "@/components/ValueBars";
import { UniversitiesDecideNote } from "@/components/UniversitiesDecideNote";
import {
  compareToALevels,
  CURRENT_CYCLE,
  ED,
  pts,
  qualification,
  sumGrades,
  T_PASS_HIGH,
  T_PASS_LOW,
} from "@/data/tariff";

const t = (grade: string) => pts("t-level", grade);
const ed = (grade: string) => pts(ED, grade);

const DATE_PUBLISHED = "2026-08-19";
const DATE_MODIFIED = "2026-12-25";

export const metadata = pageMetadata("/t-level-ucas-points");

const TLEVEL_ROWS = qualification("t-level").grades.map(({ grade, points }) => ({
  grade,
  points,
  eq: compareToALevels(points),
}));

const FAQ = [
  {
    q: "How many UCAS points is a T-Level Distinction?",
    a: `A T-Level with an overall Distinction is worth ${t("Distinction")} UCAS Tariff points, the same as AAA at A-Level.`,
  },
  {
    q: "How many UCAS points is a T-Level Distinction* (Distinction Star)?",
    a: `A T-Level with an overall Distinction* is worth ${t("Distinction*")} UCAS Tariff points. That is the same as A*A*A* at A-Level or D*D*D* in a BTEC Extended Diploma.`,
  },
  {
    q: "How many UCAS points is a T-Level Merit?",
    a: `A T-Level with an overall Merit is worth ${t("Merit")} UCAS Tariff points, the same as BBB at A-Level.`,
  },
  {
    q: "How many UCAS points is a T-Level Pass?",
    a: `It depends on your core grade. ${T_PASS_HIGH} is worth ${t(T_PASS_HIGH)} UCAS Tariff points, the same as CCC at A-Level. ${T_PASS_LOW} is worth ${t(T_PASS_LOW)}, the same as DDD.`,
  },
  {
    q: "Do universities accept T-Levels the same as A-Levels?",
    a: "Each university decides. Many vocational and applied courses accept T-Levels, and some courses ask for A-Levels or for certain T-Level subjects. Check the entry requirements on the course page.",
  },
  {
    q: "What is a T-Level worth compared to BTEC Extended Diploma?",
    a: `Both are the size of three A-Levels. T-Level Distinction* and BTEC D*D*D* are both ${t("Distinction*")} points, T-Level Distinction and BTEC DDD are both ${t("Distinction")}, and ${T_PASS_HIGH} and BTEC MMM are both ${t(T_PASS_HIGH)}. T-Level Merit is ${t("Merit")}, between BTEC DDM (${ed("DDM")}) and DMM (${ed("DMM")}).`,
  },
  {
    q: "How do T-Levels compare to A-Levels in size and Tariff value?",
    a: `One T-Level is the size of three A-Levels in the UCAS Tariff, so its single overall grade is compared with three A-Level grades: ${t("Distinction*")} points for A*A*A*, down to ${t("Merit")} for BBB and ${t(T_PASS_HIGH)} for CCC.`,
  },
  {
    q: "Does a T-Level include an industry placement?",
    a: "Yes. Every T-Level includes an industry placement with an employer. The points on this page are for a completed T-Level with an overall grade.",
  },
  {
    q: "Is a T-Level Merit the same as BBB at A-Level?",
    a: `In UCAS points, yes: both are ${sumGrades("BBB")}. For an offer, not always. Some courses ask for three separate A-Level grades and will not accept one T-Level grade in their place, so check with the university.`,
  },
];

export default function TLevelUcasPointsPage() {
  return (
    <>
      <Script id="webpage-schema-tlevel" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `T-Level UCAS Points, ${CURRENT_CYCLE}`,
          description: `UCAS Tariff points for every overall T-Level grade, with A-Level equivalents, for ${CURRENT_CYCLE}.`,
          url: "https://ucascalculator.com/t-level-ucas-points",
          datePublished: DATE_PUBLISHED,
          dateModified: DATE_MODIFIED,
          inLanguage: "en-GB",
          about: [
            { "@type": "Thing", "name": "T-Levels (Technical Levels)" },
            { "@type": "Thing", "name": "UCAS Tariff points" },
          ],
        })}
      </Script>
      <Script id="breadcrumb-schema-tlevel" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://ucascalculator.com/" },
            { "@type": "ListItem", position: 2, name: "UCAS Tariff Points Calculator", item: "https://ucascalculator.com/" },
            { "@type": "ListItem", position: 3, name: "T-Level UCAS Points", item: "https://ucascalculator.com/t-level-ucas-points" },
          ],
        })}
      </Script>
      <Script id="faq-schema-tlevel" type="application/ld+json" strategy="afterInteractive">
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

      <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-white via-rose-50/30 to-zinc-50 pb-14 pt-12 sm:pt-16 dark:border-zinc-800 dark:from-zinc-950 dark:via-rose-950/10 dark:to-zinc-950">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(244,63,94,0.12),transparent_55%),radial-gradient(circle_at_bottom_right,_rgba(99,102,241,0.1),transparent_50%)]" />
        <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-orange-500 text-white shadow-lg shadow-rose-500/10 ring-4 ring-white/60 dark:ring-zinc-900/60 sm:h-16 sm:w-16">
              <IconTLevel size={26} />
            </div>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              T-Level Guide: {CURRENT_CYCLE}
            </div>
            <h1 className="mt-3 max-w-[850px] text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl dark:text-zinc-50">
              T-Level UCAS Points
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
              UCAS Tariff points for every overall T-Level grade, from Distinction* ({t("Distinction*")}) to{" "}
              {T_PASS_LOW} ({t(T_PASS_LOW)}), with the matching A-Level grades.
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              One T-Level is the size of three A-Levels: Distinction is {t("Distinction")} points, the same as
              AAA.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/#calculator" className="inline-flex h-11 items-center gap-2 rounded-xl bg-zinc-900 px-5 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-white">
                <IconCalculator size={18} /> Calculate Tariff total
              </Link>
              <Link href="/ucas-tariff-points-table" className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 text-sm font-semibold text-zinc-900 shadow-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800">
                <IconTable size={18} /> Open full Tariff table
              </Link>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
            <p className="text-sm leading-7 text-zinc-700 dark:text-zinc-200">
              <strong className="text-zinc-900 dark:text-zinc-50">T-Levels</strong> (Technical Levels) are two-year Level 3 technical qualifications in England that combine classroom study with an industry placement. Each T-Level has one <em>overall</em> grade and is the size of three A-Levels, so the top grade, Distinction*, is worth {t("Distinction*")} points, the same as A*A*A*.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-14 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Full T-Level table */}
        <section aria-labelledby="tlevel-full-heading">
          <h2 id="tlevel-full-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            Full T-Level UCAS Tariff Points Grade Table (Overall)
          </h2>
          <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
            There are five overall results. A Pass is split into two, depending on your grade in the core
            component.
          </p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse text-sm">
                <caption className="sr-only">T-Level overall grades and UCAS Tariff points, {CURRENT_CYCLE}</caption>
                <thead className="bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50">
                  <tr>
                    <th scope="col" className="px-5 py-3 text-left font-semibold">Overall T-Level grade</th>
                    <th scope="col" className="px-5 py-3 text-right font-semibold">UCAS points</th>
                    <th scope="col" className="px-5 py-3 text-left font-semibold">Compared with three A-Levels</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {TLEVEL_ROWS.map((r) => (
                    <tr key={r.grade} className="text-zinc-800 dark:text-zinc-100">
                      <td className="px-5 py-3 font-semibold">{r.grade}</td>
                      <td className="px-5 py-3 text-right">
                        <span className="inline-flex rounded-md bg-rose-50 px-2 py-1 font-bold tabular-nums text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">{r.points}</span>
                      </td>
                      <td className="px-5 py-3 text-zinc-600 dark:text-zinc-300">{r.eq}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Equivalence visual */}
        <section aria-labelledby="tlevel-eq-heading">
          <h2 id="tlevel-eq-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            T-Level vs A-Level Comparison Chart
          </h2>
          <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
            One T-Level is the size of three A-Levels, so each overall grade can be compared with three
            A-Level grades.
          </p>
          <ValueBars
            rows={TLEVEL_ROWS.map((r) => ({ label: `T-Level ${r.grade}: ${r.eq}`, points: r.points }))}
          />
          <UniversitiesDecideNote />
        </section>

        {/* Rules / gotchas */}
        <section aria-labelledby="tlevel-rules-heading">
          <h2 id="tlevel-rules-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            T-Level-Specific Tariff Rules &amp; Gotchas
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300">
                <IconTLevel size={20} />
              </div>
              <h3 className="mt-3 text-lg font-bold text-zinc-900 dark:text-zinc-50">Single overall grade (not combined units)</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                A T-Level has one overall grade, unlike a BTEC Extended Diploma, which shows three grades such as D*DD ({ed("D*DD")} points). You cannot add up points for separate parts of a T-Level.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 shadow-sm dark:border-amber-900/40 dark:bg-amber-500/5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-amber-600 shadow-sm dark:bg-zinc-900 dark:text-amber-300">
                <IconALevel size={20} />
              </div>
              <h3 className="mt-3 text-lg font-bold text-zinc-900 dark:text-zinc-50">University acceptance rules differ from raw Tariff</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                A T-Level Distinction and AAA at A-Level are both worth {t("Distinction")} points, but a university can still ask for three separate A-Level grades. Always check the course page.
              </p>
            </div>
          </div>
        </section>

        {/* Cross links */}
        <section aria-labelledby="tlevel-cross-heading">
          <h2 id="tlevel-cross-heading" className="text-lg font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Related Tariff guides
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Link href="/btec-ucas-points" className="group flex items-start gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-fuchsia-200 hover:shadow-lg hover:shadow-fuchsia-500/5 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-fuchsia-900/60">
              <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-600 to-pink-600 text-white shadow-sm">
                <IconBTEC size={22} />
              </div>
              <div>
                <h3 className="text-base font-bold text-zinc-900 group-hover:text-fuchsia-600 dark:text-zinc-50 dark:group-hover:text-fuchsia-300">BTEC UCAS Points Guide →</h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">Points for every BTEC National size, compared with A-Levels.</p>
              </div>
            </Link>
            <Link href="/a-level-ucas-points" className="group flex items-start gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-900/60">
              <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-600 text-white shadow-sm">
                <IconALevel size={22} />
              </div>
              <div>
                <h3 className="text-base font-bold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-50 dark:group-hover:text-indigo-300">A-Level UCAS Points Guide →</h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">A-Level and AS points for every grade, with counting rules.</p>
              </div>
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="tlevel-faq-heading">
          <h2 id="tlevel-faq-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            T-Level UCAS Points — Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
            Common questions about T-Level UCAS points, answered from the {CURRENT_CYCLE} values on this page.
          </p>
          <div className="mt-6 space-y-3">
            {FAQ.map((f, i) => (
              <details key={i} className="group rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all open:border-indigo-200 open:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:open:border-indigo-900/60">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-semibold text-zinc-900 dark:text-zinc-50">
                  <span>{f.q}</span>
                  <span className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-zinc-100 text-lg text-zinc-500 transition-transform group-open:rotate-45 dark:bg-zinc-800 dark:text-zinc-300">+</span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-zinc-700 dark:text-zinc-200">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </section>
    </>
  );
}
