// Python 3.14, revision 1. Keep published order and scoring positions stable.
export const pyShards = {
  syntax: {
    concepts: ["indent", "names", "ops", "flow", "functions", "args"],
    reviews: ["scope-r", "loop-r", "assign-r"],
    hash: "4ee537f2402ab662e03919bb1c9d4744f40c08916bb5a1f4eada754218d7dee0",
  },
  sequences: {
    concepts: ["list", "tuple", "set", "dict", "comp"],
    reviews: ["keys-r", "frozen-r", "unpack-r"],
    hash: "417281a3d7c772c0b51f019b9e0ba97c44edb8ed71489aafdc3a8303c51020e8",
  },
  pyobjects: {
    concepts: ["init", "self", "dunder", "mro", "factory", "static", "managed"],
    reviews: ["slot-r", "lookup-r", "hash-r"],
    hash: "954a8ed9dabba4070e11a46338a23d7b1af268e5f2a3e314a7c3cbe980f6aa64",
  },
  iterables: {
    concepts: ["iter", "yield", "decorate", "context", "lambda", "transform"],
    reviews: ["exhaust-r", "final-r", "capture-r"],
    hash: "605bed41b30646873ddee9bf7207b34726c97ad80c03c01608aacad1c8b5e958",
  },
  pyfiles: {
    concepts: ["handle", "custom", "files", "formats"],
    reviews: ["decode-r", "clean-r", "records-r"],
    hash: "27cb254fc68920e5d9c19d0b6ee04082d934ecaeea66201cdb20cfe595f4d83b",
  },
  modules: {
    concepts: ["import", "env", "platform", "containers", "combine", "time"],
    reviews: ["local-r", "chain-r", "zone-r"],
    hash: "d0aa31734b0a09e7ea70bf464b9e08c8e9edbdd25d4f1a4a1ac2b9d5521d4b1f",
  },
  pyruntime: {
    concepts: ["gil", "threads", "processes", "async", "count", "cycles"],
    reviews: ["signal-r", "tasks-r", "retain-r"],
    hash: "272e9d0c2e294d049bc7ce258f9ba5456372b4492c50d2f890cc19b18ab8ebc6",
  },
} as const;
export type PySkill = keyof typeof pyShards;
export const pySkills = Object.keys(pyShards) as PySkill[];
export const pyPositions = [
  "ACDBCACBBBDDDACCADDCABBBCADACDBCADBBCDAA",
  "CCDACDCBDACDCBCCCAABABABCDBABBBDADDDAADB",
  "ACCCDDADDBCADBAACDABDCDBACBABABADBDCBBCC",
  "CCDCACCADBDDADCCBAADAACACBAABDBBDBBBDCBD",
];
export const pyTransfers = "DABDBABCACCDACBABDCDA";
