import {
  A_LEVEL,
  A_LEVEL_DOUBLE,
  A_LEVEL_WITH_AS,
  ACCESS_TO_HE,
  AS_LEVEL,
  AS_LEVEL_DOUBLE,
  BTEC_540_DIPLOMA,
  BTEC_90CREDIT,
  BTEC_CERTIFICATE,
  BTEC_DIPLOMA,
  BTEC_EXTENDED,
  BTEC_FOUNDATION_DIPLOMA,
  BTEC_SUBSIDIARY,
  CORE_MATHS,
  EPQ,
  IB_EE_TOK,
  IB_HL,
  IB_SL,
  OCR_DIPLOMA,
  OCR_EXTENDED,
  OCR_INTRO,
  PRE_U_PRINCIPAL,
  PRE_U_SHORT,
  SCOTTISH_ADVANCED_HIGHER,
  SCOTTISH_HIGHER,
  T_LEVEL,
  T_LEVEL_CORE,
  TARIFF_META,
  WELSH_BACC_SKILLS,
  toGradeOptions,
} from "@/data/tariff";

export { TARIFF_META };

export type QualificationKey =
  | "a-level"
  | "a-level-double"
  | "a-level-with-as"
  | "as-level"
  | "as-level-double"
  | "epq"
  | "t-level"
  | "t-level-full"
  | "t-level-component"
  | "btec-extended"
  | "btec-diploma"
  | "btec-subsidiary"
  | "btec-certificate"
  | "btec-qcf-90credit"
  | "btec-qcf-certificate"
  | "btec-qcf-diploma"
  | "btec-qcf-extended-diploma"
  | "btec-qcf-subsidiary-diploma"
  | "btec-national-award"
  | "btec-national-certificate"
  | "btec-national-extcert"
  | "btec-national-diploma"
  | "btec-national-extdiploma"
  | "btec-national-founddiploma"
  | "btec-national-540diploma"
  | "ocr-cam-tech-intro"
  | "ocr-cam-tech-diploma"
  | "ocr-cam-tech-extended"
  | "ibcp-reflective-project"
  | "ibcp-language-development"
  | "ibcp-core-bonus"
  | "ibcp-overall"
  | "ib"
  | "scottish-higher"
  | "scottish-advanced-higher"
  | "access-to-he"
  | "access-to-he-ni"
  | "core-maths"
  | "irish-leaving-cert"
  | "cambridge-pre-u"
  | "cambridge-pre-u-principal"
  | "cambridge-pre-u-short"
  | "cambridge-pre-u-gpir"
  | "welsh-bacc-core-skills"
  | "welsh-bacc-advanced-skills"
  | "welsh-bacc-advanced-diploma"
  | string;

export interface GradeOption {
  label: string;
  value: string;
  points: number;
}

export interface QualificationDef {
  key: QualificationKey;
  name: string;
  shortName: string;
  icon: string;
  description: string;
  grades: GradeOption[];
  available: boolean;
}

export interface AddedQualification {
  id: string;
  qualKey: QualificationKey;
  gradeValue: string;
  gradeLabel: string;
  points: number;
}

export const REFERENCE_MAX_POINTS = 200;

