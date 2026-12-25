import { pageMetadata } from "@/lib/pageMeta";
import Script from "next/script";
import Link from "next/link";
import {
  IconAccess,
  IconCalculator,
  IconTable,
  IconALevel,
  IconScottish,
  IconBTEC,
  IconIB,
  IconTLevel,
} from "@/components/icons";
import { ValueBars } from "@/components/ValueBars";
import { UniversitiesDecideNote } from "@/components/UniversitiesDecideNote";
import {
  ACCESS,
  accessLabel,
  accessPoints,
  compareToALevels,
  CURRENT_CYCLE,
  gradeList,
  pts,
  qualification,
  sameValue,
  sumGrades,
} from "@/data/tariff";

const epq = (grade: string) => pts("epq", grade);

const DATE_PUBLISHED = "2026-08-19";
const DATE_MODIFIED = "2026-12-25";

export const metadata = pageMetadata("/access-epq-ucas-points");

const accessRows = [...ACCESS.profiles].reverse().map((row) => ({
  ...row,
  label: accessLabel(row),
  compare: compareToALevels(row.points),
}));

const epqRows = qualification("epq").grades.map(({ grade, points }) => ({
  grade,
  points,
  same: sameValue(points, ["a-level", "as-level", "ib-standard-level"]),
}));

const chartRows = [
  ...[
    { d: 45, m: 0, p: 0 },
    { d: 30, m: 15, p: 0 },
    { d: 24, m: 21, p: 0 },
    { d: 15, m: 30, p: 0 },
    { d: 0, m: 45, p: 0 },
    { d: 0, m: 0, p: 45 },
  ].map((row) => {
    const points = accessPoints(row.d, row.m, row.p);
    return { label: `Access ${accessLabel(row)}: ${compareToALevels(points)}`, points };
  }),
  { label: "EPQ A*", points: epq("A*") },
  { label: "EPQ A", points: epq("A") },
];

const faqs = [
  {
    q: "What is Access to HE 45 Distinctions worth in UCAS points?",
    a: `45 credits at Distinction are worth ${accessPoints(45, 0, 0)} UCAS Tariff points, the same as AAA at A-Level. That is the most an Access to HE Diploma can be worth. The least is ${ACCESS.min}, for 45 credits at Pass.`,
  },
  {
    q: "Do universities count the EPQ?",
    a: `Some do and some do not. The EPQ has UCAS Tariff points (${gradeList("epq")}), but each university decides whether it counts towards an offer. Check the course page.`,
  },
  {
    q: "How many UCAS points is an EPQ A grade?",
    a: `An EPQ grade A is worth ${epq("A")} UCAS Tariff points and an A* is worth ${epq("A*")}. For comparison, an AS-Level A is worth ${pts("as-level", "A")}.`,
  },
  {
    q: "Is 30 Distinctions and 15 Merits on an Access Diploma worth more than BBC at A-Level?",
    a: `Yes. 30 credits at Distinction and 15 at Merit are worth ${accessPoints(30, 15, 0)} points, the same as ABB. BBC is ${sumGrades("BBC")}.`,
  },
];

