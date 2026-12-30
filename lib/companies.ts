import { recipes, isRecipe, type Company, type Recipe } from "./recipes.ts";
import { skills } from "./content/skills.ts";

export const edition = 2026;
export const evidenceLabels = {
  format: "Published format",
  sample: "Official sample",
  paper: "Verified previous paper",
  guide: "Employer guidance",
} as const;
export type Source = {
  year: number | null;
  kind: keyof typeof evidenceLabels;
  url: string;
  note: string;
  checked: string;
  // A publisher must explicitly attest actual use for the stated exam year.
  useEvidence?: string;
};
export type Rehearsal = {
  title: string;
  prompt: string;
  checks: string[];
  solution: string;
};
export type Path = {
  id: Company;
  name: string;
  category: string;
  region: string;
  cohort: string;
  role: string;
  brief: string;
  gap: string;
  rounds: Recipe[];
  sources: Source[];
  exercises: Rehearsal[];
};
const source = (
  year: Source["year"],
  kind: Source["kind"],
  url: string,
  note: string,
): Source => ({ year, kind, url, note, checked: "2026-12-30" });
const infy = "https://www.infosys.com";
const archive = (year: number, note: string) =>
  source(
    year,
    "format",
    infy +
      "/newsroom/features/" +
      year +
      "/hackwithinfy-" +
      (year === 2018 ? "india-" : "") +
      year +
      ".html",
    note,
  );
const sample = (year: number) =>
  source(
    year,
    "sample",
    infy +
      "/careers/hackwithinfy/" +
      year +
      (year === 2024 ? "/images" : "") +
      "/sample-questions_hwi.pdf",
    "Publisher’s coding examples (PDF). No claim of exam use.",
  );
const ion =
  "https://www.tcsion.com/hub/national-qualifier-test/cognitive-ability/";
