// Published DBMS revision 1. Preserve these mappings across upgrades.
export const dbShards = {
  models: {
    hash: "9b39181aa768ad99b499c141589da2f5141fe710b6c0f925cd1e072e0a1e66de",
    concepts: ["files", "schemas", "independence", "er"],
    reviews: ["merge-r", "mapping-r", "subtype-r"],
  },
  relational: {
    hash: "21454da9d953817b7ce8a61e367503722a49fce1fd9644d9abab1cb454454902",
    concepts: [
      "super",
      "candidate",
      "primary",
      "foreign",
      "algebra",
      "calculus",
    ],
    reviews: ["closure-r", "roster-r", "union-r"],
  },
  queries: {
    hash: "a109e1115ad5958971717c26f2ffc14eadff488980fcca00cb887bab0946309d",
    concepts: [
      "ddl",
      "dcl",
      "inner",
      "outer",
      "self",
      "sub",
      "view",
      "procedure",
      "trigger",
    ],
    reviews: ["empty-r", "ties-r", "distinct-r"],
  },
  normal: {
    hash: "0ad1388ac4263b164fb98c63cc9d07ad37581daea38b31d5daedc8b93c6adb8e",
    concepts: [
      "dependency",
      "first",
      "second",
      "third",
      "bcnf",
      "fourth",
      "denorm",
    ],
    reviews: ["augment-r", "insert-r", "keyless-r"],
  },
  transactions: {
    hash: "5820a0d0a45e91b0ea1bb7043f42a8bd28da568edb2d9a40586ae8916307759c",
    concepts: ["acid", "states", "serial", "locks", "stamp", "dead"],
    reviews: ["recover-r", "wal-r", "upgrade-r"],
  },
  storage: {
    hash: "ba6542efbc0c3d4ee9e73927f9484788580d7f4860e8b7366f2161774bbac1dc",
    concepts: [
      "btree",
      "plus",
      "hash",
      "file",
      "document",
      "kv",
      "column",
      "graph",
    ],
    reviews: ["sparse-r", "cache-r", "prefix-r"],
  },
} as const;
export type DbSkill = keyof typeof dbShards;
export const dbSkills = Object.keys(dbShards) as DbSkill[];
export const dbPositions = [
  "BABBDADBAACADCABABDDDDDCCABACBDDCBABCCCC",
  "BCDBDCBCBDDACBBBBACBAACDAAADDDBCDAACCCDA",
  "CACAABDBDBAADCDACDDDCBCADDCBBDACBCBACBAB",
  "DADDCADDACBCDCBDBABBBACDDACBCBAAAABDCCBC",
];
export const dbTransfers = "AAADBDDDBCACCBDBBD";
