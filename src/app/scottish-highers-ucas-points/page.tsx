import type { Metadata } from "next";
import { socialMetadata } from "@/lib/seo";
import Script from "next/script";
import Link from "next/link";
import { IconScottish, IconCalculator, IconTable, IconALevel, IconIB } from "@/components/icons";
import { SCOTTISH_HIGHER, SCOTTISH_ADVANCED_HIGHER } from "@/data/tariff";

export const metadata: Metadata = {
  title: "Scottish Highers UCAS Points | Higher and Advanced Higher Table",
  description:
    "Scottish Higher and Advanced Higher UCAS points for grades A to D. Full SQA grade tables and A-Level equivalence for 2025 and 2026 university entry.",
  keywords: [
    "scottish highers ucas points",
    "scottish higher ucas points",
    "advanced higher ucas points",
    "higher vs advanced higher ucas points",
    "sqa ucas points",
    "higher a ucas points",
    "advanced higher a ucas points",
    "scottish 5 highers ucas points total",
    "sqa ucas tariff 2025",
    "advanced higher ucas points b",
  ],
  metadataBase: new URL("https://ucascalculator.com"),
  alternates: { canonical: "/scottish-highers-ucas-points" },
  ...socialMetadata({
    title: "Scottish Highers UCAS Points | Higher and Advanced Higher Table",
    description:
      "Scottish Higher and Advanced Higher UCAS points for grades A to D. Full SQA grade tables and A-Level equivalence for 2025 and 2026 university entry.",
    path: "/scottish-highers-ucas-points",
  }),
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const DATE_PUBLISHED = "2026-06-01";
const DATE_MODIFIED = "2026-08-20";

const FAQ = [
  {
    q: "Do Scottish Highers have different UCAS points for sub-bands within a grade?",
    a: "No. UCAS tariffs Scottish Highers and Advanced Highers by whole grade only, so every A at a given level is worth the same. Higher: A = 33, B = 27, C = 21, D = 15 points. Advanced Higher: A = 56, B = 48, C = 40, D = 32 points.",
  },
  {
    q: "How many UCAS points is an Advanced Higher A?",
    a: "An SQA Advanced Higher A is worth exactly 56 UCAS Tariff points on the 2017 reform scale. This is the maximum value per single subject on the whole UCAS Tariff and equals an A-Level A*, IB HL 7 and BTEC Subsidiary D* on a 1:1 basis.",
  },
  {
    q: "Is a Scottish Higher equivalent to an AS-Level or to an A-Level?",
    a: "In UCAS Tariff size, a single Scottish Higher sits between AS and full A-Level. Higher A = 33 points, which is well above AS-Level A = 20 points and just above A-Level C = 32 points. The standard Scottish progression for university is five Highers in S5, followed by Advanced Highers in S6 — an Advanced Higher is the direct A-Level size equivalent.",
  },
  {
    q: "How does a typical five-Higher S5 profile convert to UCAS points?",
    a: "A strong S5 five-Higher profile of AAAAA (for example) = 5 × 33 points = 165 points total; a mid-strong AABBB profile = 147 points; a common BBBBC profile = 129 points. Add two Advanced Highers in S6 on top (for example AA = 112 points) to reach competitive Russell Group point ranges around 240–280 points total.",
  },
];

const higherEq: Record<string, string> = {
  A: "Just above A-Level C (32); well above AS-Level A (20).",
  B: "Between A-Level D (24) and A-Level C (32).",
  C: "Just above AS-Level A (20); above A-Level E (16).",
  D: "Just below A-Level E (16); above AS-Level D (10).",
};

const advancedEq: Record<string, string> = {
  A: "A-Level A* exactly; BTEC Subsidiary D* exactly; IB HL 7 exactly.",
  B: "A-Level A exactly; BTEC Subsidiary D exactly; IB HL 6 exactly.",
  C: "A-Level B exactly.",
  D: "A-Level C exactly; BTEC Subsidiary M exactly; IB HL 5 exactly.",
};

const higherRows = Object.entries(SCOTTISH_HIGHER).map(([grade, points]) => ({
  grade,
  points,
  eq: higherEq[grade] ?? "",
}));

const advancedRows = Object.entries(SCOTTISH_ADVANCED_HIGHER).map(([grade, points]) => ({
  grade,
  points,
  eq: advancedEq[grade] ?? "",
}));
export default function ScottishHighersPage() {
  return (
    <>
      <Script id="webpage-schema-sc" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Scottish Highers UCAS Points 2025/2026",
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
            Full UCAS Tariff tables for SQA Scottish Highers and Advanced Highers.
            Exact grade-by-grade values for A through D with A-Level equivalence, S5 five-Higher
            profile totals and S6 Advanced Higher stacking guidance for 2025 and 2026 entry.
          </p>
          <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
            <strong>Short answer:</strong> A Scottish Advanced Higher A = 56 points (the
            maximum single-subject value, equal to A-Level A*); Higher A = 33 points,
            Higher B = 27, Higher C = 21, Higher D = 15. A typical S5 five-Higher profile of five
            A results = 165 Tariff points; adding two Advanced Highers at A = +112
            points for a typical S5/S6 combined max of ~277 points.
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
          <section id="band-split" aria-labelledby="band-heading">
            <h2 id="band-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              How Scottish Highers and Advanced Highers Are Tariffed
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              Like A-Levels, BTEC, IB and T-Levels, Scottish SQA qualifications are assigned one
              UCAS Tariff value per grade letter. Highers and Advanced Highers each have their own
              scale: a Higher A is worth 33 points while an Advanced Higher A is worth 56 points.
            </p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-amber-200 bg-amber-50/60 p-5 text-sm leading-7 text-zinc-800 dark:border-amber-500/30 dark:bg-amber-500/5 dark:text-zinc-200">
              <strong className="text-amber-800 dark:text-amber-300">Important caveat:</strong> Make
              sure each Scottish qualification is entered at the right level. Counting an Advanced
              Higher A (56) as a Higher A (33), or the other way round, changes your Tariff by 23
              points for a single subject.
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
                      <th scope="col" className="px-5 py-3 text-left font-semibold">A-Level / AS / EPQ equivalent</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {higherRows.map((r) => (
                      <tr key={r.grade + r.points} className="text-zinc-800 dark:text-zinc-100">
                        <td className="px-5 py-3 font-semibold tabular-nums">{r.grade}</td>
                        <td className="px-5 py-3 tabular-nums">
                          <span className="inline-flex rounded-md bg-amber-50 px-2 py-1 font-semibold text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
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

          {/* Advanced Higher Table */}
          <section id="adv-higher-table" aria-labelledby="adv-heading">
            <h2 id="adv-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              Scottish Advanced Higher UCAS Points (Grade-by-Grade)
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              Advanced Highers are typically sat in S6 and are treated by UCAS as the direct
              Scottish equivalent of a full A-Level sized Level 3 unit.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse text-sm">
                  <caption className="sr-only">Scottish Advanced Higher to UCAS points</caption>
                  <thead className="bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50">
                    <tr>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">Advanced Higher grade</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">UCAS points</th>
                      <th scope="col" className="px-5 py-3 text-left font-semibold">Direct equivalent</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {advancedRows.map((r) => (
                      <tr key={r.grade + r.points} className="text-zinc-800 dark:text-zinc-100">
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
              The bar chart below shows the single-subject 15–56 point range for Advanced Higher
              and Higher grades plotted next to the corresponding A-Level and IB HL grades
              so you can visualise the Scottish progression from Higher to Advanced Higher in the
              context of rUK A-Levels.
            </p>
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <ul role="list" className="space-y-5">
                {[
                  { label: "Adv Higher A / A-Level A* / IB HL 7", bar: 100, points: 56, color: "from-orange-500 via-amber-500 to-yellow-500" },
                  { label: "Adv Higher B / A-Level A / IB HL 6", bar: 85, points: 48, color: "from-amber-500 via-orange-500 to-rose-500" },
                  { label: "Adv Higher C / A-Level B", bar: 71, points: 40, color: "from-amber-500 to-indigo-500" },
                  { label: "Higher A", bar: 59, points: 33, color: "from-indigo-500 to-violet-500" },
                  { label: "Adv Higher D / A-Level C / IB HL 5", bar: 57, points: 32, color: "from-indigo-500 to-fuchsia-500" },
                  { label: "Higher B", bar: 48, points: 27, color: "from-indigo-500 to-sky-500" },
                  { label: "Higher C", bar: 38, points: 21, color: "from-sky-500 to-cyan-500" },
                  { label: "Higher D", bar: 27, points: 15, color: "from-cyan-500 to-teal-500" },
                ].map((row) => (
                  <li key={row.label}>
                    <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-zinc-700 dark:text-zinc-200">
                      <span>{row.label}</span>
                      <span className="tabular-nums">{row.points} pts</span>
                    </div>
                    <div aria-hidden className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                      <div className={`h-full rounded-full bg-gradient-to-r ${row.color}`} style={{ width: `${row.bar}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 5 Highers Profile Examples */}
          <section id="profiles" aria-labelledby="profile-heading">
            <h2 id="profile-heading" className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
              Five-Higher S5 Profile Examples and Total Tariff Points
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              The most common first-round Scottish application to a Scottish university is built
              on five Highers from S5, sometimes topped up by two Advanced Highers in S6 for
              rUK Russell Group or competitive degrees. Below are representative point totals for
              realistic S5 combinations (each subject is worth the Higher grade value shown in
              the table above).
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                { profile: "5 × Higher A (AAAAA)", total: 165, note: "Competitive for Medicine, Law, Oxbridge after Adv Highers", accent: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300" },
                { profile: "5 × Higher AABBB", total: 147, note: "Very strong St Andrews / Edinburgh first-round profile", accent: "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300" },
                { profile: "5 × Higher BBBBC", total: 129, note: "Common clearing / mid-tariff Glasgow / Strathclyde baseline", accent: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" },
              ].map((p) => (
                <div key={p.profile} className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                  <div className={`p-4 text-sm font-semibold ${p.accent}`}>{p.profile}</div>
                  <div className="p-5">
                    <p className="text-xs leading-6 text-zinc-600 dark:text-zinc-400">Total S5 Tariff points:</p>
                    <p className="mt-2 text-3xl font-bold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-50">{p.total}</p>
                    <p className="mt-3 text-xs leading-6 text-zinc-600 dark:text-zinc-400">{p.note}</p>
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
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">A* to E exact A-Level and AS values, direct 1:1 Advanced Higher equivalence.</p>
              </Link>
              <Link
                href="/ib-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconIB size={24} className="text-emerald-600 dark:text-emerald-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-emerald-600 dark:text-zinc-50 dark:group-hover:text-emerald-400">IB UCAS Points Guide</h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">Higher Level, Standard Level and individual EE / TOK certificate IB Tariff values for rUK study.</p>
              </Link>
              <Link
                href="/access-epq-ucas-points"
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <IconTable size={24} className="text-violet-600 dark:text-violet-400" />
                <h3 className="mt-3 text-base font-bold text-zinc-900 group-hover:text-violet-600 dark:text-zinc-50 dark:group-hover:text-violet-400">Access to HE &amp; EPQ Guide</h3>
                <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-400">Mature Access Diploma D/M/P combinations plus EPQ and Welsh Bacc Advanced Skills Challenge Certificate.</p>
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