export const paths: Path[] = [
  {
    id: "tcs",
    name: "TCS All India NQT",
    category: "Campus hiring",
    region: "India",
    role: "Graduate technology hiring",
    cohort:
      "2026 drive · 2024–26 graduating batches in listed programmes. Check degree and academic criteria with TCS.",
    brief:
      "Foundation covers numerical, verbal and reasoning skills. Advanced combines quantitative reasoning and coding. TCS requires Advanced for Digital or Prime consideration in this drive.",
    gap: "These short drills sample concepts. No full coding editor, advanced syllabus or selection cutoffs.",
    rounds: ["foundation", "advanced", "applied"],
    sources: [
      source(
        2026,
        "format",
        "https://www.tcs.com/careers/india/tcs-all-india-nqt-hiring",
        "Foundation 75 min, then Advanced 115 min including 90 min of coding. Compare the 90-minute test documented in 2018. Intervening changes are unverified here.",
      ),
      source(
        2018,
        "format",
        "https://www.tcs.com/who-we-are/newsroom/press-release/tcs-democratizes-recruitment-provide-equal-opportunity-young-engineers-across-india",
        "A 90-minute campus test covered English, quantitative aptitude, programming concepts and coding.",
      ),
    ],
    exercises: [
      {
        title: "Numerical · Verify the base",
        prompt:
          "A campus shuttle fare rises 25% to ₹150. A student says a 25% discount restores the old fare. Explain the correction.",
        checks: [
          "Recover the original fare",
          "Compute the discount on ₹150",
          "Give the restoring percentage",
        ],
        solution:
          "Divide 150 by 1.25 to get ₹120. A quarter off ₹150 leaves ₹112.50. The needed reduction is ₹30 out of ₹150, or 20%.",
      },
      {
        title: "Advanced · Coding walkthrough",
        prompt:
          "Return the first index whose score meets a cutoff in a sorted ascending list. Trace cutoff 7 on [2, 7, 7, 9]. Return the length if none qualify.",
        checks: [
          "Set an exclusive upper bound",
          "Keep a matching midpoint in play",
          "Test empty and duplicate inputs",
        ],
        solution:
          "Start lo = 0, hi = length. While lo < hi, take the floor midpoint. If its score is below 7, set lo = mid + 1. Otherwise set hi = mid. Bounds become [0,2), [0,1), [1,1). Return 1. Empty gives 0. Each step halves the interval.",
      },
    ],
  },
  {
    id: "ion",
    name: "TCS iON NQT",
    category: "Skills assessment",
    region: "India",
    role: "Cognitive Ability",
    cohort:
      "Multi-employer assessment · No single hiring year. Check the provider’s eligibility and each employer’s requirements.",
    brief:
      "Practise numerical, verbal and reasoning skills for the Cognitive variant. The separate TCS hiring drive has its own rules.",
    gap: "This drill omits the psychometric component. No provider score or employer eligibility is inferred.",
    rounds: ["cognitive", "reasoningMix"],
    sources: [
      source(
        null,
        "format",
        ion,
        "Cognitive variant overview and assessment components. Provider products may carry a fee.",
      ),
      source(
        null,
        "sample",
        ion,
        "Find the sample test on the provider page. Its assessment year is unspecified.",
      ),
      source(
        2024,
        "format",
        ion,
        "The FAQ marks March 2024 as a format boundary for comparing best scores. It does not detail every change.",
      ),
      source(
        2020,
        "format",
        "https://www.tcs.com/who-we-are/newsroom/press-release/tcs-ion-open-its-national-qualifier-test-to-all-corporates",
        "TCS iON announced a common assessment for multiple employers.",
      ),
    ],
    exercises: [
      {
        title: "Verbal · Edit a claim",
        prompt:
          "A brochure says that 9 of 12 volunteer testers finished early. Rewrite ‘Three quarters of all applicants finish early’ without overstating the evidence.",
        checks: [
          "Keep the volunteer group",
          "Report the fraction",
          "Avoid a prediction about applicants",
        ],
        solution:
          "Nine of the twelve volunteer testers (75%) finished early. We lack data about the rest of the applicants.",
      },
      {
        title: "Reasoning · Find a counterexample",
        prompt:
          "A pass is issued only after identity verification. An applicant is verified. Must a pass have been issued? Explain with a possible timeline.",
        checks: [
          "Identify the necessary condition",
          "Describe a verified applicant without a pass",
        ],
        solution:
          "No. Verification could finish at noon while issuance is scheduled for 13:00. The rule forbids an unverified pass, but allows a delay.",
      },
    ],
  },
  {
    id: "infy",
    name: "Infosys HackWithInfy",
    category: "Coding contest",
    region: "India",
    role: "Engineering students",
    cohort:
      "2026 competition · Engineering class of 2027 on the India path. Regional rules may differ.",
    brief:
      "The published India sequence starts with a virtual coding contest, then an in-person contest and a grand finale.",
    gap: "Trace algorithms and plan a team solution here. Full contest code submission and a team hackathon are outside this rehearsal.",
    rounds: ["qualifier", "ranges", "structures"],
    sources: [
      source(
        2026,
        "format",
        infy + "/careers/hackwithinfy.html",
        "Two qualifying rounds before the finale, compared with one online qualifier in the 2022 guide.",
      ),
      sample(2026),
      sample(2025),
      source(
        2025,
        "format",
        infy + "/newsroom/features/2026/hackwithinfy-2025.html",
        "The 2025 finale included a 40-hour team hackathon.",
      ),
      sample(2024),
      archive(2024, "The 2024 team finale focused on AI applications."),
      source(
        2022,
        "format",
        infy + "/careers/hackwithinfy/2022.html",
        "Individual online test then finale. India eligibility included graduating classes of 2023, 2024 and 2025.",
      ),
      archive(
        2021,
        "One online qualifier then a finale for the 2022 graduating cohort. In 2020 there were two qualifiers.",
      ),
      archive(
        2020,
        "Two individual online rounds preceded a virtual finale for the class of 2021.",
      ),
      archive(
        2019,
        "Two timed individual online challenges then a team finale for 2020 graduates.",
      ),
      archive(
        2018,
        "Two online rounds led to a team finale for selected 2019 graduates.",
      ),
    ],
    exercises: [
      {
        title: "Qualifier · Coding walkthrough",
        prompt:
          "Each bus can take two people up to a combined weight of 90. How few buses suffice for [40, 50, 60, 30, 80]? Give an algorithm.",
        checks: [
          "Sort the weights",
          "Explain why the heaviest may travel alone",
          "Justify the minimum and complexity",
        ],
        solution:
          "Sort to [30,40,50,60,80]. Seat the heaviest with the lightest if possible. Otherwise no partner fits. Replacing a heavier partner with the lightest leaves at least as much room in the other pair. Use [80], [60,30], [50,40]. Three meets the lower bound for five people. Sorting costs O(n log n), the scan O(n).",
      },
      {
        title: "Finale · Team design",
        prompt:
          "Your team has one afternoon to demonstrate a food donation board. Two drivers might claim the same box. How would you divide work and test your demo?",
        checks: [
          "Prioritise one end-to-end journey",
          "Prevent conflicting claims",
          "Demonstrate the losing request",
        ],
        solution:
          "Agree on one claim API. One person builds the list, another writes a conditional update for unclaimed boxes, a third tests simultaneous requests. Show one confirmation and one refresh message.",
      },
    ],
  },
  {
    id: "amazon",
    name: "Amazon SDE",
    category: "Large tech",
    region: "Multiple regions",
    role: "Software development engineer",
    cohort:
      "General interview guidance · No specific recruitment year or graduation batch. Confirm scope with the recruiter.",
    brief:
      "Amazon describes an online coding assessment and preparation for technical and behavioural interviews. Interview topics depend on the role.",
    gap: "The drill covers algorithm and OS fundamentals. It omits live coding and a full system design interview.",
    rounds: ["developer", "sequences", "events"],
    sources: [
      source(
        null,
        "guide",
        "https://www.amazon.jobs/content/en-gb/how-we-hire/interview-prep/software-development-topics",
        "SDE assessment, technical topics and interview preparation resources.",
      ),
      source(
        null,
        "sample",
        "https://www.amazon.jobs/content/en-gb/how-we-hire/interview-prep/software-development-topics",
        "The coding test section links to a sample challenge. Its year is unspecified.",
      ),
    ],
    exercises: [
      {
        title: "Technical · Search a log",
        prompt:
          "Sorted event times are [1, 3, 3, 5, 9]. Count events in [3, 9) without scanning every match. Explain how duplicate timestamps behave.",
        checks: [
          "Find two lower bounds",
          "Explain both endpoints",
          "State cost for repeated queries",
        ],
        solution:
          "Find the first time ≥ 3 at index 1 and the first ≥ 9 at index 4. Subtract to get 3. Duplicate 3s count and 9 is excluded. Two binary searches cost O(log n) per query.",
      },
      {
        title: "Behavioural · A difficult decision",
        prompt:
          "Describe a time you challenged a teammate’s proposed shortcut. How did you decide whether to ship?",
        checks: [
          "State the real constraint and your responsibility",
          "Describe evidence and your own action",
          "Explain the outcome and one lesson",
        ],
        solution:
          "Use a real example, including a class project. Identify the risk, explain how you tested it, give the decision and name one thing you would change. Leave unknown outcomes explicit.",
      },
    ],
  },
  {
    id: "posthog",
    name: "PostHog Engineering",
    category: "Startup",
    region: "Role dependent",
    role: "Engineering SuperDay",
    cohort:
      "Invited candidates · Location and hiring year depend on the role. No fixed graduating cohort is stated.",
    brief:
      "The engineering handbook describes a project with a progress check-in. Some invitations include a separate paired debugging session.",
    gap: "Practise the reasoning behind a fix and a handover. A full workday project and live pairing are outside this drill.",
    rounds: ["debugging"],
    sources: [
      source(
        null,
        "guide",
        "https://posthog.com/handbook/people/hiring-process/engineering-superday",
        "SuperDay project, check-in and role-dependent debugging guidance.",
      ),
    ],
    exercises: [
      {
        title: "Pairing · Debug inflated counts",
        prompt:
          "A chart counts sign-ups after joining accounts to page views. An account with four views adds four sign-ups. Accounts with zero views disappear. What would you change?",
        checks: [
          "Build a two-account failing fixture",
          "Choose the right counting unit",
          "Keep accounts with zero views",
        ],
        solution:
          "Use one account with four views and one without. Expect two sign-ups. Count from accounts directly if possible. If views are needed, left join them and count distinct account IDs per sign-up date. Check that a fifth view leaves the count unchanged.",
      },
      {
        title: "Project · Explain a trade-off",
        prompt:
          "A teammate asks for live updates on a dashboard due today. How would you ship a useful first version and explain its limits?",
        checks: [
          "Ask about the acceptable delay",
          "Make freshness visible",
          "Test stale data and a failed refresh",
        ],
        solution:
          "Confirm the delay users can tolerate. Start with manual refresh if it meets that need. Show the last successful update and keep old data clearly labelled on failure. Propose polling only when the need and cost are clear.",
      },
    ],
  },
];