export const QUALIFICATIONS: Record<QualificationKey, QualificationDef> = {
  "a-level": {
    key: "a-level",
    name: "A-Level",
    shortName: "A-Level",
    icon: "",
    description: "GCE Advanced Level (UK)",
    available: true,
    grades: toGradeOptions(A_LEVEL, {
      "A*": "astar",
      A: "a",
      B: "b",
      C: "c",
      D: "d",
      E: "e",
    }),
  },
  "as-level": {
    key: "as-level",
    name: "AS-Level",
    shortName: "AS",
    icon: "",
    description: "Advanced Subsidiary Level",
    available: true,
    grades: toGradeOptions(AS_LEVEL, {
      A: "a",
      B: "b",
      C: "c",
      D: "d",
      E: "e",
    }),
  },
  "btec-extended": {
    key: "btec-extended",
    name: "BTEC Extended Diploma",
    shortName: "BTEC Ext Dip",
    icon: "",
    description: "BTEC Level 3 National Extended Diploma (120 credits)",
    available: true,
    grades: toGradeOptions(BTEC_EXTENDED),
  },
  "btec-diploma": {
    key: "btec-diploma",
    name: "BTEC Diploma",
    shortName: "BTEC Dip",
    icon: "",
    description: "BTEC Level 3 National Diploma (80 credits)",
    available: true,
    grades: toGradeOptions(BTEC_DIPLOMA),
  },
  "btec-subsidiary": {
    key: "btec-subsidiary",
    name: "BTEC Subsidiary Diploma",
    shortName: "BTEC Sub Dip",
    icon: "",
    description: "BTEC Level 3 National Subsidiary Diploma (40 credits)",
    available: true,
    grades: toGradeOptions(BTEC_SUBSIDIARY, {
      "D*": "d3",
      D: "d2",
      M: "m2",
      P: "p2",
    }),
  },
  "btec-certificate": {
    key: "btec-certificate",
    name: "BTEC Certificate",
    shortName: "BTEC Cert",
    icon: "",
    description: "BTEC Level 3 National Certificate (30 credits)",
    available: true,
    grades: toGradeOptions(BTEC_CERTIFICATE, {
      "D*": "d3",
      D: "d2",
      M: "m2",
      P: "p2",
    }),
  },
  ib: {
    key: "ib",
    name: "International Baccalaureate (IB)",
    shortName: "IB",
    icon: "",
    description: "IB Diploma Programme – Higher Level subjects (SL also listed)",
    available: true,
    grades: [
      ...toGradeOptions(IB_HL, {
        "7": "hl7",
        "6": "hl6",
        "5": "hl5",
        "4": "hl4",
        "3": "hl3",
        "2": "hl2",
        "1": "hl1",
      }).map((g) => ({ ...g, label: `HL Grade ${g.label}` })),
      ...toGradeOptions(IB_SL, {
        "7": "sl7",
        "6": "sl6",
        "5": "sl5",
        "4": "sl4",
        "3": "sl3",
        "2": "sl2",
        "1": "sl1",
      }).map((g) => ({ ...g, label: `SL Grade ${g.label}` })),
      ...toGradeOptions(IB_EE_TOK, {
        A: "ee-a",
        B: "ee-b",
        C: "ee-c",
        D: "ee-d",
        E: "ee-e",
      }).map((g) => ({ ...g, label: `Extended Essay ${g.label}` })),
      ...toGradeOptions(IB_EE_TOK, {
        A: "tok-a",
        B: "tok-b",
        C: "tok-c",
        D: "tok-d",
        E: "tok-e",
      }).map((g) => ({ ...g, label: `Theory of Knowledge ${g.label}` })),
    ],
  },
  "t-level": {
    key: "t-level",
    name: "T-Level",
    shortName: "T-Level",
    icon: "",
    description: "Technical Level Qualification (England)",
    available: true,
    grades: toGradeOptions(T_LEVEL, {
      "Distinction*": "dstar",
      Distinction: "distinction",
      Merit: "merit",
      "Pass (C or above)": "pass-c",
      "Pass (below C)": "pass-below-c",
    }),
  },
  "scottish-higher": {
    key: "scottish-higher",
    name: "Scottish Higher",
    shortName: "Scottish Higher",
    icon: "",
    description: "SQA Higher Grade (Scotland)",
    available: true,
    grades: toGradeOptions(SCOTTISH_HIGHER, {
      A: "a",
      B: "b",
      C: "c",
      D: "d",
    }),
  },
  "scottish-advanced-higher": {
    key: "scottish-advanced-higher",
    name: "Scottish Advanced Higher",
    shortName: "Advanced Higher",
    icon: "",
    description: "SQA Advanced Higher (Scotland)",
    available: true,
    grades: toGradeOptions(SCOTTISH_ADVANCED_HIGHER, {
      A: "a",
      B: "b",
      C: "c",
      D: "d",
    }),
  },
  "access-to-he": {
    key: "access-to-he",
    name: "Access to HE Diploma",
    shortName: "Access to HE",
    icon: "",
    description: "Access to Higher Education Diploma (graded units at Distinction / Merit / Pass)",
    available: true,
    grades: [
      { label: "45 Credits at Distinction", value: "45d", points: ACCESS_TO_HE["45D"] },
      {
        label: "30 Distinction + 15 Merit",
        value: "30d15m",
        points: ACCESS_TO_HE["30D15M"],
      },
      {
        label: "24 Distinction + 21 Merit",
        value: "24d21m",
        points: ACCESS_TO_HE["24D21M"],
      },
      {
        label: "15 Distinction + 30 Merit",
        value: "15d30m",
        points: ACCESS_TO_HE["15D30M"],
      },
      { label: "45 Credits at Merit", value: "45m", points: ACCESS_TO_HE["45M"] },
      {
        label: "30 Merit + 15 Pass",
        value: "30m15p",
        points: ACCESS_TO_HE["30M15P"],
      },
      {
        label: "15 Merit + 30 Pass",
        value: "15m30p",
        points: ACCESS_TO_HE["15M30P"],
      },
      { label: "45 Credits at Pass", value: "45p", points: ACCESS_TO_HE["45P"] },
    ],
  },
  epq: {
    key: "epq",
    name: "EPQ (Extended Project Qualification)",
    shortName: "EPQ",
    icon: "",
    description: "Extended Project Qualification (Level 3)",
    available: true,
    grades: toGradeOptions(EPQ, {
      "A*": "astar",
      A: "a",
      B: "b",
      C: "c",
      D: "d",
      E: "e",
    }),
  },
  "irish-leaving-cert": {
    key: "irish-leaving-cert",
    name: "Irish Leaving Certificate",
    shortName: "Leaving Cert",
    icon: "",
    description: "Irish Leaving Certificate – Higher Level common UCAS mappings",
    available: true,
    grades: [
      { label: "H1", value: "h1", points: 56 },
      { label: "H2", value: "h2", points: 52 },
      { label: "H3", value: "h3", points: 48 },
      { label: "H4", value: "h4", points: 44 },
      { label: "H5", value: "h5", points: 40 },
      { label: "O1", value: "o1", points: 36 },
      { label: "H6", value: "h6", points: 32 },
      { label: "O2", value: "o2", points: 28 },
      { label: "O3", value: "o3", points: 24 },
      { label: "H7 / O4", value: "h7-o4", points: 20 },
      { label: "O5", value: "o5", points: 16 },
      { label: "O6", value: "o6", points: 12 },
      { label: "O7 / O8", value: "o7-o8", points: 0 },
    ],
  },
  "cambridge-pre-u": {
    key: "cambridge-pre-u",
    name: "Cambridge Pre-U (Diploma)",
    shortName: "Pre-U Diploma",
    icon: "",
    description: "Cambridge International Level 3 Diploma in Pre-U",
    available: true,
    grades: [
      { label: "D1D1D1 (Distinction 1, all 3)", value: "d1d1d1", points: 174 },
      { label: "D1D1D2", value: "d1d1d2", points: 170 },
      { label: "D2D2D2", value: "d2d2d2", points: 162 },
      { label: "D2D2D3", value: "d2d2d3", points: 156 },
      { label: "D3D3D3", value: "d3d3d3", points: 144 },
      { label: "D3D3M1", value: "d3d3m1", points: 140 },
      { label: "M1M1M1", value: "m1m1m1", points: 120 },
      { label: "M1M1M2", value: "m1m1m2", points: 116 },
      { label: "M2M2M2", value: "m2m2m2", points: 108 },
      { label: "M2M2M3", value: "m2m2m3", points: 104 },
      { label: "M3M3M3", value: "m3m3m3", points: 96 },
      { label: "M3M3P1", value: "m3m3p1", points: 92 },
      { label: "P1P1P1", value: "p1p1p1", points: 72 },
      { label: "P1P1P2", value: "p1p1p2", points: 68 },
      { label: "P2P2P2", value: "p2p2p2", points: 60 },
    ],
  },
  "cambridge-pre-u-principal": {
    key: "cambridge-pre-u-principal",
    name: "Cambridge Pre-U Certificate – Principal Subject",
    shortName: "Pre-U Principal",
    icon: "",
    description: "Cambridge International Pre-U Principal Subject (single subject)",
    available: true,
    grades: toGradeOptions(PRE_U_PRINCIPAL),
  },
  "cambridge-pre-u-short": {
    key: "cambridge-pre-u-short",
    name: "Cambridge Pre-U Certificate – Short Course",
    shortName: "Pre-U Short",
    icon: "",
    description: "Cambridge International Pre-U Short Course (half size of Principal)",
    available: true,
    grades: toGradeOptions(PRE_U_SHORT),
  },
  "cambridge-pre-u-gpir": {
    key: "cambridge-pre-u-gpir",
    name: "Cambridge Pre-U Certificate: Global Perspectives & Independent Research",
    shortName: "Pre-U GPIR",
    icon: "",
    description: "Cambridge International Pre-U Global Perspectives & Independent Research (500/4010/8)",
    available: true,
    grades: toGradeOptions(PRE_U_SHORT),
  },
  "a-level-double": {
    key: "a-level-double",
    name: "A level (Double Award)",
    shortName: "A-Level Double",
    icon: "",
    description: "Double Award A-Level – twice the size, two letter grades combined",
    available: true,
    grades: toGradeOptions(A_LEVEL_DOUBLE),
  },
  "a-level-with-as": {
    key: "a-level-with-as",
    name: "A level with AS (additional)",
    shortName: "A-Level + AS add",
    icon: "",
    description: "Taken when A-Level is awarded with an additional AS grade (combined award)",
    available: true,
    grades: toGradeOptions(A_LEVEL_WITH_AS),
  },
  "as-level-double": {
    key: "as-level-double",
    name: "AS (Double Award)",
    shortName: "AS Double",
    icon: "",
    description: "Advanced Subsidiary Double Award – two combined AS grades",
    available: true,
    grades: toGradeOptions(AS_LEVEL_DOUBLE),
  },
  "t-level-full": {
    key: "t-level-full",
    name: "T level (Full T Level achieved)",
    shortName: "Full T-Level",
    icon: "",
    description: "Full T-Level Programme (combined core, occupational specialism, industry placement achieved)",
    available: true,
    grades: toGradeOptions(T_LEVEL, {
      "Distinction*": "dstar",
      Distinction: "distinction",
      Merit: "merit",
      "Pass (C or above)": "pass-c",
      "Pass (below C)": "pass-below-c",
    }),
  },
  "t-level-component": {
    key: "t-level-component",
    name: "T Level – Core component + Industry placement only",
    shortName: "T-Level Core",
    icon: "",
    description: "Partial T-Level – Core component plus mandatory Industry placement only (occupational specialism not yet achieved)",
    available: true,
    grades: toGradeOptions(T_LEVEL_CORE, {
      "Distinction*": "dstar",
      Distinction: "distinction",
      Merit: "merit",
      "Pass (C or above)": "pass-c",
      "Pass (below C)": "pass-below-c",
      Unclassified: "u",
    }),
  },
  "btec-qcf-90credit": {
    key: "btec-qcf-90credit",
    name: "Pearson BTEC 90-Credit Diploma (QCF)",
    shortName: "BTEC 90cr Dip",
    icon: "",
    description: "Pearson BTEC Level 3 90-Credit Diploma (QCF) – half Extended Diploma",
    available: true,
    grades: toGradeOptions(BTEC_90CREDIT),
  },
  "btec-qcf-certificate": {
    key: "btec-qcf-certificate",
    name: "Pearson BTEC Certificate (QCF)",
    shortName: "BTEC Cert (QCF)",
    icon: "",
    description: "Pearson BTEC Level 3 Certificate (QCF) – 30 credits",
    available: true,
    grades: toGradeOptions(BTEC_CERTIFICATE, {
      "D*": "d3",
      D: "d2",
      M: "m2",
      P: "p2",
    }),
  },
  "btec-qcf-diploma": {
    key: "btec-qcf-diploma",
    name: "Pearson BTEC Diploma (QCF)",
    shortName: "BTEC Dip (QCF)",
    icon: "",
    description: "Pearson BTEC Level 3 Diploma (QCF) – 80 credits",
    available: true,
    grades: toGradeOptions(BTEC_DIPLOMA),
  },
  "btec-qcf-extended-diploma": {
    key: "btec-qcf-extended-diploma",
    name: "Pearson BTEC Extended Diploma (QCF)",
    shortName: "BTEC Ext Dip (QCF)",
    icon: "",
    description: "Pearson BTEC Level 3 Extended Diploma (QCF) – 180 credits",
    available: true,
    grades: toGradeOptions(BTEC_EXTENDED),
  },
  "btec-qcf-subsidiary-diploma": {
    key: "btec-qcf-subsidiary-diploma",
    name: "Pearson BTEC Subsidiary Diploma (QCF)",
    shortName: "BTEC Sub Dip (QCF)",
    icon: "",
    description: "Pearson BTEC Level 3 Subsidiary Diploma (QCF) – 60 credits",
    available: true,
    grades: toGradeOptions(BTEC_SUBSIDIARY, {
      "D*": "d3",
      D: "d2",
      M: "m2",
      P: "p2",
    }),
  },
  "btec-national-award": {
    key: "btec-national-award",
    name: "Pearson BTEC Level 3 National Award",
    shortName: "BTEC Nat Award",
    icon: "",
    description: "Pearson BTEC Level 3 National Award (RQF) – smallest size",
    available: true,
    grades: toGradeOptions(BTEC_CERTIFICATE, {
      "D*": "d3",
      D: "d2",
      M: "m2",
      P: "p2",
    }),
  },
  "btec-national-certificate": {
    key: "btec-national-certificate",
    name: "Pearson BTEC Level 3 National Certificate",
    shortName: "BTEC Nat Cert",
    icon: "",
    description: "Pearson BTEC Level 3 National Certificate (RQF)",
    available: true,
    grades: toGradeOptions(BTEC_CERTIFICATE, {
      "D*": "d3",
      D: "d2",
      M: "m2",
      P: "p2",
    }),
  },
  "btec-national-extcert": {
    key: "btec-national-extcert",
    name: "Pearson BTEC Level 3 National Extended Certificate",
    shortName: "BTEC Nat ExtCert",
    icon: "",
    description: "Pearson BTEC Level 3 National Extended Certificate (RQF) – equivalent to one A-Level",
    available: true,
    grades: toGradeOptions(BTEC_SUBSIDIARY, {
      "D*": "d3",
      D: "d2",
      M: "m2",
      P: "p2",
    }),
  },
  "btec-national-diploma": {
    key: "btec-national-diploma",
    name: "Pearson BTEC Level 3 National Diploma",
    shortName: "BTEC Nat Dip",
    icon: "",
    description: "Pearson BTEC Level 3 National Diploma (RQF) – equivalent to two A-Levels",
    available: true,
    grades: toGradeOptions(BTEC_DIPLOMA),
  },
  "btec-national-extdiploma": {
    key: "btec-national-extdiploma",
    name: "Pearson BTEC Level 3 National Extended Diploma",
    shortName: "BTEC Nat ExtDip",
    icon: "",
    description: "Pearson BTEC Level 3 National Extended Diploma (RQF) – equivalent to three A-Levels",
    available: true,
    grades: toGradeOptions(BTEC_EXTENDED),
  },
  "btec-national-founddiploma": {
    key: "btec-national-founddiploma",
    name: "Pearson BTEC Level 3 National Foundation Diploma",
    shortName: "BTEC Found Dip",
    icon: "",
    description: "Pearson BTEC Level 3 National Foundation Diploma (RQF)",
    available: true,
    grades: toGradeOptions(BTEC_FOUNDATION_DIPLOMA, {
      "D*": "d3",
      D: "d2",
      M: "m2",
      P: "p2",
    }),
  },
  "btec-national-540diploma": {
    key: "btec-national-540diploma",
    name: "Pearson BTEC Level 3 National 540 Diploma (540)",
    shortName: "BTEC 540 Dip",
    icon: "",
    description: "Pearson BTEC Level 3 National 540 Diploma (RQF)",
    available: true,
    grades: toGradeOptions(BTEC_540_DIPLOMA, {
      "D*": "d3",
      D: "d2",
      M: "m2",
      P: "p2",
    }),
  },
  "core-maths": {
    key: "core-maths",
    name: "Core Maths / Certificate in Mathematical Studies",
    shortName: "Core Maths",
    icon: "",
    description: "Level 3 Certificate in Mathematical Studies / Core Maths (AQA Certificate 601/4945/0, OCR MEI Quantitative Reasoning A/B)",
    available: true,
    grades: toGradeOptions(CORE_MATHS, {
      A: "a",
      B: "b",
      C: "c",
      D: "d",
      E: "e",
    }),
  },
  "access-to-he-ni": {
    key: "access-to-he-ni",
    name: "NI Access Diploma (Northern Ireland Access Diploma)",
    shortName: "NI Access",
    icon: "",
    description: "Northern Ireland Access Diploma – grade profile credits same tariff scale as Access to HE Diploma",
    available: true,
    grades: [
      { label: "45 Credits at Distinction", value: "45d", points: ACCESS_TO_HE["45D"] },
      {
        label: "30 Distinction + 15 Merit",
        value: "30d15m",
        points: ACCESS_TO_HE["30D15M"],
      },
      {
        label: "24 Distinction + 21 Merit",
        value: "24d21m",
        points: ACCESS_TO_HE["24D21M"],
      },
      {
        label: "15 Distinction + 30 Merit",
        value: "15d30m",
        points: ACCESS_TO_HE["15D30M"],
      },
      { label: "45 Credits at Merit", value: "45m", points: ACCESS_TO_HE["45M"] },
      {
        label: "30 Merit + 15 Pass",
        value: "30m15p",
        points: ACCESS_TO_HE["30M15P"],
      },
      {
        label: "15 Merit + 30 Pass",
        value: "15m30p",
        points: ACCESS_TO_HE["15M30P"],
      },
      { label: "45 Credits at Pass", value: "45p", points: ACCESS_TO_HE["45P"] },
    ],
  },
  "welsh-bacc-core-skills": {
    key: "welsh-bacc-core-skills",
    name: "Welsh Baccalaureate Advanced – Core Skills",
    shortName: "Welsh Bacc Core",
    icon: "",
    description: "Welsh Baccalaureate Advanced Level 3 Core Skills Challenge and Individual Project",
    available: true,
    grades: toGradeOptions(WELSH_BACC_SKILLS, {
      "A*": "astar",
      A: "a",
      B: "b",
      C: "c",
      D: "d",
      E: "e",
    }),
  },
  "welsh-bacc-advanced-skills": {
    key: "welsh-bacc-advanced-skills",
    name: "Welsh Baccalaureate Advanced – Skills Certificate",
    shortName: "Welsh Bacc Skills",
    icon: "",
    description: "Welsh Baccalaureate Advanced Level 3 Skills Certificate (RQF standalone)",
    available: true,
    grades: toGradeOptions(WELSH_BACC_SKILLS, {
      "A*": "astar",
      A: "a",
      B: "b",
      C: "c",
      D: "d",
      E: "e",
    }),
  },
  "welsh-bacc-advanced-diploma": {
    key: "welsh-bacc-advanced-diploma",
    name: "Welsh Baccalaureate Advanced Diploma",
    shortName: "Welsh Bacc Adv Dip",
    icon: "",
    description: "Welsh Baccalaureate Advanced Diploma (combined A-Level equivalents + Core)",
    available: true,
    grades: [
      { label: "A*A*A", value: "a-a-a-a", points: 160 },
      { label: "A*AA", value: "a-aa", points: 152 },
      { label: "AAA", value: "aaa", points: 144 },
      { label: "AAB", value: "aab", points: 136 },
      { label: "ABB", value: "abb", points: 128 },
      { label: "BBB", value: "bbb", points: 120 },
      { label: "BBC", value: "bbc", points: 112 },
      { label: "BCC", value: "bcc", points: 104 },
      { label: "CCC", value: "ccc", points: 96 },
    ],
  },
  "ocr-cam-tech-intro": {
    key: "ocr-cam-tech-intro",
    name: "OCR Cambridge Technicals — Introductory Diploma / Certificate (1 Unit)",
    shortName: "OCR Cam Tech 1U",
    icon: "",
    description: "OCR Cambridge Technicals Level 3 — 1-unit (Subsidiary/Intro) size per the 2017 UCAS Tariff reform vocational per-unit scale.",
    available: true,
    grades: toGradeOptions(OCR_INTRO, {
      "D*": "dstar",
      D: "distinction",
      M: "merit",
      P: "pass",
    }),
  },
  "ocr-cam-tech-diploma": {
    key: "ocr-cam-tech-diploma",
    name: "OCR Cambridge Technicals — Diploma (2 Units)",
    shortName: "OCR Cam Tech Dip 2U",
    icon: "",
    description: "OCR Cambridge Technicals Level 3 Diploma — 2-unit size (2 × 1-unit grade).",
    available: true,
    grades: toGradeOptions(OCR_DIPLOMA),
  },
  "ocr-cam-tech-extended": {
    key: "ocr-cam-tech-extended",
    name: "OCR Cambridge Technicals — Extended Diploma (3 Units)",
    shortName: "OCR Cam Tech Ext 3U",
    icon: "",
    description: "OCR Cambridge Technicals Level 3 Extended Diploma — 3-unit size, three-A-Level equivalent grade summation.",
    available: true,
    grades: toGradeOptions(OCR_EXTENDED),
  },
  "ibcp-reflective-project": {
    key: "ibcp-reflective-project",
    name: "IBCP — Reflective Project",
    shortName: "IBCP RP",
    icon: "",
    description: "IB Career-related Programme Reflective Project — single A-Level-half Tariff scale per UCAS 2025/26.",
    available: true,
    grades: [
      { label: "Distinction*", value: "dstar", points: 28 },
      { label: "Distinction", value: "distinction", points: 24 },
      { label: "Merit", value: "merit", points: 20 },
      { label: "Pass", value: "pass", points: 16 },
    ],
  },
  "ibcp-language-development": {
    key: "ibcp-language-development",
    name: "IBCP — Language Development (SL)",
    shortName: "IBCP Lang Dev SL",
    icon: "",
    description: "IBCP Language Development SL scale — mapped to IB Diploma SL Tariff per UCAS 2025/26.",
    available: true,
    grades: [
      { label: "7 (Highest)", value: "s7", points: IB_SL["7"] },
      { label: "6", value: "s6", points: IB_SL["6"] },
      { label: "5", value: "s5", points: IB_SL["5"] },
      { label: "4", value: "s4", points: IB_SL["4"] },
      { label: "3", value: "s3", points: IB_SL["3"] },
    ],
  },
  "ibcp-core-bonus": {
    key: "ibcp-core-bonus",
    name: "IBCP — CP Core Bonus Points",
    shortName: "IBCP Core Bonus",
    icon: "",
    description: "IBCP CP Core (Personal & Professional Skills + Service Learning + Reflective Project portfolio) bonus points per the published 2025/26 band.",
    available: true,
    grades: [
      { label: "A (Exemplary)", value: "a", points: 3 },
      { label: "B (Proficient)", value: "b", points: 2 },
      { label: "C (Developing)", value: "c", points: 1 },
      { label: "D (Not Awarded bonus)", value: "d", points: 0 },
    ],
  },
  "ibcp-overall": {
    key: "ibcp-overall",
    name: "IBCP — Overall Programme Band",
    shortName: "IBCP Overall",
    icon: "",
    description: "IBCP overall combined CRS+RP Tariff total band per UCAS 2025/26 Career-related Programme aggregated reference.",
    available: true,
    grades: [
      { label: "Band 1 — 45+ combined points", value: "b1-45", points: 120 },
      { label: "Band 2 — 40–44", value: "b2-40", points: 104 },
      { label: "Band 3 — 35–39", value: "b3-35", points: 88 },
      { label: "Band 4 — 30–34", value: "b4-30", points: 72 },
    ],
  },
};

