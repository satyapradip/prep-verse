// Published OS revision 1. Preserve the concept, transfer and option order.
export const osShards = {
  execution: {
    hash: "9a7616a90e07283af57fb2ae097476e1dfbe0d1757415fdc78073f7bf21a00ba",
    concepts: [
      "call",
      "kernel",
      "boot",
      "state",
      "pcb",
      "switch",
      "sharing",
      "runtime",
      "mapping",
    ],
    reviews: ["return-r", "event-r", "inherit-r"],
  },
  scheduling: {
    hash: "06bdb72380099a27ff046690ce2238926c4813906661e6370561f54baa3b220a",
    concepts: ["metrics", "fcfs", "sjf", "srtf", "rr", "priority", "queues"],
    reviews: ["throughput-r", "dispatch-r", "deadline-r"],
  },
  sync: {
    hash: "becb37899ebcad3e848af8340ca5ce44fdf4067ba2434c44517c5182f9f416e7",
    concepts: ["race", "critical", "mutex", "permit", "buffer", "dining"],
    reviews: ["barrier-r", "condition-r", "readers-r"],
  },
  deadlocks: {
    hash: "a33195710c9f547491c786ad8d99fad7f1598321a94ec5c4d991abb573e9a09b",
    concepts: ["conditions", "graph", "prevent", "bank", "detect"],
    reviews: ["claim-r", "victims-r", "budget-r"],
  },
  memory: {
    hash: "fd35d64facd0d57191a42fcada24711fb88b926867e2e28712bc2c975255b5ea",
    concepts: [
      "paging",
      "segments",
      "virtual",
      "demand",
      "fifo",
      "lru",
      "optimal",
      "pressure",
    ],
    reviews: ["boundary-r", "copy-r", "local-r"],
  },
  files: {
    hash: "4069ccbf5a9c1d869842ed20980191e523a9ca2ccab31581ba3a0b76f07215e3",
    concepts: ["seek", "scan", "contiguous", "indexed", "directory"],
    reviews: ["batch-r", "payload-r", "symbolic-r"],
  },
} as const;
export type OsSkill = keyof typeof osShards;
export const osSkills = Object.keys(osShards) as OsSkill[];
export const osPositions = [
  "BABADCDCDDBDCDADBDDCBCCAACBAAABACBABDBCC",
  "BDCDBAAADADCDCDABDDDAACBBCCCCBBCBBACBADA",
  "CBABACCBCBABADBDDADCADACDCCADBDACDABBDCB",
  "BCCBBBCCDCBDDDAACCABCDABADABACDADAABBDCD",
];
export const osTransfers = "BCCDDACDAADABBABCC";