const owners: Record<Company, string[]> = {
  tcs: ["www.tcs.com"],
  ion: ["www.tcs.com", "www.tcsion.com"],
  infy: ["www.infosys.com"],
  amazon: ["www.amazon.jobs"],
  posthog: ["posthog.com"],
};
function required(ok: unknown): asserts ok {
  if (!ok) throw Error("Invalid company guide");
}
const filled = (value: unknown) =>
  typeof value === "string" && !!value.trim() && value.length <= 800;
export function validatePaths(list: Path[]) {
  const ids = new Set(),
    used = new Set();
  for (const p of list) {
    required(
      Object.hasOwn(owners, p.id) &&
        !ids.has(p.id) &&
        [p.name, p.region, p.category, p.role, p.cohort, p.brief, p.gap].every(
          filled,
        ),
    );
    ids.add(p.id);
    required(p.rounds.length && p.sources.length && p.exercises.length);
    for (const id of p.rounds) {
      required(isRecipe(id) && !used.has(id));
      used.add(id);
      const r = recipes[id];
      required(
        r.company === p.id &&
          r.minutes >= 1 &&
          r.minutes <= 180 &&
          Number.isInteger(r.minutes) &&
          r.topics.length <= 24 &&
          new Set(r.topics).size === r.topics.length &&
          r.topics.every((t) => Object.hasOwn(skills, t)),
      );
    }
    const links = new Set<string>();
    required(["guide", "format"].includes(p.sources[0].kind));
    for (const s of p.sources) {
      const key = [s.year, s.kind, s.url].join("|");
      required(
        !links.has(key) && (s.kind !== "paper" || filled(s.useEvidence)),
      );
      links.add(key);
      const url = new URL(s.url);
      required(
        url.protocol === "https:" &&
          owners[p.id].includes(url.hostname) &&
          !url.username &&
          !url.password &&
          !url.port &&
          !url.search &&
          !url.hash &&
          url.href === s.url,
      );
      required(
        typeof s.kind === "string" &&
          Object.hasOwn(evidenceLabels, s.kind) &&
          filled(s.note) &&
          /^\d{4}-\d{2}-\d{2}$/.test(s.checked) &&
          new Date(s.checked).toISOString().slice(0, 10) === s.checked,
      );
      required(
        s.year === null
          ? s.kind !== "paper"
          : Number.isInteger(s.year) &&
              s.year >= 2000 &&
              s.year <= Number(s.checked.slice(0, 4)) &&
              s.year <= edition,
      );
    }
    for (const e of p.exercises)
      required(
        e.checks.length >= 2 &&
          new Set(e.checks).size === e.checks.length &&
          [e.title, e.prompt, e.solution, ...e.checks].every(filled),
      );
  }
  required(used.size === Object.keys(recipes).length);
}
validatePaths(paths);
export const pageSize = 12;
export function pageRows(matches: Path[], page: number) {
  if (!Number.isSafeInteger(page) || page < 0) return [];
  return matches.slice(page * pageSize, (page + 1) * pageSize);
}
export const pathById = new Map(paths.map((p) => [p.id, p]));
const index = paths.map((p) => ({
  p,
  words: [
    p.name,
    p.role,
    p.category,
    p.region,
    p.brief,
    ...p.exercises.map((e) => e.title),
    ...p.rounds.flatMap((r) => recipes[r].topics.map((t) => skills[t].subject)),
  ]
    .join(" ")
    .toLowerCase(),
}));
export function searchPaths(query: string, category: string) {
  const parts = query.slice(0, 80).toLowerCase().trim().split(/\s+/);
  return index
    .filter(
      ({ p, words }) =>
        (!category || p.category === category) &&
        parts.every((s) => words.includes(s)),
    )
    .map(({ p }) => p);
}
export function timeline(path: Path, years: 5 | 10) {
  required(years === 5 || years === 10);
  return Array.from({ length: years }, (_, i) => {
    const year = edition - i,
      sources = path.sources.filter((s) => s.year === year);
    return { year, sources, hasPaper: sources.some((s) => s.kind === "paper") };
  });
}
