import type { Metadata } from "next";
import {
  ACCESS,
  ED,
  ENTRY_YEAR,
  pts,
  T_PASS_HIGH,
  T_PASS_LOW,
} from "@/data/tariff";
import { socialMetadata } from "@/lib/seo";

const a = (g: string) => pts("a-level", g);
const t = (g: string) => pts("t-level", g);

/** Titles and descriptions from the Page_Meta sheet. Points and years come from the data. */
const PAGE_META = {
  "/": {
    title: `UCAS Points Calculator ${ENTRY_YEAR} Entry | Free Tariff Tool`,
    description:
      "Free UCAS points calculator for A-Levels, BTEC, IB, T-Levels, Scottish Highers, EPQ and Access to HE. Get your UCAS Tariff total in seconds.",
  },
  "/ucas-tariff-points-table": {
    title: `UCAS Tariff Points Table ${ENTRY_YEAR} Entry | All Qualifications`,
    description:
      "UCAS Tariff points for A-Level, AS, BTEC, T Level, IB, Scottish Highers, EPQ, Core Maths and Access to HE. Search and sort every grade.",
  },
  "/a-level-ucas-points": {
    title: "A-Level UCAS Points: A* to E and AS-Level",
    description: `A* is ${a("A*")} UCAS points, A is ${a("A")} and E is ${a("E")}. See A-Level and AS-Level points, grade combinations like AAA and ABB, and counting rules.`,
  },
  "/btec-ucas-points": {
    title: "BTEC UCAS Points: Extended Diploma, Diploma and More",
    description: `UCAS points for every BTEC National size, from D*D*D* (${pts(ED, "D*D*D*")}) to PPP (${pts(ED, "PPP")}), plus Diploma, Foundation Diploma, Extended Certificate and Certificate.`,
  },
  "/ib-ucas-points": {
    title: "IB UCAS Points: HL, SL, Extended Essay and TOK",
    description: `IB Higher Level 7 is ${pts("ib-higher-level", "7")} UCAS points and Standard Level 7 is ${pts("ib-standard-level", "7")}. See every HL and SL grade, plus Extended Essay and Theory of Knowledge points.`,
  },
  "/t-level-ucas-points": {
    title: "T-Level UCAS Points: Distinction* to Pass",
    description: `T Level UCAS points: Distinction* ${t("Distinction*")}, Distinction ${t("Distinction")}, Merit ${t("Merit")}, ${T_PASS_HIGH} ${t(T_PASS_HIGH)}, ${T_PASS_LOW} ${t(T_PASS_LOW)}.`,
  },
  "/scottish-highers-ucas-points": {
    title: "Scottish Highers UCAS Points: Highers and Advanced Highers",
    description: `Scottish Higher A is ${pts("scottish-higher", "A")} UCAS points and Advanced Higher A is ${pts("scottish-advanced-higher", "A")}. See the points for every Higher and Advanced Higher grade from A to D.`,
  },
  // Not in Page_Meta: this page is split into two new pages in DEV-10/DEV-11.
  "/access-epq-ucas-points": {
    title: "Access to HE and EPQ UCAS Points",
    description: `An Access to HE Diploma is worth ${ACCESS.min} to ${ACCESS.max} UCAS points and an EPQ is worth ${pts("epq", "A*")} points at A*. See every credit combination and EPQ grade.`,
  },
  "/blogs": {
    title: "UCAS Advice Blog | UCASCalculator.com",
    description:
      "Guides on UCAS points, results day and clearing for students, parents and advisers.",
  },
  "/about-us": {
    title: "About UCASCalculator.com | Independent UCAS Points Tools",
    description:
      "Who runs UCASCalculator.com, how we check Tariff values against UCAS and how to report an error.",
  },
  "/contact-us": {
    title: "Contact UCASCalculator.com | Report a Tariff Error",
    description:
      "Send a question, a Tariff correction or a privacy request. We read every message and reply by email.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | UCASCalculator.com",
    description:
      "How UCASCalculator.com collects and uses data, including cookies, analytics and advertising, and how to use your privacy rights.",
  },
  "/terms-and-conditions": {
    title: "Terms and Conditions | UCASCalculator.com",
    description:
      "The terms for using UCASCalculator.com, including accuracy, advertising and our independence from UCAS.",
  },
  "/cookies-policy": {
    title: "Cookies Policy | UCASCalculator.com",
    description:
      "Which cookies UCASCalculator.com uses for analytics and advertising and how to accept, reject or change your choices.",
  },
  "/accessibility-statement": {
    title: "Accessibility Statement | UCASCalculator.com",
    description:
      "How accessible UCASCalculator.com is, known limitations and how to report an accessibility problem.",
  },
  "/disclaimer": {
    title: "Disclaimer and UCAS Notice | UCASCalculator.com",
    description:
      "UCASCalculator.com is independent and not affiliated with UCAS. Tariff results are indicative; check the official UCAS Tariff calculator.",
  },
} as const;

export function pageMetadata(path: keyof typeof PAGE_META): Metadata {
  const { title, description } = PAGE_META[path];
  return {
    title,
    description,
    alternates: { canonical: path },
    ...socialMetadata({ title, description, path }),
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  };
}
