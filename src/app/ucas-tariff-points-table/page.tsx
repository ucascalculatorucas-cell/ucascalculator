import { pageMetadata } from "@/lib/pageMeta";
import Script from "next/script";
import Link from "next/link";
import { FullTariffTable } from "@/components/FullTariffTable";
import {
  ACCESS,
  BENCHMARKS,
  CURRENT_CYCLE,
  ED,
  EXT_CERT,
  gradeList,
  pts,
  sumGrades,
  T_PASS_HIGH,
  T_PASS_LOW,
} from "@/data/tariff";
import { QUALIFICATION_LIST } from "@/lib/ucasTariff";
import {
  IconTable,
  IconCalculator,
  IconALevel,
  IconBTEC,
  IconIB,
  IconScottish,
  IconTLevel,
  IconAccess,
} from "@/components/icons";

const t = (grade: string) => pts("t-level", grade);
const smallest = Math.min(...QUALIFICATION_LIST.flatMap((q) => q.grades.map((g) => g.points)));

const DATE_PUBLISHED = "2026-08-19";
const DATE_MODIFIED = "2026-12-25";

export const metadata = pageMetadata("/ucas-tariff-points-table");

const FAQ = [
  {
    q: "Which UCAS Tariff table does this page use?",
    a: `This page uses the UCAS Tariff for ${CURRENT_CYCLE}. An A-Level A* is worth ${pts("a-level", "A*")} points and AAA is worth ${sumGrades("AAA")}. A table that shows much higher numbers is using the scale UCAS retired before 2017 entry.`,
  },
  {
    q: "How do I read the UCAS Tariff points table?",
    a: "Each row is one grade in one qualification, with its points. Use the buttons above the table to show one qualification, search for a grade or a number of points, or click a column header to sort.",
  },
  {
    q: "Are BTEC Nationals worth the same as A-Levels in the Tariff table?",
    a: `It depends on the size of the BTEC. The Extended Certificate is the size of one A-Level: D* is ${pts(EXT_CERT, "D*")} points (A*), D is ${pts(EXT_CERT, "D")} (A), M is ${pts(EXT_CERT, "M")} (C) and P is ${pts(EXT_CERT, "P")} (E). The Extended Diploma is the size of three A-Levels, so D*D*D* is ${pts(ED, "D*D*D*")} points, the same as A*A*A*.`,
  },
  {
    q: "How are Scottish Highers and Advanced Highers shown in the Tariff table?",
    a: `Each grade has one value, and the two levels have different scales. Higher: ${gradeList("scottish-higher")}. Advanced Higher: ${gradeList("scottish-advanced-higher")}.`,
  },
  {
    q: "What are the highest and lowest UCAS points in the table?",
    a: `The lowest value for a single grade is ${smallest} points. The highest is ${pts(ED, "D*D*D*")}, for a BTEC Extended Diploma at D*D*D* or a T-Level at Distinction*. Three A-Levels at A*A*A* add up to the same ${sumGrades("A*A*A*")} points. An Access to HE Diploma is worth up to ${ACCESS.max}.`,
  },
];