export const UCAS_DROPDOWN_QUAL_KEY_ORDER: QualificationKey[] = [
  "a-level",
  "a-level-double",
  "a-level-with-as",
  "as-level",
  "as-level-double",
  "epq",
  "t-level-full",
  "t-level-component",
  "t-level",
  "btec-qcf-90credit",
  "btec-qcf-certificate",
  "btec-qcf-diploma",
  "btec-qcf-extended-diploma",
  "btec-qcf-subsidiary-diploma",
  "btec-national-award",
  "btec-national-certificate",
  "btec-national-diploma",
  "btec-national-extcert",
  "btec-national-extdiploma",
  "btec-national-founddiploma",
  "btec-national-540diploma",
  "btec-extended",
  "btec-diploma",
  "btec-subsidiary",
  "btec-certificate",
  "ocr-cam-tech-intro",
  "ocr-cam-tech-diploma",
  "ocr-cam-tech-extended",
  "access-to-he",
  "access-to-he-ni",
  "cambridge-pre-u",
  "cambridge-pre-u-principal",
  "cambridge-pre-u-short",
  "cambridge-pre-u-gpir",
  "core-maths",
  "ib",
  "ibcp-reflective-project",
  "ibcp-language-development",
  "ibcp-core-bonus",
  "ibcp-overall",
  "scottish-higher",
  "scottish-advanced-higher",
  "irish-leaving-cert",
  "welsh-bacc-core-skills",
  "welsh-bacc-advanced-skills",
  "welsh-bacc-advanced-diploma",
];

