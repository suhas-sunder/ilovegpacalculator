import * as React from "react";
import type { MetaFunction } from "react-router";

/* ========================
   Meta
======================== */
export const meta: MetaFunction = () => {
  const title = "GPA Calculators — ilovegpacalculator.com";
  const description =
    "Free GPA tools in one page: term GPA, cumulative GPA, WAM, ECTS, percentage conversions, and country scales.";
  return [
    { title },
    { name: "description", content: description },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    { name: "theme-color", content: "#10b981" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
  ];
};

/* ========================
   Design tokens
======================== */
const cardCls =
  "rounded-2xl border border-sky-200 bg-white shadow-sm p-8 md:p-10 flex flex-col gap-6";
const h2Cls = "text-2xl font-semibold text-sky-900 tracking-tight";
const btnCls =
  "inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-5 py-2.5 text-emerald-800 hover:bg-emerald-100 active:bg-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition-colors";
const inputCls =
  "h-11 w-full rounded-xl border border-sky-300 bg-white px-3.5 text-base text-sky-900 placeholder-sky-400 focus:outline-none focus:ring-2 focus:ring-emerald-300";
const selectCls = inputCls;

/* ========================
   Utils
======================== */
function clsx(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(" ");
}
function toFixedSafe(x: number, d = 3) {
  if (!Number.isFinite(x)) return "0.000";
  return x.toFixed(d);
}
function uid() {
  if (typeof crypto !== "undefined" && (crypto as any)?.randomUUID) {
    return (crypto as any).randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/* ========================
   Shared data
======================== */
type Letter =
  | "A+"
  | "A"
  | "A-"
  | "B+"
  | "B"
  | "B-"
  | "C+"
  | "C"
  | "C-"
  | "D+"
  | "D"
  | "D-"
  | "F";

const LETTERS: Letter[] = [
  "A+",
  "A",
  "A-",
  "B+",
  "B",
  "B-",
  "C+",
  "C",
  "C-",
  "D+",
  "D",
  "D-",
  "F",
];

type ScaleKey = "4.0" | "4.33" | "5.0";

const SCALE_MAPS: Record<ScaleKey, Record<Letter, number>> = {
  "4.0": {
    "A+": 4,
    A: 4,
    "A-": 3.7,
    "B+": 3.3,
    B: 3,
    "B-": 2.7,
    "C+": 2.3,
    C: 2,
    "C-": 1.7,
    "D+": 1.3,
    D: 1,
    "D-": 0.7,
    F: 0,
  },
  "4.33": {
    "A+": 4.33,
    A: 4,
    "A-": 3.67,
    "B+": 3.33,
    B: 3,
    "B-": 2.67,
    "C+": 2.33,
    C: 2,
    "C-": 1.67,
    "D+": 1.33,
    D: 1,
    "D-": 0.67,
    F: 0,
  },
  "5.0": {
    "A+": 5,
    A: 4.7,
    "A-": 4.3,
    "B+": 3.7,
    B: 3.3,
    "B-": 3,
    "C+": 2.7,
    C: 2.3,
    "C-": 2,
    "D+": 1.7,
    D: 1.3,
    "D-": 1,
    F: 0,
  },
};

/* ========================
   Page
======================== */
export default function Home() {
  return (
    <div className="min-h-screen bg-sky-50/40 text-sky-900">
      <header className="border-b border-sky-100 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-emerald-500/20 grid place-items-center">
                <span className="text-emerald-700 font-bold">GPA</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-sky-900">
                ilovegpacalculator.com
              </h1>
            </div>
            <p className="text-sky-700/80 max-w-xl">
              Accurate GPA tools in one place. Light theme, blue and green
              accents, no gradients.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 md:py-10">
        <Hero />

        <section className="grid gap-8 grid-cols-1">
          <SemesterGPA />
          <CumulativeGPA />
          <PercentageToGPA />
          <GPAToPercentage />
          <WAMCalculator />
          <ECTSToGPA />
          <LetterGradeLookup />
        </section>

        <Disclaimer />
      </main>

      <div className="max-w-[1200px] mx-auto flex flex-col gap-10">
        <nav className={clsx(cardCls, "mb-8")} aria-label="On this page">
          <h2 className={h2Cls}>Explore GPA topics</h2>
          <ul className="list-disc pl-6 text-sky-800 grid gap-1">
            <li>
              <a href="#seo-what" className="text-emerald-800 underline">
                What is GPA
              </a>
            </li>
            <li>
              <a href="#seo-how" className="text-emerald-800 underline">
                How GPA is calculated
              </a>
            </li>
            <li>
              <a href="#seo-scales" className="text-emerald-800 underline">
                4.0 vs 4.33 vs 5.0 scales
              </a>
            </li>
            <li>
              <a href="#seo-wam" className="text-emerald-800 underline">
                WAM and ECTS
              </a>
            </li>
            <li>
              <a href="#seo-country" className="text-emerald-800 underline">
                Country conversions
              </a>
            </li>
            <li>
              <a href="#seo-edge" className="text-emerald-800 underline">
                Edge cases
              </a>
            </li>
            <li>
              <a href="#seo-faq" className="text-emerald-800 underline">
                FAQ
              </a>
            </li>
          </ul>
        </nav>

        <section id="seo-what" className={cardCls}>
          <h2 className={h2Cls}>What is GPA</h2>
          <p className="text-sky-700">
            GPA, or Grade Point Average, is the numeric summary of academic
            performance. It translates letter grades like A, B+, or C into
            points and averages them based on course credits. Universities and
            employers use GPA to compare results across terms and degrees.
          </p>
        </section>

        <section id="seo-how" className={cardCls}>
          <h2 className={h2Cls}>How GPA is calculated</h2>
          <p className="text-sky-700">
            The formula is simple: multiply each course grade by its credit
            hours, sum all values, and divide by the total credits. Our
            calculators above handle the math for both term GPA and cumulative
            GPA.
          </p>
          <div className="rounded-xl border border-sky-200 bg-white p-4 text-sky-900">
            <code className="block">
              GPA = Σ(points × credits) ÷ Σ(credits)
            </code>
          </div>
        </section>

        <section id="seo-scales" className={cardCls}>
          <h2 className={h2Cls}>4.0 vs 4.33 vs 5.0 scales</h2>
          <p className="text-sky-700">
            Schools map letter grades differently. The 4.0 scale is standard in
            the United States, the 4.33 scale is common in Canada, and some
            programs use a 5.0 scale. Use the letter grade lookup above to see
            the exact mapping.
          </p>
          <ul className="list-disc pl-6 text-sky-800">
            <li>4.0: A and A+ usually both equal 4.0</li>
            <li>4.33: A+ is 4.33, A is 4.00, A− is 3.67</li>
            <li>
              5.0: Some engineering and advanced programs adopt this scale
            </li>
          </ul>
        </section>

        <section id="seo-wam" className={cardCls}>
          <h2 className={h2Cls}>WAM and ECTS explained</h2>
          <h3 className="text-xl font-semibold text-sky-900">WAM, Australia</h3>
          <p className="text-sky-700">
            WAM (Weighted Average Mark) is a 0–100 measure used by Australian
            universities. It averages marks weighted by credit points.
          </p>
          <div className="rounded-xl border border-sky-200 bg-white p-4 text-sky-900">
            <code className="block">
              WAM = Σ(mark × creditPoints) ÷ Σ(creditPoints)
            </code>
          </div>
          <h3 className="mt-6 text-xl font-semibold text-sky-900">
            ECTS, Europe
          </h3>
          <p className="text-sky-700">
            ECTS grades (A–F) represent relative performance across cohorts.
            Converting to GPA varies by institution. Our calculator provides a
            rough guide only.
          </p>
        </section>

        <section id="seo-country" className={cardCls}>
          <h2 className={h2Cls}>Country-specific conversion notes</h2>
          <ul className="list-disc pl-6 text-sky-800 grid gap-2">
            <li>
              <span className="font-semibold">USA:</span> Standard 4.0 scale;
              some schools weight honors/AP
            </li>
            <li>
              <span className="font-semibold">Canada:</span> Many use 4.33, with
              A+ counting above 4.0
            </li>
            <li>
              <span className="font-semibold">Australia:</span> WAM is the main
              metric; GPA scales vary
            </li>
            <li>
              <span className="font-semibold">Europe:</span> ECTS with local
              scales (0–20, 1–10)
            </li>
            <li>
              <span className="font-semibold">India:</span> CBSE rough rule:
              percentage ÷ 9.5 ≈ CGPA(10)
            </li>
            <li>
              <span className="font-semibold">UK:</span> Classifications (First,
              2:1, 2:2, Third) do not map directly
            </li>
          </ul>
        </section>

        <section id="seo-edge" className={cardCls}>
          <h2 className={h2Cls}>Common GPA edge cases</h2>
          <ul className="list-disc pl-6 text-sky-800 grid gap-2">
            <li>
              <span className="font-semibold">Pass/Fail:</span> Often excluded
              from GPA
            </li>
            <li>
              <span className="font-semibold">Repeated courses:</span> Policy
              differs by school (replace, average, or both)
            </li>
            <li>
              <span className="font-semibold">Withdrawals:</span> Usually no GPA
              impact but still on transcript
            </li>
            <li>
              <span className="font-semibold">Weighted honors:</span> High
              school scales can exceed 4.0
            </li>
            <li>
              <span className="font-semibold">Labs/Seminars:</span> Credit
              weighting differs, always check course outline
            </li>
          </ul>
        </section>

        {/* ========================
          More SEO Sections
      ======================== */}

        <section id="seo-quick-start" className={cardCls}>
          <h2 className={h2Cls}>Quick start: using the GPA calculators</h2>
          <ol className="list-decimal pl-6 text-sky-800 grid gap-2">
            <li>
              Open{" "}
              <a href="#semester-gpa" className="underline text-emerald-800">
                Semester GPA
              </a>{" "}
              and choose the correct scale, such as 4.0, 4.33, or 5.0.
            </li>
            <li>
              Enter credits and letter grades for each course, then review
              points and term GPA.
            </li>
            <li>
              Go to{" "}
              <a href="#cumulative-gpa" className="underline text-emerald-800">
                Cumulative GPA
              </a>{" "}
              and combine your new term with previous credits and GPA.
            </li>
            <li>
              Use{" "}
              <a href="#conversions" className="underline text-emerald-800">
                Percentage to GPA
              </a>{" "}
              or <strong>GPA to Percentage</strong> for quick conversions.
            </li>
            <li>
              Check{" "}
              <a href="#seo-edge" className="underline text-emerald-800">
                edge cases
              </a>{" "}
              like repeated courses or pass grades before finalizing results.
            </li>
          </ol>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href="#semester-gpa" className={btnCls}>
              Start with Semester GPA
            </a>
            <a href="#cumulative-gpa" className={btnCls}>
              Update cumulative GPA
            </a>
          </div>
        </section>

        <section id="seo-formulas" className={cardCls}>
          <h2 className={h2Cls}>GPA formulas by scenario</h2>
          <div className="grid gap-4">
            <div className="rounded-xl border border-sky-200 bg-white p-4">
              <h3 className="text-lg font-semibold text-sky-900">Term GPA</h3>
              <code className="block overflow-x-auto text-sky-900 mt-2">
                Term GPA = Σ(points(letter) × credits) ÷ Σ(credits)
              </code>
            </div>
            <div className="rounded-xl border border-sky-200 bg-white p-4">
              <h3 className="text-lg font-semibold text-sky-900">
                Cumulative GPA update
              </h3>
              <code className="block overflow-x-auto text-sky-900 mt-2">
                New CGPA = (PrevCr × PrevGPA + TermCr × TermGPA) ÷ (PrevCr +
                TermCr)
              </code>
            </div>
            <div className="rounded-xl border border-sky-200 bg-white p-4">
              <h3 className="text-lg font-semibold text-sky-900">WAM</h3>
              <code className="block overflow-x-auto text-sky-900 mt-2">
                WAM = Σ(mark × creditPoints) ÷ Σ(creditPoints)
              </code>
            </div>
            <div className="rounded-xl border border-sky-200 bg-white p-4">
              <h3 className="text-lg font-semibold text-sky-900">
                Percentage to GPA, linear example
              </h3>
              <code className="block overflow-x-auto text-sky-900 mt-2">
                GPA(scale) ≈ percentage ÷ 100 × scale
              </code>
            </div>
          </div>
        </section>

        <section id="seo-examples" className={cardCls}>
          <h2 className={h2Cls}>Worked examples</h2>
          <div className="grid gap-3 text-sky-800">
            <div className="rounded-xl border border-sky-200 bg-white p-4">
              <h3 className="text-lg font-semibold text-sky-900">
                Example 1, term GPA on 4.33
              </h3>
              <p>
                A in a 3 credit course and B+ in a 3 credit course. Points: A =
                4.00, B+ = 3.33.
              </p>
              <p>
                Σ(points × credits) = 4.00 × 3 + 3.33 × 3 = 12 + 9.99 = 21.99.
              </p>
              <p>GPA = 21.99 ÷ 6 = 3.665.</p>
            </div>
            <div className="rounded-xl border border-sky-200 bg-white p-4">
              <h3 className="text-lg font-semibold text-sky-900">
                Example 2, cumulative update
              </h3>
              <p>Previous 30 credits at 3.4. New term 15 credits at 3.7.</p>
              <p>
                New CGPA = (30 × 3.4 + 15 × 3.7) ÷ 45 = (102 + 55.5) ÷ 45 =
                157.5 ÷ 45 = 3.5.
              </p>
            </div>
          </div>
        </section>

        <section id="seo-global" className={cardCls}>
          <h2 className={h2Cls}>Grading systems around the world</h2>
          <p className="text-sky-700">
            GPA scales and marking schemes differ by region. Use our calculators
            to estimate conversions, then confirm with official policies.
          </p>
          <ul className="list-disc pl-6 text-sky-800 grid gap-2">
            <li>
              <strong>United States:</strong> 4.0 scale is common. Department
              rules may vary.
            </li>
            <li>
              <strong>Canada:</strong> Many institutions use 4.33. A+ can be
              4.33.
            </li>
            <li>
              <strong>Australia:</strong> WAM is widely used. GPA scales can
              differ by university.
            </li>
            <li>
              <strong>Europe:</strong> ECTS grades combined with national scales
              such as 1 to 10 or 0 to 20.
            </li>
            <li>
              <strong>India:</strong> Some boards publish percentage to CGPA on
              a 10 point scale. Percentage divided by 9.5 is a rough rule of
              thumb.
            </li>
            <li>
              <strong>UK:</strong> Degree classifications do not map to a single
              GPA. Use conversions as guidance only.
            </li>
          </ul>
        </section>

        <section id="seo-improve" className={cardCls}>
          <h2 className={h2Cls}>Tips to raise GPA responsibly</h2>
          <ul className="list-disc pl-6 text-sky-800 grid gap-2">
            <li>
              Target high credit courses for grade improvement if permitted.
            </li>
            <li>
              Retake courses only when your school replaces grades rather than
              averaging them.
            </li>
            <li>
              Use the cumulative calculator to model scenarios before making
              decisions.
            </li>
            <li>Balance workload to protect both GPA and completion speed.</li>
            <li>
              Meet advisors to confirm how repeated or withdrawn courses affect
              your record.
            </li>
          </ul>
        </section>

        <section id="seo-intent" className={cardCls}>
          <h2 className={h2Cls}>Popular GPA searches and intents</h2>
          <p className="text-sky-700">
            Students often look for these topics when comparing scales and
            planning applications.
          </p>
          <ul className="list-disc pl-6 text-sky-800 grid gap-2">
            <li>Convert 85 percent to GPA on 4.33</li>
            <li>Map A minus to points on 4.0 and 4.33</li>
            <li>Difference between GPA and WAM</li>
            <li>ECTS grade to GPA estimate</li>
            <li>How to boost cumulative GPA before graduation</li>
          </ul>
        </section>

        <section id="seo-glossary" className={cardCls}>
          <h2 className={h2Cls}>GPA glossary</h2>
          <dl className="grid gap-3">
            <div className="rounded-xl border border-sky-100 bg-sky-50 p-3">
              <dt className="font-semibold text-sky-900">Credits</dt>
              <dd className="text-sky-700">
                Workload units used to weight each course in GPA and WAM
                calculations.
              </dd>
            </div>
            <div className="rounded-xl border border-sky-100 bg-sky-50 p-3">
              <dt className="font-semibold text-sky-900">Grade points</dt>
              <dd className="text-sky-700">
                Numeric values assigned to letters such as A or B+. They differ
                by scale.
              </dd>
            </div>
            <div className="rounded-xl border border-sky-100 bg-sky-50 p-3">
              <dt className="font-semibold text-sky-900">Scale</dt>
              <dd className="text-sky-700">
                The maximum GPA, for example 4.0, 4.33, or 5.0.
              </dd>
            </div>
            <div className="rounded-xl border border-sky-100 bg-sky-50 p-3">
              <dt className="font-semibold text-sky-900">WAM</dt>
              <dd className="text-sky-700">
                Weighted Average Mark on a 0 to 100 scale used by many
                Australian universities.
              </dd>
            </div>
            <div className="rounded-xl border border-sky-100 bg-sky-50 p-3">
              <dt className="font-semibold text-sky-900">ECTS</dt>
              <dd className="text-sky-700">
                European Credit Transfer and Accumulation System that can
                include letter grades A to F.
              </dd>
            </div>
          </dl>
        </section>

        <section id="seo-privacy" className={cardCls}>
          <h2 className={h2Cls}>Accuracy, accessibility, and privacy</h2>
          <ul className="list-disc pl-6 text-sky-800 grid gap-2">
            <li>
              Calculations use simple, transparent formulas that you can verify
              by hand.
            </li>
            <li>
              The interface is keyboard friendly and screen reader friendly.
            </li>
            <li>No account is required to use the calculators.</li>
            <li>Always confirm official results with your institution.</li>
          </ul>
        </section>

        <section id="seo-directory" className={cardCls}>
          <h2 className={h2Cls}>GPA calculator directory</h2>
          <p className="text-sky-700">
            Quick links to every tool on this page.
          </p>
          <ul className="grid gap-3 md:grid-cols-2 text-sky-800">
            <li className="rounded-xl border border-sky-100 bg-sky-50 p-3">
              <a href="#semester-gpa" className="underline text-emerald-800">
                Semester GPA
              </a>
              <p className="text-sky-700">
                Compute a term GPA using credits and letter grades on 4.0, 4.33,
                or 5.0.
              </p>
            </li>
            <li className="rounded-xl border border-sky-100 bg-sky-50 p-3">
              <a href="#cumulative-gpa" className="underline text-emerald-800">
                Cumulative GPA
              </a>
              <p className="text-sky-700">
                Update your overall average by combining previous credits with a
                new term.
              </p>
            </li>
            <li className="rounded-xl border border-sky-100 bg-sky-50 p-3">
              <a href="#conversions" className="underline text-emerald-800">
                Percentage to GPA
              </a>
              <p className="text-sky-700">
                Convert 0 to 100 marks to 4.0, 4.33, or 5.0 estimates.
              </p>
            </li>
            <li className="rounded-xl border border-sky-100 bg-sky-50 p-3">
              <a href="#conversions" className="underline text-emerald-800">
                GPA to Percentage
              </a>
              <p className="text-sky-700">
                Reverse map GPA to an approximate percentage.
              </p>
            </li>
            <li className="rounded-xl border border-sky-100 bg-sky-50 p-3">
              <a href="#seo-wam" className="underline text-emerald-800">
                WAM calculator
              </a>
              <p className="text-sky-700">
                Weighted Average Mark for Australian universities with credit
                points.
              </p>
            </li>
            <li className="rounded-xl border border-sky-100 bg-sky-50 p-3">
              <a href="#seo-wam" className="underline text-emerald-800">
                ECTS to GPA
              </a>
              <p className="text-sky-700">
                Rough mapping from ECTS letters A to F to 4.0 style GPA.
              </p>
            </li>
          </ul>
        </section>

        <section id="seo-scale-highlights" className={cardCls}>
          <h2 className={h2Cls}>Scale comparison highlights</h2>
          <ul className="list-disc pl-6 text-sky-800 grid gap-2">
            <li>
              <span className="font-semibold">4.0:</span> Many schools treat A
              and A+ as 4.0. Fine for broad comparison.
            </li>
            <li>
              <span className="font-semibold">4.33:</span> A+ can be 4.33.
              Useful for distinguishing top performance.
            </li>
            <li>
              <span className="font-semibold">5.0:</span> Used by select
              programs. Check faculty handbooks for details.
            </li>
            <li>
              <span className="font-semibold">Tip:</span> Always match the scale
              used on your transcript when reporting GPA.
            </li>
          </ul>
        </section>

        <section id="seo-policy-variation" className={cardCls}>
          <h2 className={h2Cls}>Institution policy differences</h2>
          <p className="text-sky-700">
            GPA rules can differ by department and year. Review your academic
            calendar for grade replacement, minimum pass, rounding, and honors
            rules.
          </p>
          <ul className="list-disc pl-6 text-sky-800 grid gap-2">
            <li>Grade replacement versus averaging for repeated courses</li>
            <li>Minimum pass thresholds and probation policies</li>
            <li>Term versus cumulative standing calculations</li>
            <li>Transcript rounding rules, for example to two decimals</li>
          </ul>
        </section>

        <section id="seo-admissions" className={cardCls}>
          <h2 className={h2Cls}>Admissions and scholarship context</h2>
          <p className="text-sky-700">
            Programs may publish typical GPA ranges for consideration. Use the
            calculators to model scenarios, then verify with official pages
            before applying.
          </p>
          <ul className="list-disc pl-6 text-sky-800 grid gap-2">
            <li>Model target term GPAs to reach a cumulative goal</li>
            <li>
              Check whether your program uses last 60 credits, major GPA, or
              overall GPA
            </li>
            <li>
              Confirm if external transcripts are converted to local scales
            </li>
          </ul>
        </section>

        <section id="seo-transfer-studyabroad" className={cardCls}>
          <h2 className={h2Cls}>Transfer credits and study abroad</h2>
          <p className="text-sky-700">
            Transfer and exchange coursework can be recorded as transfer credit
            without local grade points. Ask your registrar how these entries
            affect your GPA.
          </p>
          <ul className="list-disc pl-6 text-sky-800 grid gap-2">
            <li>Credit only entries may not change GPA</li>
            <li>Some schools convert grades, others do not</li>
            <li>Keep copies of official syllabi for evaluation</li>
          </ul>
        </section>

        <section id="seo-rounding" className={cardCls}>
          <h2 className={h2Cls}>Rounding and precision</h2>
          <p className="text-sky-700">
            Calculators here display three decimals for clarity. Transcripts may
            round to two decimals or apply institution specific rules.
          </p>
          <ul className="list-disc pl-6 text-sky-800 grid gap-2">
            <li>Report GPA with the same precision your transcript shows</li>
            <li>Do not round up beyond official policy</li>
          </ul>
        </section>

        <section id="seo-mobile" className={cardCls}>
          <h2 className={h2Cls}>Mobile friendly GPA tools</h2>
          <p className="text-sky-700">
            All calculators are responsive and keyboard accessible. Input fields
            use simple number controls to make editing fast on phones and
            tablets.
          </p>
        </section>

        <section id="seo-long-tail" className={cardCls}>
          <h2 className={h2Cls}>Popular long tail GPA questions</h2>
          <ul className="list-disc pl-6 text-sky-800 grid gap-2">
            <li>How to convert 3.7 on 4.33 to a percentage</li>
            <li>Is A minus equal to 3.7 on a 4.0 scale</li>
            <li>What is B plus on 5.0 scale</li>
            <li>How to reach 3.0 cumulative from 2.8 before graduation</li>
            <li>Does pass fail affect graduate admissions</li>
          </ul>
        </section>

        <section id="seo-best-practices" className={cardCls}>
          <h2 className={h2Cls}>Best practices for GPA planning</h2>
          <ol className="list-decimal pl-6 text-sky-800 grid gap-2">
            <li>
              Use the cumulative calculator to simulate outcomes before dropping
              or retaking a course
            </li>
            <li>
              Prioritize courses with higher credit weights when seeking
              improvement
            </li>
            <li>Confirm department level rules that override general policy</li>
            <li>Keep a copy of your academic advising notes for reference</li>
          </ol>
        </section>

        <section id="seo-faq" className={cardCls}>
          <h2 className={h2Cls}>GPA calculator FAQ</h2>
          <details className="rounded-xl border border-sky-200 bg-white p-4">
            <summary className="font-semibold text-sky-900">
              Is 4.33 more precise than 4.0?
            </summary>
            <p className="mt-2 text-sky-700">
              Yes, it distinguishes A+ from A. Use the scale listed in your
              school’s policy.
            </p>
          </details>
          <details className="rounded-xl border border-sky-200 bg-white p-4">
            <summary className="font-semibold text-sky-900">
              Do all A grades count the same?
            </summary>
            <p className="mt-2 text-sky-700">
              On 4.0, A and A+ are often both 4.0. On 4.33, A+ is higher.
            </p>
          </details>
          <details className="rounded-xl border border-sky-200 bg-white p-4">
            <summary className="font-semibold text-sky-900">
              Can GPA be converted from percentage accurately?
            </summary>
            <p className="mt-2 text-sky-700">
              Only approximately. Each school has its own rules. Use our tools
              for estimates.
            </p>
          </details>
          <details className="rounded-xl border border-sky-200 bg-white p-4">
            <summary className="font-semibold text-sky-900">
              What’s the difference between GPA and WAM?
            </summary>
            <p className="mt-2 text-sky-700">
              GPA uses points mapped from letters; WAM averages marks out of
              100.
            </p>
          </details>
          <details className="rounded-xl border border-sky-200 bg-white p-4">
            <summary className="font-semibold text-sky-900">
              Do withdrawals or pass grades affect GPA?
            </summary>
            <p className="mt-2 text-sky-700">
              Typically no, but they remain visible on your transcript.
            </p>
          </details>
        </section>
      </div>

      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "GPA calculator directory",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Semester GPA",
              url: "https://ilovegpacalculator.com/#semester-gpa",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Cumulative GPA",
              url: "https://ilovegpacalculator.com/#cumulative-gpa",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Percentage to GPA",
              url: "https://ilovegpacalculator.com/#conversions",
            },
            {
              "@type": "ListItem",
              position: 4,
              name: "GPA to Percentage",
              url: "https://ilovegpacalculator.com/#conversions",
            },
            {
              "@type": "ListItem",
              position: 5,
              name: "WAM calculator",
              url: "https://ilovegpacalculator.com/#seo-wam",
            },
            {
              "@type": "ListItem",
              position: 6,
              name: "ECTS to GPA",
              url: "https://ilovegpacalculator.com/#seo-wam",
            },
          ],
        })}
      </script>

      {/* Structured data: Speakable to surface short answers via voice assistants */}
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "GPA Calculators",
          speakable: {
            "@type": "SpeakableSpecification",
            xpath: [
              "/html/body//section[@id='seo-how']//h2",
              "/html/body//section[@id='seo-how']//code",
            ],
          },
        })}
      </script>

      {/* JSON-LD structured FAQ for SEO */}
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Is 4.33 more precise than 4.0?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. It distinguishes A+ from A. Always follow your school’s official scale.",
              },
            },
            {
              "@type": "Question",
              name: "Do all A grades count the same?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "On 4.0, A and A+ can both be 4.0. On 4.33, A+ is worth more.",
              },
            },
            {
              "@type": "Question",
              name: "Can GPA be converted from percentage accurately?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Conversions are only rough. Each school sets its own rules.",
              },
            },
            {
              "@type": "Question",
              name: "What’s the difference between GPA and WAM?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "GPA uses letter–point scales, WAM averages numeric marks weighted by credits.",
              },
            },
            {
              "@type": "Question",
              name: "Do withdrawals or pass grades affect GPA?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Often not, but they remain listed on the transcript.",
              },
            },
          ],
        })}
      </script>

      {/* Structured data: HowTo for rich results */}
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to calculate your GPA",
          description:
            "Step by step guide to compute term GPA and update cumulative GPA using credits and letter grades.",
          step: [
            {
              "@type": "HowToStep",
              name: "Pick the correct scale",
              text: "Choose 4.0, 4.33, or 5.0 based on your school policy.",
            },
            {
              "@type": "HowToStep",
              name: "Enter courses",
              text: "Add each course with its credits and letter grade.",
            },
            {
              "@type": "HowToStep",
              name: "Review term GPA",
              text: "Sum grade points times credits and divide by total credits.",
            },
            {
              "@type": "HowToStep",
              name: "Update cumulative GPA",
              text: "Combine previous credits and GPA with your new term values.",
            },
          ],
          tool: [
            { "@type": "HowToTool", name: "Semester GPA calculator" },
            { "@type": "HowToTool", name: "Cumulative GPA calculator" },
          ],
          estimatedCost: {
            "@type": "MonetaryAmount",
            currency: "USD",
            value: "0",
          },
        })}
      </script>

      {/* Structured data: Organization and WebSite with SearchAction */}
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "ilovegpacalculator.com",
          url: "https://ilovegpacalculator.com",
          logo: "https://ilovegpacalculator.com/icon.png",
          sameAs: ["https://ilovegpacalculator.com"],
        })}
      </script>
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "ilovegpacalculator.com",
          url: "https://ilovegpacalculator.com",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://ilovegpacalculator.com/?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        })}
      </script>

      {/* Structured data: Breadcrumbs for clarity in SERP */}
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://ilovegpacalculator.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "GPA Calculators",
            },
          ],
        })}
      </script>

      <footer className="mt-10 border-t border-sky-100 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-sky-600 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <span>© {new Date().getFullYear()} ilovegpacalculator.com</span>
          <span>
            Made with care for students. No gradients, friendly colors.
          </span>
        </div>
      </footer>
    </div>
  );
}

