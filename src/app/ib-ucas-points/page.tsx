import { pageMetadata } from "@/lib/pageMeta";
import Script from "next/script";
import Link from "next/link";
import { IconIB, IconCalculator, IconTable, IconALevel, IconBTEC } from "@/components/icons";
import { ValueBars } from "@/components/ValueBars";
import { UniversitiesDecideNote } from "@/components/UniversitiesDecideNote";
import {
  A_LEVEL_SIZED,
  CURRENT_CYCLE,
  gradeList,
  pts,
  qualification,
  sameValue,
  valueBars,
} from "@/data/tariff";

const hl = (grade: string) => pts("ib-higher-level", grade);
const sl = (grade: string) => pts("ib-standard-level", grade);

export const metadata = pageMetadata("/ib-ucas-points");

const DATE_PUBLISHED = "2026-06-01";
const DATE_MODIFIED = "2026-12-25";

const FAQ = [
  {
    q: "How many UCAS points is an IB Higher Level Grade 7?",
    a: `An IB Higher Level grade 7 is worth ${hl("7")} UCAS Tariff points, the same as an A-Level A* or a Scottish Advanced Higher A.`,
  },
  {
    q: "How many UCAS points is each IB grade worth?",
    a: `Higher Level: ${gradeList("ib-higher-level")}. Standard Level: ${gradeList("ib-standard-level")}. Grades 2 and 1 carry no Tariff points at either level.`,
  },
  {
    q: "How many UCAS points are the Extended Essay and Theory of Knowledge worth?",
    a: `They are two separate components with their own points. Extended Essay: ${gradeList("ib-extended-essay")}. Theory of Knowledge: ${gradeList("ib-theory-of-knowledge")}.`,
  },
  {
    q: "Does my overall IB Diploma score have UCAS points?",
    a: "No. The overall IB Diploma total carries no Tariff points of its own. Points come from each Higher Level and Standard Level subject, plus the Extended Essay and Theory of Knowledge. Many universities make offers using the overall Diploma score instead of Tariff points, so check the course page.",
  },
];

const ibHL = qualification("ib-higher-level").grades.map(({ grade, points }) => ({
  grade: `HL ${grade}`,
  points,
  eq: sameValue(points, ["a-level", "as-level", "scottish-advanced-higher"]),
}));

const ibSL = qualification("ib-standard-level").grades.map(({ grade, points }) => ({
  grade: `SL ${grade}`,
  points,
  eq: sameValue(points, ["a-level", "as-level", "epq"]),
}));

const ibCore = ["ib-extended-essay", "ib-theory-of-knowledge"].flatMap((id) => {
  const q = qualification(id);
  return q.grades.map(({ grade, points }) => ({ component: q.name, grade, points }));
});