export const QUALIFICATION_LIST: QualificationDef[] = UCAS_DROPDOWN_QUAL_KEY_ORDER
  .filter((k) => QUALIFICATIONS[k])
  .map((k) => QUALIFICATIONS[k]);

export function getQualification(key: QualificationKey): QualificationDef {
  return QUALIFICATIONS[key];
}

export function getGradePoints(qualKey: QualificationKey, gradeValue: string): number {
  const q = QUALIFICATIONS[qualKey];
  if (!q) return 0;
  const g = q.grades.find((x) => x.value === gradeValue);
  return g ? g.points : 0;
}

export function getGradeLabel(qualKey: QualificationKey, gradeValue: string): string {
  const q = QUALIFICATIONS[qualKey];
  if (!q) return gradeValue;
  const g = q.grades.find((x) => x.value === gradeValue);
  return g ? g.label : gradeValue;
}

export interface ReferenceBenchmark {
  label: string;
  points: number;
  context: string;
}

export const REFERENCE_BENCHMARKS: ReferenceBenchmark[] = [
  {
    label: "1 A-Level Grade E",
    points: 16,
    context:
      "Minimum passing A-Level grade. Single E alone rarely meets a course offer; combined with other results contributes to the total.",
  },
  {
    label: "BBC at A-Level (typical clearing offer)",
    points: 112,
    context:
      "Common baseline for clearing and adjustment 2025/2026 at many post-1992 and mid-tariff UK universities.",
  },
  {
    label: "BBB at A-Level",
    points: 120,
    context:
      "Typical minimum offer for mainstream undergraduate degrees, including most vocational and general BSc / BA courses outside Russell Group.",
  },
  {
    label: "ABB at A-Level",
    points: 128,
    context:
      "Common Russell Group baseline for non-STEM courses and many STEM foundation-entry pathways.",
  },
  {
    label: "AAB at A-Level",
    points: 136,
    context:
      "Competitive entry band for high-tariff humanities, social sciences and mid-range STEM courses at Russell Group universities.",
  },
  {
    label: "AAA at A-Level (common Russell Group offer)",
    points: 144,
    context:
      "Standard baseline offer for the large majority of Russell Group STEM, economics, law and medical-school adjacent degrees.",
  },
  {
    label: "A*AA at A-Level",
    points: 152,
    context:
      "Competitive top-tariff band for strong Russell Group courses and selective Oxbridge college interviews.",
  },
  {
    label: "A*A*A at A-Level",
    points: 160,
    context:
      "Very high competitive band used by medicine, dentistry, theoretical STEM and the top Oxford / Cambridge colleges.",
  },
  {
    label: "A*A*A* at A-Level (maximum 3 A-Levels)",
    points: 168,
    context:
      "Maximum achievable with three A-Levels. Matches D*D*D* BTEC Extended Diploma and is the competitive ceiling for most course offers.",
  },
];

