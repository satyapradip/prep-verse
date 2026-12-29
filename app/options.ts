export const options = [
  {
    id: "orbit",
    name: "Orbit",
    lead: "Plan the next 15 minutes",
    detail:
      "A dashboard with a daily set, weekly activity and a short list of weak topics.",
  },
  {
    id: "console",
    name: "Console",
    lead: "Read code and test an answer",
    detail:
      "A dark split workspace for tracing code, comparing output and checking hints.",
  },
  {
    id: "grove",
    name: "Grove",
    lead: "Recall one idea at a time",
    detail:
      "A quiet, illustrated study deck with spoken prompts and a reveal button.",
  },
  {
    id: "sprint",
    name: "Sprint Club",
    lead: "Turn a break into a quick win",
    detail:
      "A bright challenge board with short rounds, chunky controls and XP rewards.",
  },
  {
    id: "agenda",
    name: "Agenda",
    lead: "Prepare for a company round",
    detail:
      "A weekly planner with an editable target, revision blocks and a practice queue.",
  },
] as const;
export type Design = (typeof options)[number]["id"];
