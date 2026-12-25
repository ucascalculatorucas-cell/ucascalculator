import Script from "next/script";
import Link from "next/link";
import UcasCalculator from "@/components/UcasCalculator";
import { pageMetadata } from "@/lib/pageMeta";
import { UniversitiesDecideNote } from "@/components/UniversitiesDecideNote";
import {
  ACCESS,
  accessPoints,
  BENCHMARKS,
  CURRENT_CYCLE,
  DIPLOMA,
  ED,
  EXT_CERT,
  gradeList,
  pts,
  sumGrades,
  T_PASS_HIGH,
  T_PASS_LOW,
  TARIFF_TABLES_NAME,
} from "@/data/tariff";

const a = (grade: string) => pts("a-level", grade);
const ed = (grade: string) => pts(ED, grade);
const t = (grade: string) => pts("t-level", grade);
/** "BBC = total" for each set of A-Level grades. */
const totals = (...sets: string[]) => sets.map((g) => `${g} = ${sumGrades(g)}`).join(", ");
import {
  IconCalculator,
  IconTable,
  IconALevel,
  IconBTEC,
  IconIB,
  IconScottish,
  IconTLevel,
  IconAccess,
  IconClipboard,
  IconTarget,
  IconSearch,
  IconPlus,
  IconCheck,
  IconShieldCheck,
  IconBolt,
  IconPuzzle,
  IconGift,
} from "@/components/icons";

export const metadata = pageMetadata("/");

const DATE_PUBLISHED = "2026-01-15";
const DATE_MODIFIED = "2026-12-25";

const FAQ = [
  {
    q: "What are UCAS Tariff points and how does the Tariff system work?",
    a: `UCAS Tariff points turn the grades from different Level 3 qualifications into numbers, so universities can compare them. For example, an A-Level A* is worth ${a("A*")} points, and so is a BTEC Extended Certificate at D*. Some courses ask for grades (such as AAA) and others ask for a points total (such as ${sumGrades("ABB")}).`,
  },
  {
    q: "How many UCAS points is AAA, A*A*A*, AAB, BBB, BBC or BCC at A-Level?",
    a: `For ${CURRENT_CYCLE}: ${totals("A*A*A*", "A*A*A", "A*AA", "AAA", "AAB", "ABB", "BBB", "BBC", "BCC")}. Many courses also ask for certain subjects or grades, so the points total alone is not always enough.`,
  },
  {
    q: "Do BTEC Nationals count the same as A-Levels in the UCAS Tariff?",
    a: `They are worth the same when the size and level match. The Extended Certificate is the size of one A-Level: ${gradeList(EXT_CERT)}. The Extended Diploma is the size of three A-Levels, so D*D*D* is ${ed("D*D*D*")} points, the same as A*A*A*. Each university decides whether it accepts a BTEC for a course.`,
  },
  {
    q: "What is the difference between the old UCAS Tariff (pre-2017) and the new one?",
    a: `UCAS replaced the old scale for 2017 entry. The old numbers were much larger. On the current Tariff an A-Level A* is ${a("A*")} points and AAA is ${sumGrades("AAA")}. If a calculator shows a much higher number for an A*, it is using the retired scale.`,
  },
  {
    q: `What are ${sumGrades("BBC")}, ${sumGrades("BBB")}, ${sumGrades("ABB")} and ${sumGrades("AAA")} UCAS points in A-Level grades?`,
    a: `With three A-Levels: ${totals("CCC", "BCC", "BBC", "BBB", "ABB", "AAB", "AAA", "A*AA", "A*A*A", "A*A*A*")}. In a BTEC Extended Diploma, MMM is ${ed("MMM")}, DMM is ${ed("DMM")}, DDM is ${ed("DDM")}, DDD is ${ed("DDD")} and D*D*D* is ${ed("D*D*D*")}.`,
  },
  {
    q: "How many UCAS points are Scottish Highers and Advanced Highers worth?",
    a: `Each grade has one value. Higher: ${gradeList("scottish-higher")}. Advanced Higher: ${gradeList("scottish-advanced-higher")}. Check each course page, because some universities only count one level or a set combination of both.`,
  },
  {
    q: "Does an EPQ or Welsh Baccalaureate count towards my UCAS Tariff offer?",
    a: `Both have UCAS points. EPQ: ${gradeList("epq")}. Welsh Baccalaureate Advanced Skills Challenge Certificate: ${gradeList("welsh-bacc-advanced-skills-challenge")}. Each university decides whether they count towards an offer, so check the course page.`,
  },
  {
    q: "How many UCAS points do I need for Clearing?",
    a: "There is no single number. Each university sets its own Clearing requirements for each course, and they can change from day to day in August. Check the course listing or call the university.",
  },
  {
    q: "Is there a maximum number of UCAS Tariff points universities accept?",
    a: `UCAS does not set a maximum, but many universities only count the equivalent of three A-Levels. Three A-Levels at A*A*A* are worth ${sumGrades("A*A*A*")} points, and an EPQ at A* adds ${pts("epq", "A*")} if the university counts it.`,
  },
];