export function interpretPoints(total: number): string {
  if (total === 0) return "Add your first qualification above to see your UCAS Tariff score.";
  if (total < 48) {
    return `Your score of ${total} UCAS points is a useful starting block, roughly equal to a single A-Level grade A (48 points) or below. Some foundation-year courses and apprenticeships accept this range.`;
  }
  if (total < 80) {
    return `Your score of ${total} UCAS points broadly equals two grades at B (BB) or C (CC) at A-Level. This range typically qualifies for foundation-entry courses at many UK universities.`;
  }
  if (total < 112) {
    return `Your score of ${total} UCAS points is broadly equivalent to CCD–BCC at A-Level. Many post-clearing and modern-university courses fall in this band.`;
  }
  if (total < 128) {
    return `Your score of ${total} UCAS points roughly equals BBC to ABB at A-Level — the typical entry range for a large number of mainstream undergraduate degrees in 2025–2026.`;
  }
  if (total < 152) {
    return `Your score of ${total} UCAS points sits in the ABB–AAA at A-Level bracket, which covers most Russell Group and high-tariff undergraduate degrees.`;
  }
  if (total < 176) {
    return `Your score of ${total} UCAS points is broadly AAA–A*A*A at A-Level, which is competitive for the highest-tariff courses including medicine, law, Oxbridge and STEM.`;
  }
  return `Your score of ${total} UCAS points places you in the highest-tariff bracket (above A*A*A*A at A-Level). You will meet or exceed published entry requirements for nearly every undergraduate course.`;
}