function Hero() {
  return (
    <section className={clsx(cardCls, "mb-8")}>
      <h2 className="text-2xl md:text-3xl font-bold text-sky-900 tracking-tight">
        All GPA calculators on a single page
      </h2>
      <p className="text-sky-700 max-w-2xl">
        Choose a calculator below. You can switch scales like 4.0, 4.33, or 5.0.
        Conversions are configurable because grading varies by country and
        school.
      </p>
      <div className="flex flex-wrap gap-3">
        <a href="#semester-gpa" className={btnCls}>
          Semester GPA
        </a>
        <a href="#cumulative-gpa" className={btnCls}>
          Cumulative
        </a>
        <a href="#conversions" className={btnCls}>
          Conversions
        </a>
      </div>
    </section>
  );
}

/* ========================
   1) Semester GPA  — grid layout
======================== */
function SemesterGPA() {
  type Row = { id: string; credits: number; letter: Letter };

  const [scale, setScale] = React.useState<ScaleKey>("4.33");
  const [rows, setRows] = React.useState<Row[]>([
    { id: uid(), credits: 3, letter: "A" },
    { id: uid(), credits: 3, letter: "B+" },
  ]);

  const points = SCALE_MAPS[scale];

  const totals = React.useMemo(() => {
    const totalCredits = rows.reduce((s, r) => s + (r.credits || 0), 0);
    const totalPoints = rows.reduce(
      (s, r) => s + (r.credits || 0) * (points[r.letter] ?? 0),
      0
    );
    const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
    return { totalCredits, totalPoints, gpa };
  }, [rows, points]);

  const addRow = () =>
    setRows((r) => [...r, { id: uid(), credits: 3, letter: "B" }]);
  const removeRow = (id: string) =>
    setRows((r) => r.filter((x) => x.id !== id));
  const resetRows = () => setRows([{ id: uid(), credits: 3, letter: "A" }]);

  return (
    <article id="semester-gpa" className={cardCls}>
      <h2 className={h2Cls}>Semester GPA</h2>
      <p className="text-sky-700">
        Weighted by credits. Pick a scale that matches your school.
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        <label className="flex flex-col gap-1 max-w-sm">
          <span className="text-sm text-sky-700">Scale</span>
          <select
            value={scale}
            onChange={(e) => setScale(e.target.value as ScaleKey)}
            className={selectCls}
          >
            <option value="4.0">4.0, common in USA</option>
            <option value="4.33">4.33, common in Canada</option>
            <option value="5.0">5.0, some programs</option>
          </select>
        </label>
        <div className="md:col-span-2 flex gap-3 items-end">
          <button onClick={addRow} className={btnCls}>
            Add course
          </button>
          <button onClick={resetRows} className={btnCls}>
            Reset
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="hidden md:grid md:grid-cols-12 text-sm text-sky-700">
          <div className="col-span-2">Course</div>
          <div className="col-span-3">Credits</div>
          <div className="col-span-3">Letter</div>
          <div className="col-span-2">Points</div>
          <div className="col-span-2" />
        </div>

        {rows.map((row, idx) => {
          const rowPts = (row.credits || 0) * (points[row.letter] ?? 0);
          return (
            <div
              key={row.id}
              className="grid grid-cols-12 items-center gap-4 rounded-xl border border-sky-200 bg-sky-50/30 p-4"
            >
              <div className="col-span-12 md:col-span-2 text-sky-700">
                <span className="md:hidden text-xs text-sky-600 block">
                  Course
                </span>
                #{idx + 1}
              </div>

              <div className="col-span-12 md:col-span-3">
                <label className="md:hidden text-xs text-sky-600">
                  Credits
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={row.credits}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setRows((r) =>
                      r.map((x) => (x.id === row.id ? { ...x, credits: v } : x))
                    );
                  }}
                  className={inputCls}
                />
              </div>

              <div className="col-span-12 md:col-span-3">
                <label className="md:hidden text-xs text-sky-600">Letter</label>
                <select
                  value={row.letter}
                  onChange={(e) => {
                    const v = e.target.value as Letter;
                    setRows((r) =>
                      r.map((x) => (x.id === row.id ? { ...x, letter: v } : x))
                    );
                  }}
                  className={selectCls}
                >
                  {LETTERS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-span-12 md:col-span-2">
                <label className="md:hidden text-xs text-sky-600">Points</label>
                <div className="h-11 grid place-items-center rounded-xl border border-sky-200 bg-white px-3 tabular-nums text-sky-900">
                  {toFixedSafe(rowPts)}
                </div>
              </div>

              <div className="col-span-12 md:col-span-2 md:justify-self-end">
                <button onClick={() => removeRow(row.id)} className={btnCls}>
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-12 items-center gap-4 border-top border-emerald-200 pt-0" />

      <div className="grid grid-cols-12 items-center gap-4 border-t border-emerald-200 pt-4">
        <div className="col-span-12 md:col-span-4 font-semibold text-sky-900">
          Totals
        </div>
        <div className="col-span-6 md:col-span-4 text-sky-800">
          Credits:{" "}
          <span className="tabular-nums font-semibold">
            {toFixedSafe(totals.totalCredits, 2)}
          </span>
        </div>
        <div className="col-span-6 md:col-span-4 text-sky-800">
          Points:{" "}
          <span className="tabular-nums font-semibold">
            {toFixedSafe(totals.totalPoints)}
          </span>
        </div>
      </div>

      <div className="text-sky-900">
        GPA: <span className="font-bold">{toFixedSafe(totals.gpa, 3)}</span> on
        a {scale} scale
      </div>
    </article>
  );
}

/* ========================
   2) Cumulative GPA
======================== */
function CumulativeGPA() {
  const [scale, setScale] = React.useState<ScaleKey>("4.33");
  const [prevCredits, setPrevCredits] = React.useState(30);
  const [prevGPA, setPrevGPA] = React.useState(3.4);
  const [termCredits, setTermCredits] = React.useState(15);
  const [termGPA, setTermGPA] = React.useState(3.7);

  const cgpa = React.useMemo(() => {
    const totalPts = prevCredits * prevGPA + termCredits * termGPA;
    const totalCr = prevCredits + termCredits;
    return totalCr > 0 ? totalPts / totalCr : 0;
  }, [prevCredits, prevGPA, termCredits, termGPA]);

  return (
    <article id="cumulative-gpa" className={cardCls}>
      <h2 className={h2Cls}>Cumulative GPA</h2>
      <p className="text-sky-700">Update your overall GPA with a new term.</p>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-sm text-sky-700">Scale</span>
          <select
            value={scale}
            onChange={(e) => setScale(e.target.value as ScaleKey)}
            className={selectCls}
          >
            <option value="4.0">4.0</option>
            <option value="4.33">4.33</option>
            <option value="5.0">5.0</option>
          </select>
        </label>
        <div />

        <NumberField
          label="Previous credits"
          value={prevCredits}
          onChange={setPrevCredits}
        />
        <NumberField
          label={`Previous GPA (0 to ${scale})`}
          value={prevGPA}
          onChange={setPrevGPA}
        />
        <NumberField
          label="This term credits"
          value={termCredits}
          onChange={setTermCredits}
        />
        <NumberField
          label={`This term GPA (0 to ${scale})`}
          value={termGPA}
          onChange={setTermGPA}
        />
      </div>

      <div className="text-sky-900">
        New cumulative GPA:{" "}
        <span className="font-bold">{toFixedSafe(cgpa, 3)}</span> on a {scale}{" "}
        scale
      </div>
    </article>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm text-sky-700">{label}</span>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={inputCls}
      />
    </label>
  );
}

/* ========================
   3) Percentage → GPA
======================== */
function PercentageToGPA() {
  type Preset = "USA 4.0" | "Canada 4.33" | "Linear 5.0" | "India (CBSE rough)";

  const [preset, setPreset] = React.useState<Preset>("Canada 4.33");
  const [percent, setPercent] = React.useState(85);

  const result = React.useMemo(() => {
    const p = Math.max(0, Math.min(100, percent));
    switch (preset) {
      case "USA 4.0":
        return (p / 100) * 4.0;
      case "Canada 4.33":
        return (p / 100) * 4.33;
      case "Linear 5.0":
        return (p / 100) * 5.0;
      case "India (CBSE rough)": {
        // rough conversion: CGPA(10) = percentage / 9.5, then map to 4.0
        const cgpa10 = p / 9.5;
        return (cgpa10 / 10) * 4.0;
      }
    }
  }, [preset, percent]);

  return (
    <article id="conversions" className={cardCls}>
      <h2 className={h2Cls}>Percentage to GPA</h2>
      <p className="text-sky-700">
        Select a preset. You can tweak the output as an estimate.
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        <label className="flex flex-col gap-1 md:col-span-2">
          <span className="text-sm text-sky-700">Preset</span>
          <select
            value={preset}
            onChange={(e) => setPreset(e.target.value as Preset)}
            className={selectCls}
          >
            <option>USA 4.0</option>
            <option>Canada 4.33</option>
            <option>Linear 5.0</option>
            <option>India (CBSE rough)</option>
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm text-sky-700">Percentage, 0 to 100</span>
          <input
            type="number"
            min={0}
            max={100}
            value={percent}
            onChange={(e) => setPercent(Number(e.target.value))}
            className={inputCls}
          />
        </label>
      </div>

      <div className="text-sky-900">
        Estimated GPA:{" "}
        <span className="font-bold">{toFixedSafe(result ?? 0, 3)}</span>
      </div>
    </article>
  );
}

/* ========================
   4) GPA → Percentage
======================== */
function GPAToPercentage() {
  const [scale, setScale] = React.useState<ScaleKey>("4.33");
  const [gpa, setGpa] = React.useState(3.6);

  const percent = React.useMemo(() => {
    const max = Number(scale);
    return max > 0 ? (gpa / max) * 100 : 0;
  }, [gpa, scale]);

  return (
    <article className={cardCls}>
      <h2 className={h2Cls}>GPA to Percentage</h2>
      <p className="text-sky-700">
        Simple proportional conversion. Schools may use custom mappings.
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        <label className="flex flex-col gap-1">
          <span className="text-sm text-sky-700">Scale</span>
          <select
            value={scale}
            onChange={(e) => setScale(e.target.value as ScaleKey)}
            className={selectCls}
          >
            <option value="4.0">4.0</option>
            <option value="4.33">4.33</option>
            <option value="5.0">5.0</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 md:col-span-2">
          <span className="text-sm text-sky-700">GPA</span>
          <input
            type="number"
            value={gpa}
            onChange={(e) => setGpa(Number(e.target.value))}
            className={inputCls}
          />
        </label>
      </div>

      <div className="text-sky-900">
        Estimated percentage:{" "}
        <span className="font-bold">{toFixedSafe(percent, 2)}%</span>
      </div>
    </article>
  );
}

/* ========================
   5) WAM (Australia) — grid layout
======================== */
function WAMCalculator() {
  type Row = { id: string; creditPoints: number; mark: number };

  const [rows, setRows] = React.useState<Row[]>([
    { id: uid(), creditPoints: 6, mark: 78 },
    { id: uid(), creditPoints: 6, mark: 85 },
  ]);

  const wam = React.useMemo(() => {
    const totalCP = rows.reduce((s, r) => s + (r.creditPoints || 0), 0);
    const total = rows.reduce(
      (s, r) => s + (r.creditPoints || 0) * (r.mark || 0),
      0
    );
    return totalCP > 0 ? total / totalCP : 0;
  }, [rows]);

  const addRow = () =>
    setRows((r) => [...r, { id: uid(), creditPoints: 6, mark: 75 }]);
  const removeRow = (id: string) =>
    setRows((r) => r.filter((x) => x.id !== id));

  return (
    <article className={cardCls}>
      <h2 className={h2Cls}>WAM, Australia</h2>
      <p className="text-sky-700">
        Weighted Average Mark. Sum of mark times credit points, divided by total
        credit points.
      </p>

      <div className="space-y-3">
        <div className="hidden md:grid md:grid-cols-12 text-sm text-sky-700">
          <div className="col-span-2">Unit</div>
          <div className="col-span-4">Credit points</div>
          <div className="col-span-4">Mark, 0 to 100</div>
          <div className="col-span-2" />
        </div>

        {rows.map((row, idx) => (
          <div
            key={row.id}
            className="grid grid-cols-12 items-center gap-4 rounded-xl border border-sky-200 bg-sky-50/30 p-4"
          >
            <div className="col-span-12 md:col-span-2 text-sky-700">
              <span className="md:hidden text-xs text-sky-600 block">Unit</span>
              #{idx + 1}
            </div>

            <div className="col-span-12 md:col-span-4">
              <label className="md:hidden text-xs text-sky-600">
                Credit points
              </label>
              <input
                type="number"
                min={0}
                value={row.creditPoints}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setRows((r) =>
                    r.map((x) =>
                      x.id === row.id ? { ...x, creditPoints: v } : x
                    )
                  );
                }}
                className={inputCls}
              />
            </div>

            <div className="col-span-12 md:col-span-4">
              <label className="md:hidden text-xs text-sky-600">Mark</label>
              <input
                type="number"
                min={0}
                max={100}
                value={row.mark}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setRows((r) =>
                    r.map((x) => (x.id === row.id ? { ...x, mark: v } : x))
                  );
                }}
                className={inputCls}
              />
            </div>

            <div className="col-span-12 md:col-span-2 md:justify-self-end">
              <button onClick={() => removeRow(row.id)} className={btnCls}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button onClick={addRow} className={btnCls}>
          Add unit
        </button>
      </div>

      <div className="mt-4 grid grid-cols-12 items-center gap-4 border-t border-emerald-200 pt-4">
        <div className="col-span-12 md:col-span-6 font-semibold text-sky-900">
          WAM
        </div>
        <div className="col-span-12 md:col-span-6 tabular-nums font-bold text-sky-900">
          {toFixedSafe(wam, 2)}
        </div>
      </div>
    </article>
  );
}

/* ========================
   6) ECTS → GPA (rough)
======================== */
function ECTSToGPA() {
  const [grade, setGrade] = React.useState("A");
  const mapping: Record<string, number> = {
    A: 4.0,
    B: 3.5,
    C: 3.0,
    D: 2.0,
    E: 1.0,
    FX: 0,
    F: 0,
  };

  return (
    <article className={cardCls}>
      <h2 className={h2Cls}>ECTS to GPA, rough</h2>
      <p className="text-sky-700">
        ECTS grades map differently by school. This is a simple approximation.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-sm text-sky-700">ECTS grade</span>
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className={selectCls}
          >
            {Object.keys(mapping).map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-end">
          <div className="text-sky-900">
            Approx GPA:{" "}
            <span className="font-bold">{toFixedSafe(mapping[grade], 2)}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ========================
   7) Letter grade lookup
======================== */
function LetterGradeLookup() {
  const [scale, setScale] = React.useState<ScaleKey>("4.33");
  const map = SCALE_MAPS[scale];

  return (
    <article className={cardCls}>
      <h2 className={h2Cls}>Letter grade lookup</h2>
      <p className="text-sky-700">
        See numeric points per letter for the chosen scale.
      </p>

      <div className="flex items-center gap-3">
        <label className="flex flex-col gap-1 max-w-xs">
          <span className="text-sm text-sky-700">Scale</span>
          <select
            value={scale}
            onChange={(e) => setScale(e.target.value as ScaleKey)}
            className={selectCls}
          >
            <option value="4.0">4.0</option>
            <option value="4.33">4.33</option>
            <option value="5.0">5.0</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {LETTERS.map((L) => (
          <div
            key={L}
            className="rounded-xl border border-sky-100 bg-sky-50 p-3"
          >
            <div className="text-sm text-sky-600">{L}</div>
            <div className="text-lg font-semibold text-sky-900">{map[L]}</div>
          </div>
        ))}
      </div>
    </article>
  );
}

/* ========================
   Disclaimer
======================== */
function Disclaimer() {
  return (
    <section className="mt-8 text-sm text-sky-700 bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
      <p>
        Conversions are approximations. Schools use different policies by
        program and year. For official results, always check your institution
        rules.
      </p>
    </section>
  );
}
