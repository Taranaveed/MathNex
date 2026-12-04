const furtherPapers = [
  require("../syllabus/fp1"),
  require("../syllabus/fp2"),
  require("../syllabus/mechanics"),
  require("../syllabus/statistics"),
];
const p1 = require("./9709-p1");
const p2 = require("./9709-p2");
const p3 = require("./9709-p3");
const mechanics = require("./9709-m");
const s1 = require("./9709-s1");
const s2 = require("./9709-s2");
const igcseCore = require("./0580-core");
const igcseExtended = require("./0580-extended");
const addMath0606 = require("./0606");
const oLevel4024 = require("./4024");
const ialP1 = require("./ial-p1");
const ialP2 = require("./ial-p2");
const ialP3 = require("./ial-p3");
const ialP4 = require("./ial-p4");
const ialFp1 = require("./ial-fp1");
const ialFp2 = require("./ial-fp2");
const ialFp3 = require("./ial-fp3");
const ialS1 = require("./ial-s1");
const ialS2 = require("./ial-s2");
const ialS3 = require("./ial-s3");
const ialM1 = require("./ial-m1");
const ialM2 = require("./ial-m2");
const ialM3 = require("./ial-m3");

const packs = [
  {
    slug: "9231",
    board: "CAIE",
    level: "A Level",
    code: "9231",
    title: "Further Mathematics",
    blurb: "Further Pure, Further Mechanics, and Further Statistics — full topic notes available.",
    hrefPapers: "/caie/a-level/9231",
    status: "ready",
    legacyBase: "/further-maths",
    papers: furtherPapers.map((paper) => ({ ...paper, status: "ready" })),
  },
  {
    slug: "9709",
    board: "CAIE",
    level: "A Level",
    code: "9709",
    title: "Mathematics",
    blurb: "Full teacher-style topic notes for Papers 1–6: Pure Mathematics, Mechanics, and Probability & Statistics.",
    hrefPapers: "/caie/a-level/9709",
    status: "ready",
    papers: [p1, p2, p3, mechanics, s1, s2],
  },
  {
    slug: "0580",
    board: "CAIE",
    level: "IGCSE",
    code: "0580",
    title: "Mathematics",
    blurb: "Topic notes for Core and Extended — same topic list on every paper within each route.",
    hrefPapers: "/caie/igcse/0580",
    status: "ready",
    topicWise: true,
    papers: [igcseCore, igcseExtended],
  },
  {
    slug: "0606",
    board: "CAIE",
    level: "IGCSE",
    code: "0606",
    title: "Additional Mathematics",
    blurb: "All 14 syllabus topics in one place — Papers 1 and 2 share the same topic list.",
    hrefPapers: "/caie/igcse/0606",
    status: "ready",
    topicWise: true,
    papers: [addMath0606],
  },
  {
    slug: "4037",
    board: "CAIE",
    level: "O Level",
    code: "4037",
    title: "Additional Mathematics",
    blurb: "All syllabus topics in one place — both papers share the same topic list.",
    hrefPapers: "/caie/o-level/4037",
    status: "ready",
    topicWise: true,
    papers: [{ ...addMath0606, summary: "All syllabus topics for O Level Additional Mathematics 4037 — same topics on both papers." }],
  },
  {
    slug: "4024",
    board: "CAIE",
    level: "O Level",
    code: "4024",
    title: "Mathematics",
    blurb: "Full teacher-style notes for all nine syllabus topics — Papers 1 and 2 share the same topic list.",
    hrefPapers: "/caie/o-level/4024",
    status: "ready",
    topicWise: true,
    papers: [oLevel4024],
  },
  {
    slug: "edexcel-ial",
    board: "Edexcel",
    level: "International A Level",
    code: "IAL",
    title: "Mathematics",
    blurb: "Full teacher-style notes for Pure (P1–P4), Further Pure (FP1–FP3), Statistics (S1–S3), and Mechanics (M1–M3).",
    hrefPapers: "/edexcel/ial",
    status: "ready",
    papers: [ialP1, ialP2, ialP3, ialP4, ialFp1, ialFp2, ialFp3, ialS1, ialS2, ialS3, ialM1, ialM2, ialM3],
  },
];

module.exports = { packs };
