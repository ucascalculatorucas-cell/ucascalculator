import { pageMetadata } from "@/lib/pageMeta";
import Script from "next/script";
import Link from "next/link";
import { IconBTEC, IconCalculator, IconTable, IconALevel, IconScottish } from "@/components/icons";
import { ValueBars } from "@/components/ValueBars";
import { UniversitiesDecideNote } from "@/components/UniversitiesDecideNote";
import {
  A_LEVEL_SIZED,
  aLevelSet,
  CERT,
  CURRENT_CYCLE,
  DIPLOMA,
  ED,
  EXT_CERT,
  FOUNDATION,
  gradeList,
  pts,
  qualification,
  sumGrades,
  valueBars,
} from "@/data/tariff";

const ed = (grade: string) => pts(ED, grade);
const single = (grade: string) => pts(EXT_CERT, grade);

export const metadata = pageMetadata("/btec-ucas-points");

const DATE_PUBLISHED = "2026-06-01";
const DATE_MODIFIED = "2026-12-25";

const FAQ = [
  {
    q: "How many UCAS points is a BTEC Distinction (D) vs Distinction* (D*)?",
    a: `It depends on the size of the BTEC. For the Extended Certificate, which is the size of one A-Level, D* is ${single("D*")} points (the same as an A-Level A*) and D is ${single("D")} points (the same as an A-Level A). For the Foundation Diploma, D* is ${pts(FOUNDATION, "D*")} and D is ${pts(FOUNDATION, "D")}.`,
  },
  {
    q: "Is BTEC DDD equal to A-Level AAA in UCAS points?",
    a: `Yes. A BTEC National Extended Diploma at DDD is ${ed("DDD")} UCAS points and AAA at A-Level is ${sumGrades("AAA")}. D*D*D* is ${ed("D*D*D*")} points, the same as A*A*A*. MMM is ${ed("MMM")}, the same as CCC, and PPP is ${ed("PPP")}, the same as EEE.`,
  },
  {
    q: "Which BTEC size do I have?",
    a: "Check the full title on your certificate or statement of results. The BTEC Nationals on this page are the Extended Diploma, Diploma, Foundation Diploma, Extended Certificate and Certificate. If your title is not one of these, use the official UCAS Tariff calculator.",
  },
  {
    q: "Do universities accept BTEC Tariff points the same way they accept A-Levels?",
    a: "Some do and some do not. The points are the same, but each university decides which qualifications it accepts. Some courses ask for certain A-Level subjects alongside or instead of a BTEC, so always check the course page.",
  },
];

/** Largest first. Sizes and points come from the data. */
const SIZES = [
  { id: ED, name: "Extended Diploma", accent: "from-fuchsia-600 to-pink-600" },
  { id: DIPLOMA, name: "Diploma", accent: "from-violet-600 to-fuchsia-600" },
  { id: FOUNDATION, name: "Foundation Diploma", accent: "from-purple-600 to-violet-600" },
  { id: EXT_CERT, name: "Extended Certificate", accent: "from-indigo-600 to-violet-600" },
  { id: CERT, name: "Certificate", accent: "from-sky-600 to-indigo-600" },
].map((s) => {
  const { grades, sizeInALevels } = qualification(s.id);
  return {
    ...s,
    grades,
    sizeInALevels,
    size: `Size of ${sizeInALevels} A-Level${sizeInALevels === "1" ? "" : "s"}`,
  };
});

