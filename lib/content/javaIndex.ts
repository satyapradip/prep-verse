// Java 21, revision 1. Published order and keys are immutable.
export const javaShards = {
  jcore: {
    concepts: ["runtime", "types", "operators", "flow", "text", "builder"],
    reviews: ["shift-r", "token-r", "row-r"],
    hash: "eb28375540d9578f3d8cbd083f854c71c89734438e5d039cebaba32a7245224f",
  },
  jtypes: {
    concepts: [
      "instance",
      "contract",
      "abstract",
      "package",
      "wrapper",
      "boxing",
    ],
    reviews: ["bounds-r", "array-r", "inner-r"],
    hash: "5d67da47e476e76ee54984acace57532dc969b91f528765e59a9d0941f2ac98d",
  },
  failure: {
    concepts: ["checked", "unchecked", "cleanup", "raise", "domain"],
    reviews: ["union-r", "nested-r", "assert-r"],
    hash: "c8da157e0ec29c434980fd646606e21c734dc7ac00a2d5080c8a5a395c7f82e9",
  },
  containers: {
    concepts: [
      "arraylist",
      "linked",
      "sets",
      "hash",
      "tree",
      "concurrent",
      "queue",
      "ordering",
    ],
    reviews: ["slice-r", "copy-r", "variance-r"],
    hash: "fa4deb5c5efe49163e5e10f1d509cfa97aeff9b0645f9343c5119c151a253e34",
  },
  workers: {
    concepts: ["state", "task", "monitor", "volatile", "executor", "locks"],
    reviews: ["latch-r", "cancel-r", "barrier-r"],
    hash: "4d60b3151a81e516408a36263cce5c2a61f0e82d458e4fc1b24cbf1a6a5354fb",
  },
  pipeline: {
    concepts: ["lambda", "functional", "stream", "optional", "reference"],
    reviews: ["combine-r", "flatten-r", "mapper-r"],
    hash: "41ae54ef2b74aaf62b4a0063add61cef39f47b28099fe1bd1115945977a01894",
  },
  retention: {
    concepts: ["frames", "reachable", "collector", "leak"],
    reviews: ["depth-r", "weak-r", "pool-r"],
    hash: "1edd41b4117ef82b1b521fe475f5e7c60079dbfaefe9829e045f895a5c9e97c8",
  },
} as const;
export type JavaSkill = keyof typeof javaShards;
export const javaSkills = Object.keys(javaShards) as JavaSkill[];
export const javaPositions = [
  "BCDBBBCADBADBCCDCDCABDADAAADABBCBCACCADD",
  "DACCBDBBDCDCBDBADABDBAABCADCDAABCABCDCAC",
  "BACCBCADADDDBCACBDADCDCCACABDBBBCDABABDA",
  "CACCBDBBADADACAACDDBDDCCBCABBDADCABBBADC",
];
export const javaTransfers = "ACDBDCDCACBBDBDAAAACB";
