# Computer Networks · author and review ledger

31 December 2026 IST · [Evidence](PHASE-13.md) · [Student practice](http://127.0.0.1:4382/#networks) · [Notes](http://127.0.0.1:4382/#networks-notes)

**Contains answer spoilers.** The 40 concepts follow the supplied Computer Networks syllabus and [card order](../lib/content/books.ts). All 160 public items and 18 delayed checks are original teaching scenarios. They carry revision 1. Append `-b`, `-i`, `-a` or `-p` to the stem. Each cell gives the tested decision and displayed correct choice. Ten keys per letter per full form. The [index](../lib/content/netIndex.ts) fixes positions. [Answer tests](../tests/phase13.test.mts) independently identify each answer by value or distinguishing phrase. Open the six source files below for the two hints, worked answer and three specific distractor explanations per question.

## Coverage matrix

| # | Concept | ID stem | Beginner | Intermediate | Advanced | Pro |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | Topologies | `base.shape` | Compare failure domains · A | Count direct links · B | Trace a cable failure · B | Design for a failed relay · B |
| 2 | LAN, MAN and WAN | `base.scope` | Classify local scope · B | Identify metropolitan service · C | Separate ownership and scope · B | Locate a bottleneck · D |
| 3 | OSI model | `base.osi` | Locate forwarding · B | Locate data representation · A | Diagnose a layer boundary · D | Distinguish dialogue checkpoints · A |
| 4 | TCP/IP model | `base.suite` | Map a protocol · D | Translate layer models · C | Trace encapsulation order · C | Reason about layering · A |
| 5 | Physical layer | `base.wire` | Calculate serialisation · D | Calculate propagation · B | Combine store-and-forward delays · D | Compute a pipeline finish · D |
| 6 | Framing | `links.frame` | Find frame boundaries · A | Escape data bytes · D | Trace bit stuffing · D | Diagnose length corruption · C |
| 7 | CRC | `links.crc` | Interpret a checksum · B | Size a CRC field · A | Perform binary division · A | Bound burst detection · C |
| 8 | Hamming code | `links.hamming` | Identify parity positions · A | Locate a single error · C | Size redundancy · C | Interpret extended parity · B |
| 9 | Stop-and-wait | `links.stop` | Explain an idle sender · C | Compute busy fraction · D | Handle a lost ACK · C | Evaluate an early timer · D |
| 10 | Sliding window protocol | `links.window` | Explain pipelining · A | Count open slots · D | Compare retransmissions · D | Avoid sequence ambiguity · D |
| 11 | CSMA/CD and CSMA/CA | `links.access` | Classify media access · D | Explain full duplex · D | Reason about hidden stations · C | Bound collision timing · A |
| 12 | Switching | `links.switch` | Learn a switch entry · B | Flood within a VLAN · D | Update a moved address · D | Filter local traffic · C |
| 13 | ARP | `links.arp` | Resolve a local peer · A | Choose the next hop · B | Distinguish ARP delivery · A | Apply a subnet boundary · B |
| 14 | IPv4 and IPv6 | `routes.ip` | Compare address widths · D | Expand IPv6 shorthand · B | Select IPv6 neighbour discovery · B | Handle IPv6 path limits · B |
| 15 | Subnetting and CIDR | `routes.cidr` | Count subnet addresses · D | Align an IPv4 network · D | Apply longest prefix · B | Respect point-to-point exceptions · D |
| 16 | NAT | `routes.nat` | Explain translated identities · D | Reverse a port mapping · C | Resolve mapping collisions · A | Evaluate unsolicited delivery · A |
| 17 | Distance vector and RIP | `routes.rip` | Identify routing evidence · C | Compute a distance update · B | Apply RIP infinity · A | Trace poisoned reverse · A |
| 18 | Link state and OSPF | `routes.ospf` | Recognise a link-state database · C | Choose a weighted path · B | Recompute after failure · C | Identify equal-cost next hops · A |
| 19 | BGP | `routes.bgp` | Identify interdomain routing · B | Detect an AS loop · C | Apply routing policy · B | Separate selection from forwarding · B |
| 20 | ICMP | `routes.icmp` | Recognise ICMP · B | Interpret hop limits · D | Limit diagnostic inference · D | Apply IPv4 path feedback · A |
| 21 | TCP | `transport.sequence` | Trace ordered delivery · B | Advance an acknowledgement · A | Merge overlapping ranges · A | Wrap a TCP sequence · D |
| 22 | UDP | `transport.udp` | Select a timely transport · C | Read UDP length · B | Budget an unfragmented datagram · B | Design freshness filtering · D |
| 23 | Three-way handshake | `transport.handshake` | Order TCP setup · A | Acknowledge a SYN · A | Track both initial numbers · B | Diagnose a lost third segment · B |
| 24 | Flow control | `transport.receive` | Identify receiver protection · C | Calculate remaining credit · D | Reason about zero windows · C | Compute a moving right edge · B |
| 25 | Congestion control | `transport.congestion` | Distinguish congestion signals · B | Combine TCP windows · C | Estimate a window ceiling · D | Compute a threshold · D |
| 26 | Slow start and AIMD | `transport.growth` | Recognise growth phases · D | Trace slow start · C | Combine additive and multiplicative steps · D | Account for delayed ACKs · D |
| 27 | Ports and sockets | `transport.socket` | Demultiplex services · C | Distinguish TCP connections · C | Count distinct tuples · C | Separate protocol namespaces · C |
| 28 | HTTP and HTTPS | `services.http` | Separate HTTP from protection · A | Estimate a web fetch · C | Interpret cache validation · B | Distinguish protocol versions · C |
| 29 | DNS | `services.dns` | Choose a DNS type · B | Trace a cached TTL · B | Follow a referral · A | Budget serial lookups · C |
| 30 | DHCP | `services.dhcp` | Identify DHCP purpose · A | Order initial DHCP messages · A | Explain DHCP relaying · A | Calculate renewal time · A |
| 31 | FTP | `services.ftp` | Separate FTP channels · D | Trace passive mode · A | Diagnose split success · C | Read an extended passive reply · A |
| 32 | SMTP | `services.smtp` | Choose mail submission · B | Separate mail envelope and display · A | Classify temporary failure · C | Interpret acceptance scope · C |
| 33 | POP3 and IMAP | `services.mailbox` | Select mailbox sync · A | Avoid a POP myth · A | Reason about interrupted POP · A | Choose a stable mail reference · A |
| 34 | SSH | `services.ssh` | Identify remote session protection · C | Separate SSH identities · A | Interpret a changed key · B | Distinguish SSH multiplexing · B |
| 35 | Firewalls | `protection.filter` | Identify policy enforcement · C | Trace ordered rules · D | Apply connection tracking · D | Evaluate policy scope · C |
| 36 | SSL and TLS | `protection.tls` | Select a supported protocol · A | Validate server identity · B | Define a TLS boundary · C | Distinguish client authentication · B |
| 37 | Symmetric encryption | `protection.symmetric` | Identify shared secrets · D | Count shared keys · A | Distinguish group membership · A | Separate confidentiality from origin · B |
| 38 | Asymmetric encryption | `protection.public` | Choose an encryption key · C | Verify a signature · C | Explain hybrid protection · D | Establish trust before use · C |
| 39 | VPN | `protection.tunnel` | Define tunnel reach · D | Trace split tunnelling · B | Budget tunnel overhead · A | Evaluate application privacy · C |
| 40 | Encapsulation | `protection.wrap` | Describe encapsulation · C | Account for wire fields · D | Locate decapsulation · B | Compare nested addressing · D |

## Reserved transfer ledger

Combine the skill prefix, a dot and the listed suffix. Each skill has three independent checks. Opening consumes the check, including when abandoned. Require a fresh, timely, unassisted success after at least 24 hours for recovery. Exhaustion leaves the skill pending. Keep the earlier TCP byte streams questions and their review pool separate.

| Skill and source | Public | Transfer 1 | Transfer 2 | Transfer 3 |
| --- | ---: | --- | --- | --- |
| [base](../public/networks/base-v1.txt) | 20 | `payload-r` Distinguish throughput units · C | `wait-r` Identify queuing delay · A | `allocation-r` Compare circuit and packet sharing · B |
| [links](../public/networks/links-v1.txt) | 32 | `next-r` Trace an ACK number · B | `relay-r` Distinguish link identifiers · C | `budget-r` Budget a link window · B |
| [routes](../public/networks/routes-v1.txt) | 28 | `aggregate-r` Aggregate aligned ranges · B | `default-r` Use a fallback route · A | `hosts-r` Calculate an address budget · B |
| [transport](../public/networks/transport-v1.txt) | 28 | `close-r` Trace a half-close · B | `records-r` Count application records · D | `flight-r` Measure in-flight data · D |
| [services](../public/networks/services-v1.txt) | 28 | `created-r` Interpret HTTP status · A | `mail-r` Recognise mail routing · D | `serial-r` Compute sequential request cost · A |
| [protection](../public/networks/protection-v1.txt) | 24 | `permission-r` Distinguish approval from identity · C | `resting-r` Evaluate endpoint storage · D | `fallback-r` Interpret default denial · D |

## Reference and reasoning log

The sources below establish protocol semantics and textbook models. Numerical inputs and examples are invented. The [fixture suite](../tests/networks.test.mts) uses local arithmetic, short strings, graph enumeration and synthetic timelines. No sockets, live probes, network capture or student programs are involved in the fixtures.

- **Foundations, 1–5 and base transfers.** Count an undirected pair once. Distinguish administrative ownership from geographic scope. Map roles using the seven-layer reference model and four-layer Internet convention. Separate time to put bits on the link from time to propagate. For a pipeline, each stage starts after both data and transmitter become available. See [network infrastructure](https://iopn.library.illinois.edu/pressbooks/demystifyingtechnology2/chapter/mthe-infrastructure-of-the-internet/), [layering](https://cs.brown.edu/courses/cs168/f18/lectures/02-layers.pdf), [performance](https://book.systemsapproach.org/foundation/performance.html) and [RFC 1122](https://www.rfc-editor.org/rfc/rfc1122.html).
- **Link layer, 6–13 and links transfers.** The examples specify stuffing and CRC conventions. Enumerate shifted short bursts, check a generator multiple and distinguish a single syndrome from a double flip with extended parity. Equal Selective Repeat windows share a finite sequence space. Ethernet collision timing assumes a historical shared medium. Learn the source on ingress and resolve an on-link next hop. See [framing](https://book.systemsapproach.org/direct/framing.html), [error detection](https://book.systemsapproach.org/direct/error.html), [extended Hamming](https://www.eecs.umich.edu/courses/eecs373.w05/lecture/hamming.html), [window protocols](https://courses.cs.washington.edu/courses/cse461/22sp/slides/3-transport-part2.pdf), [Ethernet](https://book.systemsapproach.org/direct/ethernet.html), [wireless](https://book.systemsapproach.org/direct/wireless.html), [switching](https://www.cs.utexas.edu/~venkatar/networks_notes/04-switching-and-forwarding.html) and [RFC 826](https://www.rfc-editor.org/rfc/rfc826.html).
- **Internet layer, 14–20 and routes transfers.** Match prefixes before comparing lengths. Use /31 only for the stated point-to-point case. Translate the reverse tuple. Check route sums against all simple paths on the given graph, cap RIP metrics at infinity and separate BGP policy from packet lookup. Distinguish IPv4 DF feedback from IPv6 Packet Too Big. Addressing and translation follow [RFC 8200](https://www.rfc-editor.org/rfc/rfc8200.html), [RFC 4861](https://www.rfc-editor.org/rfc/rfc4861.html), [RFC 4632](https://www.rfc-editor.org/rfc/rfc4632.txt), [RFC 3021](https://www.rfc-editor.org/rfc/rfc3021.html), [RFC 3022](https://www.rfc-editor.org/rfc/rfc3022.html). Routing and control follow [RFC 2453](https://www.rfc-editor.org/rfc/rfc2453.html), [RFC 2328](https://www.rfc-editor.org/rfc/rfc2328.html), [RFC 4271](https://www.rfc-editor.org/rfc/rfc4271.html), [RFC 792](https://www.rfc-editor.org/rfc/rfc792.html), [RFC 1812](https://www.rfc-editor.org/rfc/rfc1812.html), [RFC 4443](https://www.rfc-editor.org/rfc/rfc4443.html).
- **Transport, 21–27 and transport transfers.** Acknowledge contiguous positions modulo the sequence space. Count SYN and FIN separately from data. Bound new data by both windows less flight size. Distinguish stated toy growth rules from real congestion control. UDP length includes its header. See [RFC 9293](https://www.rfc-editor.org/rfc/rfc9293.html), [RFC 768](https://www.rfc-editor.org/rfc/rfc768.html), [RFC 5681](https://www.rfc-editor.org/rfc/rfc5681.html).
- **Applications, 28–34 and services transfers.** Count only the stated serial exchanges. Check HTTP response semantics, cache reuse and QUIC in [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html), [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html), [RFC 9114](https://www.rfc-editor.org/rfc/rfc9114.html), [RFC 9000](https://www.rfc-editor.org/rfc/rfc9000.html). Resolve naming, configuration and FTP behaviour with [RFC 1034](https://www.rfc-editor.org/rfc/rfc1034.html), [RFC 1035](https://www.rfc-editor.org/rfc/rfc1035.html), [RFC 3596](https://www.rfc-editor.org/rfc/rfc3596.html), [RFC 2131](https://www.rfc-editor.org/rfc/rfc2131.html), [RFC 959](https://www.rfc-editor.org/rfc/rfc959.html), [RFC 2428](https://www.rfc-editor.org/rfc/rfc2428.html). Distinguish SMTP acceptance, POP update state, IMAP identity and SSH multiplexing with [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html), [RFC 6409](https://www.rfc-editor.org/rfc/rfc6409.html), [RFC 1939](https://www.rfc-editor.org/rfc/rfc1939.html), [RFC 9051](https://www.rfc-editor.org/rfc/rfc9051.html), [RFC 4251](https://www.rfc-editor.org/rfc/rfc4251.html), [RFC 4254](https://www.rfc-editor.org/rfc/rfc4254.html).
- **Security concepts, 35–40 and protection transfers.** Separate authentication, authorisation and traffic policy. Identify which endpoint terminates protection, which principal owns a key and which wrappers consume MTU. See [NIST firewall policy](https://www.nist.gov/publications/guidelines-firewalls-and-firewall-policy), [NIST key management](https://www.nist.gov/publications/recommendation-key-management-part-1-general-0) and [RFC 7568](https://www.rfc-editor.org/rfc/rfc7568.html), [RFC 8446](https://www.rfc-editor.org/rfc/rfc8446.html), [RFC 9525](https://www.rfc-editor.org/rfc/rfc9525.html), [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html), [RFC 4301](https://www.rfc-editor.org/rfc/rfc4301.html).

## Corrections

Run `node --import ./scripts/validate.mjs --test tests/networks.test.mts tests/phase13.test.mts` then `npm.cmd run check`. For a challenge to an item, retain the ID, revision, assumptions and a minimal counterexample. Freeze issued option order. Add a tested revision with historical support before changing a key. Difficulty is editorial. Independent educator sign-off, learner calibration and pilot permission remain open.