export default function UcasTariffTablePage() {
  return (
    <>
      <Script id="webpage-schema-tt" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `UCAS Tariff Points Table, ${CURRENT_CYCLE}`,
          description:
            `Searchable, sortable UCAS Tariff table for ${CURRENT_CYCLE}: A-Level, AS, BTEC Nationals, T Level, IB, Scottish Highers, Access to HE, EPQ, Core Maths and Welsh Bacc.`,
          url: "https://ucascalculator.com/ucas-tariff-points-table",
          datePublished: DATE_PUBLISHED,
          dateModified: DATE_MODIFIED,
          inLanguage: "en-GB",
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://ucascalculator.com/ucas-tariff-points-table",
          },
          about: [
            { "@type": "Thing", "name": "UCAS Tariff points" },
            { "@type": "Thing", "name": "UCAS Tariff table" },
            { "@type": "Thing", "name": "GCE Advanced Level (A-Level)" },
            { "@type": "Thing", "name": "BTEC Nationals" },
            { "@type": "Thing", "name": "International Baccalaureate Diploma Programme" },
            { "@type": "Thing", "name": "Scottish Highers" },
            { "@type": "Thing", "name": "T-Levels" },
            { "@type": "Thing", "name": "Access to Higher Education Diploma" },
            { "@type": "Thing", "name": "Extended Project Qualification (EPQ)" },
          ],
        })}
      </Script>
      <Script id="breadcrumb-schema-tt" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://ucascalculator.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "UCAS Tariff Points Calculator",
              item: "https://ucascalculator.com/",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Full UCAS Tariff Points Table",
              item: "https://ucascalculator.com/ucas-tariff-points-table",
            },
          ],
        })}
      </Script>
      <Script id="faq-schema-tt" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a,
            },
          })),
        })}
      </Script>

      <article className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <header className="mb-10 border-b border-zinc-200 pb-8 dark:border-zinc-800">
          <div className="flex items-center gap-3 text-indigo-600 dark:text-indigo-400" aria-hidden>
            <IconTable size={32} />
            <p className="text-xs font-semibold uppercase tracking-wider">
              UCAS Tariff: {CURRENT_CYCLE}
            </p>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl dark:text-zinc-50">
            UCAS Tariff Points Table
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-600 sm:text-lg dark:text-zinc-300">
            UCAS Tariff points for {CURRENT_CYCLE}. Filter by qualification, search for a grade or a
            number of points, and click any column header to sort.
          </p>
          <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
            <strong>Short answer:</strong> an A-Level A* is {pts("a-level", "A*")} points, AAA
            is {sumGrades("AAA")} and A*A*A* is {sumGrades("A*A*A*")}. A BTEC Extended Diploma at D*D*D* is{" "}
            {pts(ED, "D*D*D*")}. A Scottish Advanced Higher A is {pts("scottish-advanced-higher", "A")} and a
            Higher A is {pts("scottish-higher", "A")}. A T-Level is {t("Distinction*")} at Distinction*,{" "}
            {t("Distinction")} at Distinction and {t("Merit")} at Merit.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/#calculator"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
            >
              <IconCalculator size={18} /> Open UCAS Calculator
            </Link>
            <Link
              href="#table"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 text-sm font-semibold text-zinc-900 shadow-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800"
            >
              <IconTable size={18} /> Jump to full table
            </Link>
          </div>
        </header>

        <div className="space-y-12 sm:space-y-16">
          <section
            id="what-this-table-covers"
            aria-labelledby="covers-heading"
          >
            <h2
              id="covers-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              What This UCAS Tariff Table Covers
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              The table has every qualification and grade that our calculator uses. If your qualification
              is not listed, use the official UCAS Tariff calculator.
            </p>

            <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4 lg:gap-5">
              {[
                {
                  Icon: IconALevel,
                  title: "A-Level and AS-Level",
                  lines: [
                    `A-Level: ${gradeList("a-level")}`,
                    `AS-Level: ${gradeList("as-level")}`,
                    "AS and A-Level in the same subject: only the higher counts",
                  ],
                  tint: "from-indigo-500 via-violet-500 to-indigo-500",
                  accent: "text-indigo-600 dark:text-indigo-400",
                },
                {
                  Icon: IconBTEC,
                  title: "BTEC Nationals",
                  lines: [
                    "Extended Diploma, Diploma and Foundation Diploma",
                    "Extended Certificate and Certificate",
                    `Extended Certificate: ${gradeList(EXT_CERT)}`,
                  ],
                  tint: "from-fuchsia-500 via-pink-500 to-fuchsia-500",
                  accent: "text-fuchsia-600 dark:text-fuchsia-400",
                },
                {
                  Icon: IconIB,
                  title: "IB Diploma Programme",
                  lines: [
                    `HL: ${gradeList("ib-higher-level")}`,
                    `SL: ${gradeList("ib-standard-level")}`,
                    "Extended Essay and Theory of Knowledge, listed separately",
                  ],
                  tint: "from-emerald-500 via-teal-500 to-emerald-500",
                  accent: "text-emerald-600 dark:text-emerald-400",
                },
                {
                  Icon: IconScottish,
                  title: "Scottish Highers and Advanced Highers",
                  lines: [
                    `Higher: ${gradeList("scottish-higher")}`,
                    `Advanced Higher: ${gradeList("scottish-advanced-higher")}`,
                  ],
                  tint: "from-amber-500 via-orange-500 to-amber-500",
                  accent: "text-amber-600 dark:text-amber-400",
                },
                {
                  Icon: IconTLevel,
                  title: "T-Levels",
                  lines: [
                    `Distinction* ${t("Distinction*")}, Distinction ${t("Distinction")}, Merit ${t("Merit")}`,
                    `${T_PASS_HIGH}: ${t(T_PASS_HIGH)}`,
                    `${T_PASS_LOW}: ${t(T_PASS_LOW)}`,
                  ],
                  tint: "from-rose-500 via-red-500 to-rose-500",
                  accent: "text-rose-600 dark:text-rose-400",
                },
                {
                  Icon: IconAccess,
                  title: "Access, EPQ, Core Maths and Welsh Bacc",
                  lines: [
                    `Access to HE: all ${ACCESS.profiles.length} credit combinations, ${ACCESS.min} to ${ACCESS.max} points`,
                    `EPQ: ${gradeList("epq")}`,
                    `Core Maths: ${gradeList("core-maths")}`,
                    `Welsh Bacc Advanced Skills Challenge Certificate: ${gradeList("welsh-bacc-advanced-skills-challenge")}`,
                  ],
                  tint: "from-violet-500 via-indigo-500 to-violet-500",
                  accent: "text-violet-600 dark:text-violet-400",
                },
              ].map((c) => (
                <div
                  key={c.title}
                  className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-5 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div
                    aria-hidden
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${c.tint}`}
                  />
                  <div className={`${c.accent} mt-1`} aria-hidden>
                    <c.Icon size={24} />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-zinc-900 sm:text-base dark:text-zinc-50">
                    {c.title}
                  </h3>
                  <ul role="list" className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-zinc-600 sm:text-xs dark:text-zinc-400">
                    {c.lines.map((l) => (
                      <li key={l} className="flex gap-2">
                        <span
                          aria-hidden
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-indigo-400"
                        />
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="reference-benchmarks" aria-labelledby="ref-heading">
            <h2
              id="ref-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              Common UCAS Points Totals
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              These are the totals for common sets of three A-Level grades, with BTEC and T-Level results
              that are worth exactly the same.
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm sm:mt-6 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-xs sm:text-sm">
                  <caption className="sr-only">
                    UCAS points for common A-Level grade sets, {CURRENT_CYCLE}
                  </caption>
                  <thead className="bg-zinc-100 dark:bg-zinc-800">
                    <tr>
                      <th
                        scope="col"
                        className="px-3 py-2.5 text-left font-semibold text-zinc-900 sm:px-4 sm:py-3 dark:text-zinc-50"
                      >
                        UCAS points
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-2.5 text-left font-semibold text-zinc-900 sm:px-4 sm:py-3 dark:text-zinc-50"
                      >
                        Three A-Levels
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-2.5 text-left font-semibold text-zinc-900 sm:px-4 sm:py-3 dark:text-zinc-50"
                      >
                        Same points as
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {BENCHMARKS.map((b) => (
                      <tr key={b.points}>
                        <td className="px-3 py-2.5 font-semibold tabular-nums text-zinc-900 sm:px-4 sm:py-3 dark:text-zinc-50">
                          <span className="inline-flex rounded-md bg-indigo-50 px-2 py-0.5 text-[13px] font-semibold text-indigo-700 sm:text-sm dark:bg-indigo-500/10 dark:text-indigo-300">
                            {b.points}
                          </span>
                        </td>
                        <td className="px-3 py-2.5 tabular-nums text-zinc-700 sm:px-4 sm:py-3 dark:text-zinc-200">
                          {b.grades}
                        </td>
                        <td className="px-3 py-2.5 text-[13px] leading-relaxed text-zinc-600 sm:px-4 sm:py-3 sm:text-xs dark:text-zinc-400">
                          {b.same}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section id="full-table-wrapper">
            <FullTariffTable />
          </section>

          <section id="how-to-read" aria-labelledby="how-heading">
            <h2
              id="how-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              How to Correctly Use the UCAS Tariff Table for Your Application
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              Finding your points is the first step. These rules decide whether they count towards an offer.
            </p>

            <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4 lg:gap-5">
              {[
                {
                  title: "Same-subject stacking rule",
                  body: "If you hold an AS and an A-Level in the same subject, only the higher one counts. Do not add both rows together.",
                },
                {
                  title: "Qualification size matters",
                  body: "A BTEC Extended Diploma is the size of three A-Levels and an Extended Certificate is the size of one, so the same letter grade is worth more in a bigger qualification.",
                },
                {
                  title: "Universities set their own rules",
                  body: "Many offers are based on the equivalent of three A-Levels. EPQ, Core Maths and extra AS subjects count at some universities and not at others, so check the course page.",
                },
                {
                  title: "Points do not replace subject requirements",
                  body: "A course can ask for certain subjects and grades. Reaching the points total does not meet the offer if you miss one of those.",
                },
              ].map((c) => (
                <div
                  key={c.title}
                  className="relative rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-5 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <h3 className="text-sm font-bold text-zinc-900 sm:text-base dark:text-zinc-50">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-zinc-600 sm:text-xs dark:text-zinc-400">
                    {c.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="faq" aria-labelledby="faq-heading">
            <h2
              id="faq-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              UCAS Tariff Table — Frequently Asked Questions
            </h2>
            <div className="mt-6 divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
              {FAQ.map((f, i) => (
                <details key={f.q} className="group px-5 py-4" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left">
                    <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                      {f.q}
                    </span>
                    <span
                      aria-hidden
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-transform group-open:rotate-45 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <section
            id="crosslinks"
            aria-labelledby="xl-heading"
            className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/60"
          >
            <h2
              id="xl-heading"
              className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl dark:text-zinc-50"
            >
              Jump to a Qualification-Specific UCAS Guide
            </h2>
            <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base dark:text-zinc-300">
              Need a grade-by-grade Tariff breakdown with real-offer context instead of the
              full table? Open the dedicated guide for your pathway.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <Link
                href="/a-level-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconALevel size={24} className="text-indigo-600 dark:text-indigo-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-50 dark:group-hover:text-indigo-400">
                  A-Level UCAS Points Guide
                </h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
                  A-Level and AS points for every grade, with counting rules.
                </p>
              </Link>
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
                  Points for HL, SL, Extended Essay and Theory of Knowledge.
                </p>
              </Link>
              <Link
                href="/scottish-highers-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconScottish
                  size={24}
                  className="text-amber-600 dark:text-amber-400"
                />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-amber-600 dark:text-zinc-50 dark:group-hover:text-amber-400">
                  Scottish Highers UCAS Guide
                </h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
                  Full whole-grade lookup for Higher &amp; Adv Higher grades A→D.
                </p>
              </Link>
              <Link
                href="/t-level-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconTLevel size={24} className="text-rose-600 dark:text-rose-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-rose-600 dark:text-zinc-50 dark:group-hover:text-rose-400">
                  T-Level UCAS Points Guide
                </h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
                  Points for every overall T-Level grade.
                </p>
              </Link>
              <Link
                href="/access-epq-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconAccess size={24} className="text-violet-600 dark:text-violet-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-violet-600 dark:text-zinc-50 dark:group-hover:text-violet-400">
                  Access to HE &amp; EPQ UCAS Guide
                </h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
                  Every Access credit combination and EPQ grade.
                </p>
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