export default function IbUcasPointsPage() {
  return (
    <>
      <Script id="webpage-schema-ib" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `IB UCAS Points, ${CURRENT_CYCLE}`,
          description:
            `UCAS Tariff points for IB Higher Level, Standard Level, Extended Essay and Theory of Knowledge grades for ${CURRENT_CYCLE}.`,
          url: "https://ucascalculator.com/ib-ucas-points",
          datePublished: DATE_PUBLISHED,
          dateModified: DATE_MODIFIED,
          inLanguage: "en-GB",
          about: [
            { "@type": "Thing", "name": "International Baccalaureate Diploma Programme" },
            { "@type": "Thing", "name": "IB Higher Level (IB HL)" },
            { "@type": "Thing", "name": "IB Standard Level (IB SL)" },
            { "@type": "Thing", "name": "Extended Essay" },
            { "@type": "Thing", "name": "Theory of Knowledge" },
          ],
        })}
      </Script>
      <Script id="breadcrumb-schema-ib" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://ucascalculator.com/" },
            { "@type": "ListItem", position: 2, name: "UCAS Tariff Points Calculator", item: "https://ucascalculator.com/" },
            { "@type": "ListItem", position: 3, name: "IB UCAS Points", item: "https://ucascalculator.com/ib-ucas-points" },
          ],
        })}
      </Script>
      <Script id="faq-schema-ib" type="application/ld+json" strategy="afterInteractive">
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
          <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400" aria-hidden>
            <IconIB size={32} />
            <p className="text-xs font-semibold uppercase tracking-wider">IB Diploma Programme Guide</p>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
            IB UCAS Points
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-300">
            UCAS Tariff points for every IB Higher Level and Standard Level grade, plus the Extended
            Essay and Theory of Knowledge, for {CURRENT_CYCLE}.
          </p>
          <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
            <strong>Short answer:</strong> an IB Higher Level grade 7 is {hl("7")} UCAS
            points, the same as an A-Level A*. HL 6 is {hl("6")}, HL 5 is {hl("5")}, HL 4 is {hl("4")} and
            HL 3 is {hl("3")}. At Standard Level, SL 7 is {sl("7")}, SL 6 is {sl("6")}, SL 5 is {sl("5")},
            SL 4 is {sl("4")} and SL 3 is {sl("3")}. The Extended Essay and Theory of Knowledge each have
            their own points.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/#calculator"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
            >
              <IconCalculator size={18} /> Calculate IB total now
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
          {/* HL Table */}
          <section id="ib-hl" aria-labelledby="hl-heading">
            <h2 id="hl-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              IB Higher Level (HL) UCAS Points Grade Table
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              IB Diploma students usually take three Higher Level subjects. Each one is the size of one
              A-Level in the Tariff.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-sm">
                  <caption className="sr-only">IB Higher Level to UCAS points</caption>
                  <thead className="bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50">
                    <tr>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">IB HL grade</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">UCAS points</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">Same points as</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {ibHL.map((r) => (
                      <tr key={r.grade} className="text-zinc-800 dark:text-zinc-100">
                        <td className="px-5 py-3 font-semibold tabular-nums">{r.grade}</td>
                        <td className="px-5 py-3 tabular-nums">
                          <span className="inline-flex rounded-md bg-emerald-50 px-2 py-1 font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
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

          {/* SL Table */}
          <section id="ib-sl" aria-labelledby="sl-heading">
            <h2 id="sl-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              IB Standard Level (SL) UCAS Points Grade Table
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              IB Diploma students usually take three Standard Level subjects. For every grade shown, a
              Standard Level subject is worth half the points of the same Higher Level grade.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-sm">
                  <caption className="sr-only">IB Standard Level to UCAS points</caption>
                  <thead className="bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50">
                    <tr>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">IB SL grade</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">UCAS points</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">Same points as</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {ibSL.map((r) => (
                      <tr key={r.grade} className="text-zinc-800 dark:text-zinc-100">
                        <td className="px-5 py-3 font-semibold tabular-nums">{r.grade}</td>
                        <td className="px-5 py-3 tabular-nums">
                          <span className="inline-flex rounded-md bg-teal-50 px-2 py-1 font-semibold text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">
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

          {/* EE+TOK individual certificates */}
          <section id="ib-core" aria-labelledby="core-heading">
            <h2 id="core-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              Extended Essay + Theory of Knowledge UCAS Points
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              The Extended Essay (EE) and Theory of Knowledge (TOK) are two separate parts of the IB
              Diploma, and each has its own Tariff points. CAS (Creativity, Activity, Service) has none.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-sm">
                  <caption className="sr-only">IB Extended Essay and Theory of Knowledge UCAS points</caption>
                  <thead className="bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50">
                    <tr>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">Component</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">Grade</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">UCAS points</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {ibCore.map((r) => (
                      <tr key={`${r.component}-${r.grade}`} className="text-zinc-800 dark:text-zinc-100">
                        <td className="px-5 py-3 font-semibold">{r.component}</td>
                        <td className="px-5 py-3 font-semibold tabular-nums">{r.grade}</td>
                        <td className="px-5 py-3 tabular-nums">
                          <span className="inline-flex rounded-md bg-emerald-50 px-2 py-1 font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                            {r.points}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <UniversitiesDecideNote />
          </section>

          {/* HL vs A-Level equivalance visual */}
          <section id="equiv" aria-labelledby="equiv-heading">
            <h2 id="equiv-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              IB Higher Level vs A-Level Grade Equivalence Chart
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              Each bar is one grade in one subject. Grades on the same line are worth the same number of
              UCAS points.
            </p>
            <ValueBars rows={valueBars(A_LEVEL_SIZED)} />
          </section>

          {/* Rules */}
          <section id="ib-rules" aria-labelledby="rules-heading">
            <h2 id="rules-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              IB Tariff Counting Rules and Common Application Pitfalls
            </h2>
            <h3 className="mt-6 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Do universities require the full IB Diploma, or can you tariff individual IB subjects?
            </h3>
            <p className="mt-2 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              Every IB HL and SL subject has its own Tariff points, whether or not you complete the full
              Diploma. Many universities make offers using the overall Diploma score instead, and that
              score carries no Tariff points. Always read the offer on the course page.
            </p>
            <h3 className="mt-8 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Which IB components do not count towards the UCAS Tariff?
            </h3>
            <ul role="list" className="mt-3 space-y-2.5 pl-6 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              <li className="relative">
                <span aria-hidden className="absolute -left-6 top-2 h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                <strong>IB CAS hours:</strong> never tariffed.
              </li>
              <li className="relative">
                <span aria-hidden className="absolute -left-6 top-2 h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                <strong>IB HL / SL grade 2 and grade 1:</strong> scores below a pass are not awarded UCAS Tariff points.
              </li>
              <li className="relative">
                <span aria-hidden className="absolute -left-6 top-2 h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                <strong>Non-diploma IB certificates:</strong> a subject taken on its own has the same points as the same grade within the Diploma, but some courses ask for the full Diploma.
              </li>
              </ul>
          </section>

          {/* FAQ */}
          <section id="faq" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              IB UCAS Points — Frequently Asked Questions
            </h2>
            <div className="mt-6 divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
              {FAQ.map((f, i) => (
                <details key={f.q} className="group px-5 py-4" open={i === 0}>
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
              Compare IB to other Level 3 pathways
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
                href="/btec-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconBTEC size={24} className="text-fuchsia-600 dark:text-fuchsia-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-fuchsia-600 dark:text-zinc-50 dark:group-hover:text-fuchsia-400">BTEC UCAS Points Guide</h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">Points for every BTEC National size, compared with A-Levels.</p>
              </Link>
              <Link
                href="/scottish-highers-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconTable size={24} className="text-amber-600 dark:text-amber-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-amber-600 dark:text-zinc-50 dark:group-hover:text-amber-400">Scottish Highers &amp; Adv Higher Guide</h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">Whole-grade Tariff values for Scottish Highers and Advanced Highers.</p>
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
