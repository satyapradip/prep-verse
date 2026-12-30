// Networks revision 1. Preserve concept, transfer and displayed option order.
export const netShards = {
  base: {
    concepts: ["shape", "scope", "osi", "suite", "wire"],
    reviews: ["payload-r", "wait-r", "allocation-r"],
    hash: "81182c58fa7324732e6c6b69f92c3fc207e52b150ea42fa73e279571a16ab4b5",
  },
  links: {
    concepts: [
      "frame",
      "crc",
      "hamming",
      "stop",
      "window",
      "access",
      "switch",
      "arp",
    ],
    reviews: ["next-r", "relay-r", "budget-r"],
    hash: "b5caa433d5ed7a9fbe924ee64e2f8477b91936490c53629618fae6335718254a",
  },
  routes: {
    concepts: ["ip", "cidr", "nat", "rip", "ospf", "bgp", "icmp"],
    reviews: ["aggregate-r", "default-r", "hosts-r"],
    hash: "c2aa38b7db2a53918945a80da00e0ee523266f9612528c112070b122cfd242ee",
  },
  transport: {
    concepts: [
      "sequence",
      "udp",
      "handshake",
      "receive",
      "congestion",
      "growth",
      "socket",
    ],
    reviews: ["close-r", "records-r", "flight-r"],
    hash: "f0797f8d7830d9f6cce8b767188c90319f0a4aacda6a735b932e61a4edb55a4c",
  },
  services: {
    concepts: ["http", "dns", "dhcp", "ftp", "smtp", "mailbox", "ssh"],
    reviews: ["created-r", "mail-r", "serial-r"],
    hash: "56d74b6e258b50c49324cf6737154e684bd4fb17cca9ecbdd32ce98117bbbdd4",
  },
  protection: {
    concepts: ["filter", "tls", "symmetric", "public", "tunnel", "wrap"],
    reviews: ["permission-r", "resting-r", "fallback-r"],
    hash: "f039e7168d770496357f67b502d0dcd8a7f1e175e7f80829a80e2e7b391e6a37",
  },
} as const;
export type NetSkill = keyof typeof netShards;
export const netSkills = Object.keys(netShards) as NetSkill[];
export const netPositions = [
  "ABBDDABACADBADDDCCBBBCACBDCABADBACCADCDC",
  "BCACBDACDDDDBBDCBBCDABADCCCCBAAAAADBACBD",
  "BBDCDDACCDCDABBAACBDABBCDDCBAACCABDCADAB",
  "BDAADCCBDDACBBDAAABADDBBDDCCCAACABCBBCCD",
];
export const netTransfers = "CABBCBBABBDDADACDD";