export default function AccessEpqGuidePage() {
  return (
    <>
      <Script id="webpage-schema-aepq" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `Access to HE & EPQ UCAS Points, ${CURRENT_CYCLE}`,
          description:
            `UCAS Tariff points for every Access to HE Diploma credit combination and EPQ grade for ${CURRENT_CYCLE}.`,
          url: "https://ucascalculator.com/access-epq-ucas-points",
          datePublished: DATE_PUBLISHED,
          dateModified: DATE_MODIFIED,
          inLanguage: "en-GB",
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://ucascalculator.com/access-epq-ucas-points",
          },
          about: [
            { "@type": "Thing", "name": "Access to Higher Education Diploma" },
            { "@type": "Thing", "name": "Extended Project Qualification (EPQ)" },
            { "@type": "Thing", "name": "Welsh Baccalaureate Advanced Skills Challenge Certificate" },
          ],
        })}
      </Script>
      <Script id="breadcrumb-schema-aepq" type="application/ld+json" strategy="afterInteractive">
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
              name: "Access to HE & EPQ UCAS Points",
              item: "https://ucascalculator.com/access-epq-ucas-points",
            },
          ],
        })}
      </Script>
      <Script id="faq-schema-aepq" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        })}
      </Script>

      <article className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <header className="mb-10 border-b border-zinc-200 pb-8 dark:border-zinc-800">
          <div className="flex items-center gap-3 text-violet-600 dark:text-violet-400" aria-hidden>
            <IconAccess size={32} />
            <p className="text-xs font-semibold uppercase tracking-wider">
              Access &amp; EPQ Guide: {CURRENT_CYCLE}
            </p>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
            Access to HE &amp; EPQ UCAS Points
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-300">
            UCAS Tariff points for every Access to HE Diploma credit combination and every Extended
            Project Qualification (EPQ) grade for {CURRENT_CYCLE}.
          </p>
          <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
            <strong>Short answer:</strong> an Access to HE Diploma is worth {ACCESS.min} to{" "}
            {ACCESS.max} UCAS points. 45 credits at Distinction are {accessPoints(45, 0, 0)} (the same as AAA
            at A-Level), 45 at Merit are {accessPoints(0, 45, 0)} and 45 at Pass are {accessPoints(0, 0, 45)}.
            An EPQ is worth {epq("A*")} points at A* and {epq("E")} at E. The Welsh Bacc Advanced Skills
            Challenge Certificate has its own scale: {gradeList("welsh-bacc-advanced-skills-challenge")}.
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

        <div className="space-y-12 sm:space-y-16">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-7 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-base leading-7 text-zinc-700 dark:text-zinc-300">
              <strong>Access to HE Diploma</strong> points come from its {ACCESS.gradedCredits} graded Level 3 credits. What matters is how many of them you pass at Distinction, Merit and Pass.
            </p>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              The <strong>Extended Project Qualification (EPQ)</strong> is a Level 3 research project worth up to {epq("A*")} points at A*. Each university decides whether it counts towards an offer.
            </p>
          </div>

          <section id="access-table" aria-labelledby="access-table-heading">
            <h2
              id="access-table-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              Access to HE Diploma UCAS Tariff Points Table
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              Every Access Diploma has {ACCESS.gradedCredits} graded credits. The table lists all{" "}
              {ACCESS.profiles.length} combinations of Distinction, Merit and Pass credits, in steps of
              three. Find the row that matches your credits.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="max-h-[32rem] overflow-auto" tabIndex={0} role="region" aria-label="Access to HE points table">
                <table className="min-w-full border-collapse text-sm">
                  <caption className="sr-only">
                    Access to HE Diploma credit combinations and UCAS Tariff points, {CURRENT_CYCLE}
                  </caption>
                  <thead className="sticky top-0 bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50">
                    <tr>
                      {["Distinction", "Merit", "Pass", "UCAS points"].map((h) => (
                        <th key={h} scope="col" className="px-5 py-3 text-left font-semibold">
                          {h}
                        </th>
                      ))}
                      <th scope="col" className="px-5 py-3 text-left font-semibold">
                        Compared with three A-Levels
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {accessRows.map((row) => (
                      <tr key={row.label} className="tabular-nums text-zinc-800 dark:text-zinc-100">
                        <td className="px-5 py-3">{row.d}</td>
                        <td className="px-5 py-3">{row.m}</td>
                        <td className="px-5 py-3">{row.p}</td>
                        <td className="px-5 py-3">
                          <span className="inline-flex rounded-md bg-violet-50 px-2 py-1 font-semibold text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">
                            {row.points}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-zinc-700 dark:text-zinc-200">{row.compare}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section id="epq-table" aria-labelledby="epq-table-heading">
            <h2
              id="epq-table-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              EPQ UCAS Tariff Points Table (A* to E)
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              The EPQ is graded A* to E and is the size of half an A-Level. An EPQ A* is worth{" "}
              {epq("A*")} points and an EPQ A is worth {epq("A")}.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-sm">
                  <caption className="sr-only">
                    EPQ grades and UCAS Tariff points, {CURRENT_CYCLE}
                  </caption>
                  <thead className="bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50">
                    <tr>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">
                        EPQ Grade
                      </th>
                      <th scope="col" className="px-5 py-3 text-right font-semibold">
                        UCAS Points
                      </th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">
                        Same points as
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {epqRows.map((row) => (
                      <tr key={row.grade} className="text-zinc-800 dark:text-zinc-100">
                        <td className="px-5 py-3">
                          <span className="inline-flex h-9 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-black text-white shadow-sm">
                            {row.grade}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-right tabular-nums">
                          <span className="inline-flex rounded-md bg-indigo-50 px-2 py-1 font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                            {row.points}
                          </span>
                        </td>
                        <td className="px-5 py-3 whitespace-nowrap text-zinc-700 dark:text-zinc-200">
                          {row.same}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
          <section id="equiv" aria-labelledby="equiv-heading">
            <h2
              id="equiv-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              Access to HE &amp; EPQ vs A-Level Equivalence
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              Each bar shows a total for a full Access to HE Diploma or for one EPQ grade.
            </p>
            <ValueBars rows={chartRows} />
            <UniversitiesDecideNote />
          </section>
          <section id="rules" aria-labelledby="rules-heading">
            <h2
              id="rules-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              Qualification-Specific Rules &amp; Gotchas
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="text-lg font-bold tracking-tight text-zinc-900 mb-3 dark:text-zinc-50">
                  Access to HE: only graded credits count
                </h3>
                <p className="text-sm leading-7 text-zinc-700 dark:text-zinc-300">
                  An Access to HE Diploma has 60 credits, and {ACCESS.gradedCredits} of them are graded Distinction, Merit or Pass. Only the graded credits have UCAS points. The ungraded credits never add any.
                </p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 shadow-sm dark:border-amber-900/40 dark:bg-amber-950/40">
                <h3 className="text-lg font-bold tracking-tight text-zinc-900 mb-3 dark:text-zinc-50">
                  EPQ: check whether it counts
                </h3>
                <p className="text-sm leading-7 text-zinc-700 dark:text-zinc-200">
                  The EPQ and the Welsh Baccalaureate Advanced Skills Challenge Certificate both have UCAS points, but a university can leave them out of an offer. Read the course page before you rely on them.
                </p>
              </div>
            </div>
          </section>

          <section id="faq" aria-labelledby="faq-heading">
            <h2
              id="faq-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              Frequently Asked Questions
            </h2>
            <div className="mt-6 divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
              {faqs.map((f, i) => (
                <details key={i} className="group px-5 py-4" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left">
                    <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{f.q}</span>
                    <span
                      aria-hidden
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-transform group-open:rotate-45 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300">{f.a}</p>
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
              More UCAS Tariff Guides
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <Link
                href="/a-level-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconALevel size={24} className="text-indigo-600 dark:text-indigo-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-50 dark:group-hover:text-indigo-400">
                  A-Level UCAS Points
                </h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
                  A-Level and AS points for every grade.
                </p>
              </Link>
              <Link
                href="/scottish-highers-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconScottish size={24} className="text-amber-600 dark:text-amber-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-amber-600 dark:text-zinc-50 dark:group-hover:text-amber-400">
                  Scottish Highers UCAS Points
                </h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
                  Whole-grade values for Higher and Advanced Higher.
                </p>
              </Link>
              <Link
                href="/btec-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconBTEC size={24} className="text-fuchsia-600 dark:text-fuchsia-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-fuchsia-600 dark:text-zinc-50 dark:group-hover:text-fuchsia-400">
                  BTEC UCAS Points
                </h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
                  Points for every BTEC National size.
                </p>
              </Link>
              <Link
                href="/ib-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconIB size={24} className="text-emerald-600 dark:text-emerald-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-emerald-600 dark:text-zinc-50 dark:group-hover:text-emerald-400">
                  IB UCAS Points
                </h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
                  Points for HL, SL, Extended Essay and TOK.
                </p>
              </Link>
              <Link
                href="/t-level-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconTLevel size={24} className="text-rose-600 dark:text-rose-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-rose-600 dark:text-zinc-50 dark:group-hover:text-rose-400">
                  T-Level UCAS Points
                </h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
                  Points for every overall grade.
                </p>
              </Link>
              <Link
                href="/ucas-tariff-points-table"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconTable size={24} className="text-violet-600 dark:text-violet-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-violet-600 dark:text-zinc-50 dark:group-hover:text-violet-400">
                  Full Tariff Table
                </h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
                  Search, filter and sort every qualification.
                </p>
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
