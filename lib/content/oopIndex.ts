// Released v1. Order, answer placement and digests are immutable across upgrades.
export const shards = {
  objects: {
    hash: "5dcf4abe34c6d2304b990495628d990d6354fe67875db134c794a3bcd0b915ff",
    concepts: [
      "class",
      "object",
      "method",
      "constructor",
      "destructor",
      "identity",
      "field",
    ],
    reviews: ["alias-r", "member-r", "allocation-r"],
  },
  boundary: {
    hash: "f831afa52a5b48ff12571520e4053bb3af128b6f9f6b8b415ee7076da5c39090",
    concepts: [
      "encapsulation",
      "access",
      "getter",
      "setter",
      "abstraction",
      "abstract",
      "interface",
    ],
    reviews: ["range-r", "hook-r", "share-r"],
  },
  hierarchy: {
    hash: "2088e49ec6e17f351ffbd3e27b0c8c9091c54be5f0d220110233bdfcadbcc6df",
    concepts: [
      "single",
      "chain",
      "siblings",
      "multiple",
      "diamond",
      "super",
      "this",
    ],
    reviews: ["path-r", "cast-r", "hidden-r"],
  },
  binding: {
    hash: "d3817b77725379904700e1657d624da849578686865c953f11b6f0ef9df0fcae",
    concepts: ["overload", "override", "runtime", "static", "final", "const"],
    reviews: ["null-r", "blend-r", "constant-r"],
  },
  relations: {
    hash: "3b333dac42c8c9bcb5c2dfcf9222ed0801485b388ee27316f86e006e66f128f0",
    concepts: [
      "association",
      "aggregation",
      "composition",
      "coupling",
      "cohesion",
    ],
    reviews: ["route-r", "bundle-r", "port-r"],
  },
  solid: {
    hash: "f2034c9bc034e14d0b665eb7b53602e684729722e5a5431424ecdc71c88ef769",
    concepts: ["srp", "ocp", "lsp", "isp", "dip"],
    reviews: ["speed-r", "format-r", "clock-r"],
  },
  patterns: {
    hash: "6c80f47d753873eca46638f15b12171ed1d72f67bec78c4da7f72d3b1a46269a",
    concepts: ["singleton", "factory", "observer"],
    reviews: ["scope-r", "make-r", "listen-r"],
  },
} as const;
export type OopSkill = keyof typeof shards;
export const oopSkills = Object.keys(shards) as OopSkill[];
export const positions = [
  "CACDACBADADBCBCAAADBCBBDCDBBCDABADDCDCAB",
  "BBBDCCDDDBDACAADCABCBCCBABCADACDAABBACDD",
  "CCBABCCABDADDADDBACDDBCCDBACCBDAABDBCABA",
  "ACCACDABABDDDDCBCADABABCBDBCCCBCBDBDDAAA",
];
export const transferPositions = "CABDCBDADBCAADBCDCBAD";