function SizeTable({ id, name, size, sizeInALevels, grades }: (typeof SIZES)[number]) {
  const title = `${name} UCAS Points`;
  return (
    <section id={id} aria-labelledby={`${id}-heading`}>
      <h3
        id={`${id}-heading`}
        className="mt-6 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
      >
        {title}
      </h3>
      <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
        {size}
      </p>
      <div className="mt-4 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-sm">
            <caption className="sr-only">{title}</caption>
            <thead className="bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50">
              <tr>
                <th scope="col" className="px-5 py-3 text-left font-semibold">BTEC grade</th>
                <th scope="col" className="px-5 py-3 text-left font-semibold">UCAS points</th>
                <th scope="col" className="px-5 py-3 text-left font-semibold">Same points as (A-Levels)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {grades.map((r) => (
                <tr key={r.grade} className="text-zinc-800 dark:text-zinc-100">
                  <td className="px-5 py-3 font-semibold tabular-nums">{r.grade}</td>
                  <td className="px-5 py-3 tabular-nums">
                    <span className="inline-flex rounded-md bg-fuchsia-50 px-2 py-1 font-semibold text-fuchsia-700 dark:bg-fuchsia-500/10 dark:text-fuchsia-300">
                      {r.points}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-xs leading-6 text-zinc-600 dark:text-zinc-400">{aLevelSet(r.points, Number(sizeInALevels)) || "No exact match"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default function BtecUcasPointsPage() {
  return (
    <>
      <Script id="webpage-schema-bt" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `BTEC UCAS Points, ${CURRENT_CYCLE}`,
          description:
            `UCAS Tariff points for every BTEC National size and grade, with A-Level equivalents, for ${CURRENT_CYCLE}.`,
          url: "https://ucascalculator.com/btec-ucas-points",
          datePublished: DATE_PUBLISHED,
          dateModified: DATE_MODIFIED,
          inLanguage: "en-GB",
          about: [
            { "@type": "Thing", "name": "BTEC Nationals" },
          ],
        })}
      </Script>
      <Script id="breadcrumb-schema-bt" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://ucascalculator.com/" },
            { "@type": "ListItem", position: 2, name: "UCAS Tariff Points Calculator", item: "https://ucascalculator.com/" },
            { "@type": "ListItem", position: 3, name: "BTEC UCAS Points", item: "https://ucascalculator.com/btec-ucas-points" },
          ],
        })}
      </Script>
      <Script id="faq-schema-bt" type="application/ld+json" strategy="afterInteractive">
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
          <div className="flex items-center gap-3 text-fuchsia-600 dark:text-fuchsia-400" aria-hidden>
            <IconBTEC size={32} />
            <p className="text-xs font-semibold uppercase tracking-wider">BTEC National Guide</p>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
            BTEC UCAS Points
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-300">
            UCAS Tariff points for every BTEC National size for {CURRENT_CYCLE}: Extended Diploma,
            Diploma, Foundation Diploma, Extended Certificate and Certificate, with the matching
            A-Level grades where there is an exact match.
          </p>
          <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
            <strong>Short answer:</strong> A BTEC Extended Diploma is worth {ed("D*D*D*")}{" "}
            points at D*D*D* (the same as A*A*A*), {ed("DDD")} at DDD (AAA), {ed("MMM")} at MMM (CCC) and{" "}
            {ed("PPP")} at PPP (EEE). A BTEC Extended Certificate, the size of one A-Level, is worth{" "}
            {single("D*")} points at D*, the same as an A-Level A*.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/#calculator"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
            >
              <IconCalculator size={18} /> Calculate BTEC total now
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
          <section id="sizes" aria-labelledby="sizes-heading">
            <h2
              id="sizes-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              BTEC Package Sizes
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              BTEC Nationals come in five sizes. The bigger the qualification, the more points each
              overall grade is worth. For the Extended Certificate, the size of one A-Level, the points
              are {gradeList(EXT_CERT)}.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {SIZES.map((s) => (
                <div key={s.name} className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                  <div aria-hidden className={`h-1 w-full bg-gradient-to-r ${s.accent}`} />
                  <div className="p-5">
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-50">{s.name}</h3>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{s.size}</p>
                    <p className="mt-3 font-semibold tabular-nums text-fuchsia-700 dark:text-fuchsia-400">{s.grades[0].grade} = {s.grades[0].points}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {SIZES.map((s) => (
            <SizeTable key={s.id} {...s} />
          ))}
          <UniversitiesDecideNote />

          {/* A-Level Equivalence Bars */}
          <section id="a-level-equiv" aria-labelledby="equiv-heading">
            <h2
              id="equiv-heading"
              className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              BTEC to A-Level Equivalence
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              The Extended Certificate is the same size as one A-Level, so this chart compares it grade
              by grade with A-Levels, IB Higher Level and Scottish Advanced Highers.
            </p>
            <ValueBars rows={valueBars(A_LEVEL_SIZED)} />
          </section>

          {/* FAQ */}
          <section id="faq" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              Frequently Asked Questions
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
              Compare Other Pathways
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <Link
                href="/a-level-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconALevel size={24} className="text-indigo-600 dark:text-indigo-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-50 dark:group-hover:text-indigo-400">A-Level Guide</h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">A-Level and AS points for every grade, with three-subject totals.</p>
              </Link>
              <Link
                href="/scottish-highers-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconScottish size={24} className="text-amber-600 dark:text-amber-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-amber-600 dark:text-zinc-50 dark:group-hover:text-amber-400">Scottish Highers Guide</h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">Whole-grade values for Higher and Advanced Higher grades A through D.</p>
              </Link>
              <Link
                href="/access-epq-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconTable size={24} className="text-violet-600 dark:text-violet-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-violet-600 dark:text-zinc-50 dark:group-hover:text-violet-400">Access &amp; EPQ Guide</h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">Access Diploma credit combinations, plus EPQ and Welsh Bacc points.</p>
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
