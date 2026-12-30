export const netNotes = [
  [
    "Draw one dot per site. Four fully meshed sites need six cables.",
    "A star loses one spoke with a cable cut but many paths with a centre failure.",
  ],
  [
    "Office → city backbone → intercontinental circuit.",
    "Private ownership and speed do not tell you the geographic scope.",
  ],
  [
    "Bits, frames, packets, transport, dialogue, representation, application.",
    "OSI describes responsibilities. Real software can combine layers.",
  ],
  [
    "Ethernet → IP → TCP → HTTP/1.1 in a common web stack.",
    "TCP/IP groups physical and local delivery under link.",
  ],
  [
    "Send 800 bits at 8 Mbit/s in 100 microseconds.",
    "Sending takes bits ÷ rate. Propagation takes distance ÷ signal speed.",
  ],
  [
    "Escape a flag inside data so the receiver keeps reading.",
    "An escape symbol may itself need escaping. Count inserted bytes separately.",
  ],
  [
    "Generator 101 has degree two. Reserve two remainder bits.",
    "CRC uses XOR division. A zero remainder cannot prove authenticity.",
  ],
  [
    "Positions 1, 2, 4, 8 hold parity. Failed checks 2 and 4 point to 6 for one flip.",
    "A plain single-error decoder can misinterpret two errors.",
  ],
  [
    "Send 1 ms, wait 4 ms → link busy one fifth of the cycle.",
    "A lost ACK can cause a duplicate even on a clean forward path.",
  ],
  [
    "Window 5, outstanding 2 → three free slots.",
    "Selective Repeat can keep later frames. Go-Back-N typically discards out-of-order arrivals.",
  ],
  [
    "Shared Ethernet listens for collisions. Wi-Fi waits and backs off.",
    "Hidden stations can both hear the access point without hearing each other.",
  ],
  [
    "Learn source on entry. Look up destination for forwarding.",
    "Unknown unicast floods eligible ports in the VLAN, excluding ingress.",
  ],
  [
    "Remote IP destination → local gateway MAC on the first link.",
    "Use the route first. ARP resolves a local IPv4 next hop.",
  ],
  [
    "2001:db8::1 expands to eight groups. IPv6 has 128 address bits.",
    "IPv6 uses Neighbor Discovery. Only the source can fragment an IPv6 packet.",
  ],
  [
    "A /28 contains 16 addresses. The block starting at .32 ends at .47.",
    "Count total and usable separately. Point-to-point /31 is a special case.",
  ],
  [
    "Two clients can share a public IP by using different external ports.",
    "Keep the reverse mapping. Translation alone is no access policy.",
  ],
  [
    "A neighbour advertises 4 hops. Add one for a total of 5 in a unit-cost model.",
    "RIP uses 16 as infinity. Poisoned reverse discourages two-router loops.",
  ],
  [
    "Draw the area graph. Compare a direct cost of 8 with 3 + 2 via another router.",
    "Fewest links need not mean lowest OSPF cost.",
  ],
  [
    "Prefer a policy-approved route within a prefix. Then forward by longest matching prefix.",
    "A shorter AS path need not win. AS hops differ from router hops.",
  ],
  [
    "TTL reaches zero in transit → possible Time Exceeded message.",
    "Missing echo replies can reflect policy. They do not establish service failure.",
  ],
  [
    "Start at byte 30, receive 8 bytes → ACK 38.",
    "Count contiguous bytes. A gap can hold the ACK back even when later bytes arrive.",
  ],
  [
    "UDP length 48 → 40 data bytes after the eight-byte header.",
    "Boundaries survive delivery. Reliability and order require extra logic.",
  ],
  [
    "SYN 17 → peer ACK 18. Count the other direction separately.",
    "SYN and FIN occupy sequence space. A pure ACK does not.",
  ],
  [
    "ACK 100 with window 30 permits bytes up to 129 inclusive.",
    "An advancing ACK and shrinking window can still move the right edge forward.",
  ],
  [
    "Room for new bytes ≈ min(cwnd, rwnd) minus outstanding data, floored at zero.",
    "A fast reader cannot eliminate path congestion.",
  ],
  [
    "Toy slow start 2 → 4 → 8. Additive growth 8 → 9 → 10.",
    "State ACK frequency and congestion algorithm before predicting growth.",
  ],
  [
    "Client endpoint + server endpoint distinguish TCP flows.",
    "Port numbers belong to transport namespaces. UDP and TCP can use the same number.",
  ],
  [
    "304 reuses a validated cached representation. 201 reports creation.",
    "HTTPS protects the channel. HTTP/3 uses QUIC instead of TCP.",
  ],
  [
    "A returns IPv4, AAAA IPv6, MX mail exchanges.",
    "An NS referral points to a server. Its address need not be the final answer.",
  ],
  [
    "Discover → Offer → Request → ACK for a typical first IPv4 lease.",
    "Renewal starts before lease expiry. A relay can cross a subnet boundary.",
  ],
  [
    "Login travels on control. File bytes and listings use data connections.",
    "Passive means the server listens for data. A successful login tests only control.",
  ],
  [
    "MAIL FROM identifies the envelope sender. RCPT TO selects recipients.",
    "A relay accepting mail does not prove the recipient read it.",
  ],
  [
    "IMAP shares folders and flags. POP3 RETR downloads a message.",
    "POP3 deletion marks need a normal update. Retrieval alone need not delete.",
  ],
  [
    "Check the host identity before supplying login credentials.",
    "A changed host key needs independent confirmation. It is separate from a user password.",
  ],
  [
    "A stateful rule can allow replies without admitting new inbound flows.",
    "Rule order depends on policy. Specify first match or another rule before tracing.",
  ],
  [
    "A certificate for a different hostname fails service identity checks.",
    "TLS ends at its peer. Check backend hops and stored data separately.",
  ],
  [
    "A shared secret protects bulk data between authorised holders.",
    "A group authenticator alone cannot distinguish individual key holders.",
  ],
  [
    "Encrypt for the recipient with their authenticated public encryption key.",
    "For signatures, verify with the signer’s trusted public verification key.",
  ],
  [
    "Only traffic routed through a split tunnel receives that tunnel’s protection.",
    "A VPN ending at a gateway does not replace end-to-end HTTPS.",
  ],
  [
    "Message → segment → packet → frame. Unwrap in reverse order.",
    "Account for headers and trailers once. Tunnels add another wrapper.",
  ],
] as const;