export default function Home() {
  return (
    <>
      {/* JSON-LD Structured Data */}
      <Script id="website-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "UCASCalculator.com",
          url: "https://ucascalculator.com/",
          inLanguage: "en-GB",
          publisher: {
            "@type": "Organization",
            name: "Calc Digital Ltd",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Suite 221, 123 New Oxford Street",
              addressLocality: "London",
              postalCode: "WC1A 1HH",
              addressCountry: "GB",
            },
          },
          potentialAction: {
            "@type": "SearchAction",
            target:
              "https://ucascalculator.com/#table?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        })}
      </Script>

      <Script id="webpage-schema-hp" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `UCAS Points Calculator, ${CURRENT_CYCLE}`,
          description:
            `UCAS points calculator and Tariff table for ${CURRENT_CYCLE}: A-Level, BTEC Nationals, IB, Scottish Highers and Advanced Highers, T-Levels, Access to HE and EPQ.`,
          url: "https://ucascalculator.com/",
          datePublished: DATE_PUBLISHED,
          dateModified: DATE_MODIFIED,
          inLanguage: "en-GB",
          isPartOf: {
            "@type": "WebSite",
            name: "UCASCalculator.com",
            url: "https://ucascalculator.com/",
          },
          reviewedBy: {
            "@type": "Organization",
            name: "UCASCalculator.com editorial",
          },
          about: [
            { "@type": "Thing", "name": "UCAS Tariff points" },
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

      <Script id="faq-schema-hp" type="application/ld+json" strategy="afterInteractive">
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

      <div className="bg-zinc-50 text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-50">
        {/* ============ HERO / ABOVE THE FOLD ============ */}
        <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-white via-indigo-50/40 to-zinc-50 dark:border-zinc-800 dark:from-zinc-950 dark:via-indigo-950/20 dark:to-zinc-950">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(99,102,241,0.14),transparent_55%),radial-gradient(circle_at_bottom_left,_rgba(168,85,247,0.12),transparent_50%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute right-4 top-8 hidden h-40 w-40 opacity-[0.08] sm:right-8 sm:h-56 sm:w-56 lg:h-64 lg:w-64 dark:opacity-[0.12]"
          >
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="gradA" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#4F46E5" />
                  <stop offset="0.5" stopColor="#7C3AED" />
                  <stop offset="1" stopColor="#D946EF" />
                </linearGradient>
              </defs>
              <rect x="20" y="28" width="160" height="144" rx="18" fill="url(#gradA)" />
              <rect x="30" y="42" width="140" height="20" rx="6" fill="white" fillOpacity="0.18" />
              <rect x="30" y="74" width="90" height="12" rx="6" fill="white" fillOpacity="0.28" />
              <rect x="30" y="94" width="120" height="12" rx="6" fill="white" fillOpacity="0.22" />
              <rect x="30" y="122" width="140" height="38" rx="10" fill="white" fillOpacity="0.14" />
              <circle cx="160" cy="141" r="16" fill="white" fillOpacity="0.22" />
              <path d="M154 141 L159 146 L167 137" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <text x="40" y="146" fill="white" fillOpacity="0.95" fontFamily="ui-sans-serif,system-ui" fontSize="22" fontWeight="800">{sumGrades("AAA")}</text>
              <text x="40" y="120" fill="white" fillOpacity="0.75" fontFamily="ui-sans-serif,system-ui" fontSize="9" fontWeight="600">AAA = {sumGrades("AAA")} PTS</text>
            </svg>
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-10 left-4 hidden h-28 w-28 rotate-[-8deg] opacity-[0.07] sm:bottom-16 sm:left-8 sm:h-40 sm:w-40 dark:opacity-[0.11]"
          >
            <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="gradB" x1="0" y1="160" x2="160" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#D946EF" />
                  <stop offset="1" stopColor="#4F46E5" />
                </linearGradient>
              </defs>
              <rect x="10" y="10" width="140" height="140" rx="22" stroke="url(#gradB)" strokeWidth="10" strokeDasharray="2 6" fill="none" />
              <path d="M40 78 L60 98 L120 56" stroke="url(#gradB)" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="relative mx-auto w-full max-w-6xl px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-10 lg:px-8 lg:pb-16 lg:pt-12">
            <div className="flex flex-col items-center text-center">
              <h1 className="mt-1.5 max-w-[1000px] text-3xl font-bold leading-[1.1] tracking-tight sm:mt-2 sm:text-4xl md:text-5xl lg:text-6xl dark:text-zinc-50">
                UCAS Points Calculator
              </h1>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-600 sm:mt-3 sm:text-base md:text-lg dark:text-zinc-300">
                Add up your UCAS points for A-Levels, BTEC, IB, Scottish Highers, T-Levels, Access to HE and EPQ. Tariff values for {CURRENT_CYCLE}.
              </p>
            </div>

            <div className="mx-auto mt-6 w-full sm:mt-8">
            <div id="calculator" aria-label="UCAS Tariff Points Calculator widget">
              <UcasCalculator />
            </div>
          </div>
          </div>
        </section>

        {/* ============ ARTICLE / CONTENT CONTAINER ============ */}
        <article className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
          <div className="space-y-12 sm:space-y-16">
            {/* A. WHAT IS UCAS TARIFF */}
            <section id="about-tool" aria-labelledby="about-heading">
              <h2
                id="about-heading"
                className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl md:text-3xl dark:text-zinc-50"
              >
                What Are UCAS Tariff Points?
              </h2>
              <p className="mt-3 text-sm leading-7 text-zinc-700 sm:mt-4 sm:text-base dark:text-zinc-300">
                UCAS Tariff points are a number given to each grade in most Level 3 qualifications, so
                universities can compare students who took different courses. {a("A*")} points means the
                same thing whether it came from an A-Level A*, a BTEC Extended Certificate at D*, an IB
                Higher Level 7 or a Scottish Advanced Higher A.
              </p>
              <p className="mt-2.5 text-sm leading-7 text-zinc-700 sm:mt-3 sm:text-base dark:text-zinc-300">
                The calculator above adds up the points for each grade you enter. To look up a single
                grade, open the{" "}
                <Link
                  href="/ucas-tariff-points-table"
                  className="font-medium text-indigo-600 underline underline-offset-2 dark:text-indigo-400"
                >
                  full UCAS Tariff table
                </Link>{" "}
                or go straight to a guide, such as the{" "}
                <Link
                  href="/a-level-ucas-points"
                  className="font-medium text-indigo-600 underline underline-offset-2 dark:text-indigo-400"
                >
                  A-Level UCAS points guide
                </Link>{" "}
                if you are taking A-Levels.
              </p>
              <h3
                id="tariff-scale-2017-reform"
                className="mt-6 text-lg font-bold tracking-tight text-zinc-900 sm:mt-8 sm:text-xl dark:text-zinc-50"
              >
                The Current UCAS Tariff
              </h3>
              <p className="mt-2.5 text-sm leading-7 text-zinc-700 sm:mt-3 sm:text-base dark:text-zinc-300">
                Every value on UCASCalculator.com comes from one set of figures checked against the UCAS{" "}
                {TARIFF_TABLES_NAME}. UCAS replaced its old, much larger scale for 2017 entry. If another
                site shows a far higher number than {a("A*")} for an A-Level A*, it is using the old scale.
              </p>
              <h3
                id="what-qualifications-count-towards-tariff"
                className="mt-6 text-lg font-bold tracking-tight text-zinc-900 sm:mt-8 sm:text-xl dark:text-zinc-50"
              >
                Which Qualifications Count Towards the UCAS Tariff?
              </h3>
              <p className="mt-2.5 text-sm leading-7 text-zinc-700 sm:mt-3 sm:text-base dark:text-zinc-300">
                Our calculator covers A-Levels and AS-Levels, the five BTEC National sizes (Extended
                Diploma, Diploma, Foundation Diploma, Extended Certificate and Certificate), T-Levels, IB
                Higher Level and Standard Level subjects, the IB Extended Essay and Theory of Knowledge,
                Scottish Highers and Advanced Highers, Access to HE Diplomas, the EPQ, Core Maths and the
                Welsh Baccalaureate Advanced Skills Challenge Certificate. Other qualifications have
                points too. If yours is not here, use the official UCAS Tariff calculator. GCSEs do not
                have UCAS points.
              </p>
            </section>

            {/* B. HOW TO CALCULATE UCAS POINTS — 5 STEPS */}
            <section id="how-to-calculate" aria-labelledby="calc-heading" className="relative">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-3xl -z-10 bg-[linear-gradient(rgba(99,102,241,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.04)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)] dark:[mask-image:radial-gradient(ellipse_at_center,rgba(255,255,255,0.6)_40%,transparent_75%)]"
              />
              <h2
                id="calc-heading"
                className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl md:text-3xl dark:text-zinc-50"
              >
                How to Calculate UCAS Tariff Points Step by Step
              </h2>
              <p className="mt-3 text-sm leading-7 text-zinc-700 sm:mt-4 sm:text-base dark:text-zinc-300">
                You can work out your UCAS points in five steps. The calculator above does the adding for
                you.
              </p>
              <ol
                role="list"
                className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:gap-5 sm:grid-cols-2 lg:grid-cols-5"
              >
                {[
                  {
                    Icon: IconClipboard,
                    title: "List Level 3 quals",
                    body: "List every A-Level, BTEC, IB, Higher, T-Level, Access unit and EPQ.",
                  },
                  {
                    Icon: IconTarget,
                    title: "Note exact grades",
                    body: "Predicted or achieved — include Higher vs Advanced Higher (Scotland) and D/M/P count (Access).",
                  },
                  {
                    Icon: IconSearch,
                    title: "Lookup Tariff values",
                    body: "Find each grade in the UCAS Tariff table.",
                  },
                  {
                    Icon: IconPlus,
                    title: "Add the points",
                    body: "Add every value together. The calculator does this as you go.",
                  },
                  {
                    Icon: IconCheck,
                    title: "Check course rules",
                    body: "Cross-check against university rules (EPQ exclusions, AS restrictions).",
                  },
                ].map((s, i) => (
                  <li
                    key={s.title}
                    className="relative rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-5 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <div className="absolute -top-3 -left-2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-[12px] font-bold text-white shadow-md ring-2 ring-white dark:ring-zinc-950">
                      {i + 1}
                    </div>
                    <div className="text-indigo-600 dark:text-indigo-400" aria-hidden>
                      <s.Icon size={28} />
                    </div>
                    <h3 className="mt-2.5 text-sm font-semibold text-zinc-900 sm:mt-3 dark:text-zinc-50">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {s.body}
                    </p>
                  </li>
                ))}
              </ol>
              <h3
                id="common-tariff-counting-rules"
                className="mt-8 text-lg font-bold tracking-tight text-zinc-900 sm:mt-10 sm:text-xl dark:text-zinc-50"
              >
                Important UCAS Tariff Counting Rules Applicants Often Miss
              </h3>
              <ul role="list" className="mt-3 space-y-2.5 pl-5 text-sm leading-7 text-zinc-700 sm:mt-4 sm:space-y-3 sm:pl-6 sm:text-base dark:text-zinc-300">
                <li className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-6 top-2 h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400"
                  />
                  <strong className="text-zinc-900 dark:text-zinc-50">Same-subject AS + A-Level double-count rule.</strong> If you hold both in the same subject, only the higher one counts. With AS Maths B ({pts("as-level", "B")} points) and A-Level Maths B ({a("B")} points), you count {a("B")}.
                </li>
                <li className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-6 top-2 h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400"
                  />
                  <strong className="text-zinc-900 dark:text-zinc-50">Qualification size matters.</strong> A BTEC National Extended Diploma is the size of three A-Levels, a Diploma is the size of two and an Extended Certificate is the size of one. A top grade is worth {ed("D*D*D*")}, {pts(DIPLOMA, "D*D*")} and {pts(EXT_CERT, "D*")} points.
                </li>
                <li className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-6 top-2 h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400"
                  />
                  <strong className="text-zinc-900 dark:text-zinc-50">University capping and offer rules are separate from UCAS.</strong> UCAS publishes the points values, but each university decides which qualifications and what maximum combined score it will accept towards a specific course offer. A Tariff total alone is never a formal guarantee of an offer.
                </li>
                <li className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-6 top-2 h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400"
                  />
                  <strong className="text-zinc-900 dark:text-zinc-50">Scottish Highers and Advanced Highers have different values.</strong> A Higher A is worth {pts("scottish-higher", "A")} points and an Advanced Higher A is worth {pts("scottish-advanced-higher", "A")}, so enter each one at the right level.
                </li>
                <li className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-6 top-2 h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400"
                  />
                  <strong className="text-zinc-900 dark:text-zinc-50">Access to HE Diplomas use your credits, not a single grade.</strong> Your points depend on how many of the {ACCESS.gradedCredits} graded credits are Distinction, Merit or Pass. All at Distinction is {accessPoints(45, 0, 0)} points and all at Pass is {accessPoints(0, 0, 45)}. The calculator covers all {ACCESS.profiles.length} published combinations.
                </li>
              </ul>
            </section>

            {/* C. SUPPORTED QUALIFICATIONS — TOPICAL CLUSTER 2 (long tail KWs) */}
            <section id="qualifications" aria-labelledby="quals-heading">
              <h2
                id="quals-heading"
                className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl md:text-3xl dark:text-zinc-50"
              >
                UCAS Tariff Points by Qualification Pathway
              </h2>
              <p className="mt-3 text-sm leading-7 text-zinc-700 sm:mt-4 sm:text-base dark:text-zinc-300">
                The main points for each type of qualification, with a link to the full guide.
              </p>

              <div className="mt-6 grid gap-3 sm:mt-8 sm:gap-5 lg:gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    Key: "a-level",
                    Icon: IconALevel,
                    title: "A-Level & AS-Level UCAS Points",
                    tint: "text-indigo-600 dark:text-indigo-400",
                    lines: [
                      `A-Level: ${gradeList("a-level")}`,
                      `AS-Level: ${gradeList("as-level")}`,
                      "AS and A-Level in the same subject: only the higher counts",
                    ],
                    linkHref: "/a-level-ucas-points",
                    linkLabel: "Open full A-Level guide →",
                  },
                  {
                    Key: "btec-diploma",
                    Icon: IconBTEC,
                    title: "BTEC National UCAS Points",
                    tint: "text-fuchsia-600 dark:text-fuchsia-400",
                    lines: [
                      `Extended Diploma D*D*D* = ${ed("D*D*D*")} (same as A*A*A*)`,
                      `Extended Certificate: ${gradeList(EXT_CERT)}`,
                      "Also covers Diploma, Foundation Diploma and Certificate",
                    ],
                    linkHref: "/btec-ucas-points",
                    linkLabel: "Open full BTEC guide →",
                  },
                  {
                    Key: "ib",
                    Icon: IconIB,
                    title: "IB HL & SL UCAS Points",
                    tint: "text-emerald-600 dark:text-emerald-400",
                    lines: [
                      `HL: ${gradeList("ib-higher-level")}`,
                      `SL: ${gradeList("ib-standard-level")}`,
                      `Extended Essay: ${gradeList("ib-extended-essay")}`,
                      `Theory of Knowledge: ${gradeList("ib-theory-of-knowledge")}`,
                    ],
                    linkHref: "/ib-ucas-points",
                    linkLabel: "Open full IB guide →",
                  },
                  {
                    Key: "scottish-higher",
                    Icon: IconScottish,
                    title: "Scottish Higher & Adv Higher UCAS Points",
                    tint: "text-amber-600 dark:text-amber-400",
                    lines: [
                      `Advanced Higher: ${gradeList("scottish-advanced-higher")}`,
                      `Higher: ${gradeList("scottish-higher")}`,
                    ],
                    linkHref: "/scottish-highers-ucas-points",
                    linkLabel: "Open full Scottish guide →",
                  },
                  {
                    Key: "t-level",
                    Icon: IconTLevel,
                    title: "T-Level UCAS Points",
                    tint: "text-rose-600 dark:text-rose-400",
                    lines: [
                      `Distinction* = ${t("Distinction*")}, Distinction = ${t("Distinction")}, Merit = ${t("Merit")}`,
                      `${T_PASS_HIGH} = ${t(T_PASS_HIGH)}`,
                      `${T_PASS_LOW} = ${t(T_PASS_LOW)}`,
                    ],
                    linkHref: "/t-level-ucas-points",
                    linkLabel: "Open full T-Level guide →",
                  },
                  {
                    Key: "access-to-he",
                    Icon: IconAccess,
                    title: "Access to HE & EPQ UCAS Points",
                    tint: "text-violet-600 dark:text-violet-400",
                    lines: [
                      `Access to HE: ${ACCESS.min} to ${ACCESS.max} points from ${ACCESS.gradedCredits} graded credits`,
                      `EPQ: ${gradeList("epq")}`,
                      "Not every university counts the EPQ",
                    ],
                    linkHref: "/access-epq-ucas-points",
                    linkLabel: "Open Access + EPQ guide →",
                  },
                ].map((c) => (
                  <div
                    key={c.title}
                    className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5 lg:p-6 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <div
                      aria-hidden
                      className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${
                        c.Key === "a-level"
                          ? "from-indigo-500 via-violet-500 to-indigo-500"
                          : c.Key === "btec-diploma"
                          ? "from-fuchsia-500 via-pink-500 to-fuchsia-500"
                          : c.Key === "ib"
                          ? "from-emerald-500 via-teal-500 to-emerald-500"
                          : c.Key === "scottish-higher"
                          ? "from-amber-500 via-orange-500 to-amber-500"
                          : c.Key === "t-level"
                          ? "from-rose-500 via-red-500 to-rose-500"
                          : "from-violet-500 via-indigo-500 to-violet-500"
                      }`}
                    />
                    <div className={`${c.tint} mt-1`} aria-hidden>
                      <c.Icon size={24} className="sm:hidden" />
                      <c.Icon size={28} className="hidden sm:block" />
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-zinc-900 sm:text-base dark:text-zinc-50">
                      {c.title}
                    </h3>
                    <ul
                      role="list"
                      className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-zinc-600 sm:mt-3 sm:text-xs dark:text-zinc-400"
                    >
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
                    <Link
                      href={c.linkHref}
                      className="mt-4 inline-flex text-xs font-semibold text-indigo-600 sm:text-sm dark:text-indigo-400"
                    >
                      {c.linkLabel}
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* D. WHY USE OUR CALCULATOR — E-E-A-T SIGNALS */}
            <section id="why-use" aria-labelledby="why-heading">
              <h2
                id="why-heading"
                className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl md:text-3xl dark:text-zinc-50"
              >
                Why Use UCASCalculator.com
              </h2>
              <p className="mt-3 text-sm leading-7 text-zinc-700 sm:mt-4 sm:text-base dark:text-zinc-300">
                UCASCalculator.com is free, independent and not affiliated with UCAS.
              </p>
              <div className="mt-6 grid gap-3 sm:mt-8 sm:gap-4 lg:gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    Icon: IconShieldCheck,
                    title: "One checked set of values",
                    body: `Every page uses the same figures, checked against the UCAS ${TARIFF_TABLES_NAME}.`,
                    accent: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300",
                  },
                  {
                    Icon: IconBolt,
                    title: "Local, instant results",
                    body: "The calculator runs in your browser. The grades you enter are not sent to us.",
                    accent: "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300",
                  },
                  {
                    Icon: IconPuzzle,
                    title: "The main qualifications",
                    body: "A-Level, AS-Level, BTEC Nationals, T-Levels, IB, Scottish Highers, Access to HE, EPQ, Core Maths and Welsh Bacc.",
                    accent: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
                  },
                  {
                    Icon: IconGift,
                    title: "Open to every user",
                    body: "No account creation, no CAPTCHA, no email signup wall, no subscription. The calculator and full Tariff table are open to every student, parent, tutor and advisor.",
                    accent: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
                  },
                ].map((c) => (
                  <div
                    key={c.title}
                    className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-transparent blur-2xl group-hover:from-indigo-500/20 group-hover:via-fuchsia-500/15"
                    />
                    <div className={`inline-flex h-9 w-9 items-center justify-center rounded-xl sm:h-10 sm:w-10 ${c.accent}`} aria-hidden>
                      <c.Icon size={20} className="sm:hidden" />
                      <c.Icon size={22} className="hidden sm:block" />
                    </div>
                    <h3 className="mt-3 text-xs font-bold text-zinc-900 sm:text-sm dark:text-zinc-50">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-zinc-600 sm:text-xs dark:text-zinc-400">
                      {c.body}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* E. REFERENCE BENCHMARKS */}
            <section id="benchmarks" aria-labelledby="bench-heading">
              <h2
                id="bench-heading"
                className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl md:text-3xl dark:text-zinc-50"
              >
                Common UCAS Points Totals
              </h2>
              <p className="mt-3 text-sm leading-7 text-zinc-700 sm:mt-4 sm:text-base dark:text-zinc-300">
                These are the totals for common sets of three A-Level grades, with BTEC and T-Level
                results that are worth exactly the same.
              </p>

              <div className="mt-5 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm sm:mt-6 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="overflow-x-auto">
                  <table className="min-w-full border-collapse text-xs sm:text-sm">
                    <caption className="sr-only">
                      UCAS points for common A-Level grade sets, {CURRENT_CYCLE}
                    </caption>
                    <thead className="bg-zinc-100 dark:bg-zinc-800">
                      <tr>
                        <th scope="col" className="px-3 py-2.5 text-left font-semibold text-zinc-900 sm:px-4 sm:py-3 dark:text-zinc-50">
                          UCAS points
                        </th>
                        <th scope="col" className="px-3 py-2.5 text-left font-semibold text-zinc-900 sm:px-4 sm:py-3 dark:text-zinc-50">
                          Three A-Levels
                        </th>
                        <th scope="col" className="px-3 py-2.5 text-left font-semibold text-zinc-900 sm:px-4 sm:py-3 dark:text-zinc-50">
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
              <UniversitiesDecideNote />
            </section>

            {/* F. POPULAR GUIDES CTA GRID (deep links) */}
            <section id="tools" aria-labelledby="tools-heading">
              <h2
                id="tools-heading"
                className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl md:text-3xl dark:text-zinc-50"
              >
                Popular UCAS Tariff Guides and Reference Pages
              </h2>
              <p className="mt-3 text-sm leading-7 text-zinc-700 sm:mt-4 sm:text-base dark:text-zinc-300">
                Open the guide for your qualification, or use the full Tariff table to search and sort
                every grade.
              </p>
              <div className="mt-6 grid gap-3 sm:mt-8 sm:gap-4 lg:gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    href: "/a-level-ucas-points",
                    Icon: IconALevel,
                    badge: "Guide",
                    title: "A-Level Tariff Points Lookup",
                    desc: "A-Level and AS-Level points for every grade, three-subject totals and counting rules.",
                    cta: "View A-Level guide →",
                    accent: "from-blue-600 to-sky-600",
                  },
                  {
                    href: "/btec-ucas-points",
                    Icon: IconBTEC,
                    badge: "Guide",
                    title: "BTEC National Tariff Points Lookup",
                    desc: "Points for every BTEC National size, from Extended Diploma to Certificate, compared with A-Levels.",
                    cta: "View BTEC guide →",
                    accent: "from-fuchsia-600 to-pink-600",
                  },
                  {
                    href: "/ib-ucas-points",
                    Icon: IconIB,
                    badge: "Guide",
                    title: "IB HL & SL Tariff Points Lookup",
                    desc: "Points for every HL and SL grade, plus the Extended Essay and Theory of Knowledge.",
                    cta: "View IB guide →",
                    accent: "from-emerald-600 to-teal-600",
                  },
                  {
                    href: "/t-level-ucas-points",
                    Icon: IconTLevel,
                    badge: "Guide",
                    title: "T-Level Tariff Points Lookup",
                    desc: "Points for every overall T-Level grade, compared with three A-Levels.",
                    cta: "View T-Level guide →",
                    accent: "from-rose-600 to-orange-600",
                  },
                  {
                    href: "/scottish-highers-ucas-points",
                    Icon: IconScottish,
                    badge: "Guide",
                    title: "Scottish Higher & Adv Higher Tariff",
                    desc: "Points for every Higher and Advanced Higher grade from A to D.",
                    cta: "View Scottish guide →",
                    accent: "from-amber-600 to-orange-600",
                  },
                  {
                    href: "/access-epq-ucas-points",
                    Icon: IconCalculator,
                    badge: "Guide",
                    title: "Access to HE & EPQ Tariff Points",
                    desc: "Points for every Access to HE credit combination and every EPQ grade.",
                    cta: "View Access+EPQ guide →",
                    accent: "from-orange-600 to-red-600",
                  },
                ].map((card) => (
                  <Link
                    key={card.href}
                    href={card.href}
                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 sm:p-5 lg:p-6 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-900/60"
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${card.accent} text-white shadow-sm sm:h-11 sm:w-11`}
                        aria-hidden
                      >
                        <card.Icon size={20} className="sm:hidden" />
                        <card.Icon size={22} className="hidden sm:block" />
                      </div>
                      <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-700 ring-1 ring-inset ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700">
                        {card.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-zinc-900 group-hover:text-indigo-600 sm:mt-5 sm:text-lg dark:text-zinc-50 dark:group-hover:text-indigo-400">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-zinc-600 sm:text-sm dark:text-zinc-400">
                      {card.desc}
                    </p>
                    <div className="mt-4 inline-flex text-xs font-semibold text-indigo-600 sm:mt-5 sm:text-sm dark:text-indigo-400">
                      {card.cta}
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* F3. COMPANY & REFERENCE PAGES — About Us, Contact, Full Tariff Table */}
            <section id="company" aria-labelledby="company-heading">
              <h2
                id="company-heading"
                className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl md:text-3xl dark:text-zinc-50"
              >
                More UCAS Resources &amp; Company
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-700 sm:mt-3 sm:text-base dark:text-zinc-300">
                The full Tariff table, who we are and how to contact us.
              </p>
              <div className="mt-5 grid gap-3 sm:mt-6 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Link
                  href="/ucas-tariff-points-table"
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 sm:p-5 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-900/60"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500"
                  />
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm sm:h-11 sm:w-11" aria-hidden>
                    <IconTable size={20} className="sm:hidden" />
                    <IconTable size={22} className="hidden sm:block" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-zinc-900 group-hover:text-indigo-600 sm:mt-5 sm:text-lg dark:text-zinc-50 dark:group-hover:text-indigo-400">
                    Full UCAS Tariff Points Table
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-zinc-600 sm:text-sm dark:text-zinc-400">
                    Search, filter and sort every qualification and grade in one table for {CURRENT_CYCLE}.
                  </p>
                  <span className="mt-4 inline-flex text-xs font-semibold text-indigo-600 sm:text-sm dark:text-indigo-400">
                    Open Tariff table →
                  </span>
                </Link>

                <Link
                  href="/about-us"
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 sm:p-5 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-900/60"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-500"
                  />
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-sm sm:h-11 sm:w-11" aria-hidden>
                    <IconShieldCheck size={20} className="sm:hidden" />
                    <IconShieldCheck size={22} className="hidden sm:block" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-zinc-900 group-hover:text-indigo-600 sm:mt-5 sm:text-lg dark:text-zinc-50 dark:group-hover:text-indigo-400">
                    About UCASCalculator.com
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-zinc-600 sm:text-sm dark:text-zinc-400">
                    Who runs UCASCalculator.com, how we check Tariff values and how to report an error.
                  </p>
                  <span className="mt-4 inline-flex text-xs font-semibold text-indigo-600 sm:text-sm dark:text-indigo-400">
                    About the team →
                  </span>
                </Link>

                <Link
                  href="/contact-us"
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 sm:p-5 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-900/60"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500"
                  />
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-600 to-orange-600 text-white shadow-sm sm:h-11 sm:w-11" aria-hidden>
                    <IconBolt size={20} className="sm:hidden" />
                    <IconBolt size={22} className="hidden sm:block" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-zinc-900 group-hover:text-indigo-600 sm:mt-5 sm:text-lg dark:text-zinc-50 dark:group-hover:text-indigo-400">
                    Contact Us
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-zinc-600 sm:text-sm dark:text-zinc-400">
                    Send a question, report a wrong value or make a privacy request.
                  </p>
                  <span className="mt-4 inline-flex text-xs font-semibold text-indigo-600 sm:text-sm dark:text-indigo-400">
                    Get in touch →
                  </span>
                </Link>
              </div>
            </section>

            {/* G. FAQs (People Also Ask / SXO intent) */}
            <section id="faq" aria-labelledby="faq-heading">
              <h2
                id="faq-heading"
                className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl md:text-3xl dark:text-zinc-50"
              >
                UCAS Tariff Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm leading-7 text-zinc-700 sm:mt-4 sm:text-base dark:text-zinc-300">
                Answers to common questions about UCAS points, using the values for {CURRENT_CYCLE}.
              </p>
              <div className="mt-6 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white sm:mt-8 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
                {FAQ.map((f, i) => (
                  <details key={i} className="group px-4 py-4 sm:px-6 sm:py-5" open={i === 0}>
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-left sm:gap-4">
                      <span className="text-sm font-semibold text-zinc-900 sm:text-base dark:text-zinc-50">
                        {f.q}
                      </span>
                      <span
                        aria-hidden
                        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition-transform group-open:rotate-45 sm:h-6 sm:w-6 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        <IconPlus size={13} className="sm:hidden" />
                        <IconPlus size={14} className="hidden sm:block" />
                      </span>
                    </summary>
                    <p className="mt-3 text-xs leading-7 text-zinc-700 sm:text-sm dark:text-zinc-300">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            {/* H. FINAL CTA */}
            <section
              id="cta"
              aria-labelledby="cta-heading"
              className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-5 text-white shadow-xl shadow-indigo-500/20 sm:p-8 lg:p-12 dark:border-indigo-900/60"
            >
              <h2
                id="cta-heading"
                className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl lg:text-4xl"
              >
                Start Calculating Your Full UCAS Tariff Total Now
              </h2>
              <p className="mt-2.5 max-w-2xl text-xs leading-7 text-white/90 sm:mt-3 sm:text-sm">
                Go back to the calculator to add your grades, or look up any grade in the full Tariff
                table.
              </p>
              <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:gap-3">
                <Link
                  href="#calculator"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-indigo-700 shadow-lg shadow-indigo-900/20 transition-colors hover:bg-zinc-100 sm:h-12 sm:px-6 sm:text-base"
                >
                  <IconCalculator size={18} className="sm:hidden" />
                  <IconCalculator size={20} className="hidden sm:block" /> Back to the Calculator
                </Link>
                <Link
                  href="/ucas-tariff-points-table"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 text-sm font-medium text-white transition-colors hover:bg-white/20 sm:h-12 sm:px-6 sm:text-base"
                >
                  <IconTable size={18} className="sm:hidden" />
                  <IconTable size={20} className="hidden sm:block" /> Open Complete Tariff Table
                </Link>
              </div>
            </section>
          </div>
        </article>
      </div>
    </>
  );
}
