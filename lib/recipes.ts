import { skills, type Topic } from "./content/skills.ts";

// Keep issued IDs and topic order immutable for saved mocks. Add a new ID for a revised mix.
export const recipes = {
  foundation: {
    company: "tcs",
    name: "TCS · Foundation skills",
    minutes: 5,
    topics: ["aptitude", "reading", "logic"],
  },
  advanced: {
    company: "tcs",
    name: "TCS · Advanced warm-up",
    minutes: 7,
    topics: ["ratios", "logic", "dsa"],
  },
  cognitive: {
    company: "ion",
    name: "iON · Cognitive skills",
    minutes: 5,
    topics: ["ratios", "reading", "logic"],
  },
  applied: {
    company: "tcs",
    name: "TCS · Applied practice",
    minutes: 6,
    topics: ["mean", "structure", "ordering"],
  },
  reasoningMix: {
    company: "ion",
    name: "iON · Skills mix",
    minutes: 6,
    topics: ["work", "clarity", "sufficiency"],
  },
  qualifier: {
    company: "infy",
    name: "HackWithInfy · Algorithm trace",
    minutes: 6,
    topics: ["dsa", "pointers"],
  },
  developer: {
    company: "amazon",
    name: "Amazon · Coding foundations",
    minutes: 8,
    topics: ["pointers", "dsa", "os"],
  },
  debugging: {
    company: "posthog",
    name: "PostHog · Debugging basics",
    minutes: 6,
    topics: ["js", "sql", "atomicity"],
  },
  ranges: {
    company: "infy",
    name: "HackWithInfy · Array patterns",
    minutes: 8,
    topics: ["frequency", "window", "prefix"],
  },
  sequences: {
    company: "amazon",
    name: "Amazon · Sequence practice",
    minutes: 9,
    topics: ["pointers", "frequency", "window", "prefix"],
  },
  structures: {
    company: "infy",
    name: "HackWithInfy · Data structures",
    minutes: 8,
    topics: ["queue", "stack", "mono"],
  },
  events: {
    company: "amazon",
    name: "Amazon · Event streams",
    minutes: 9,
    topics: ["frequency", "queue", "mono", "stack"],
  },
} as const satisfies Record<
  string,
  { company: string; name: string; minutes: number; topics: readonly Topic[] }
>;
export type Recipe = keyof typeof recipes;
export type Company = (typeof recipes)[Recipe]["company"];
export const isRecipe = (id: unknown): id is Recipe =>
  typeof id === "string" && Object.hasOwn(recipes, id);
export function companySetup(recipe: Recipe, timed: boolean) {
  const r = recipes[recipe];
  return {
    preset: "custom" as const,
    recipe,
    subjects: [...new Set(r.topics.map((t) => skills[t].subject))],
    count: r.topics.length,
    minutes: timed ? r.minutes : 0,
  };
}
