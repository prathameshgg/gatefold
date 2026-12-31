import data from "./cn.json";
import type { Question } from "../model";

export const cn = {
  id: "cn",
  name: "CN",
  full: "Computer Networks",
  bank: data as Question[],
  syllabus:
    "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf",
  chapters: [
    {
      name: "Layering & Switching",
      desc: "Layers, switch types, delay & utilization",
      rule: "Draw the first packet’s journey. Then add one bottleneck transmission time per remaining packet in a filled pipeline.",
      formula:
        "N equal packets, h equal links → (N + h − 1)L/R + h × propagation",
      rows: [
        [
          "Encapsulation",
          "Application message → transport segment → IP datagram → link frame → bits. Router processing removes the incoming frame and builds a new one. Each routed hop adds two link-layer visits.",
        ],
        [
          "Circuit switching",
          "Reserve capacity along a path during setup. For a stream of B bits include setup, B/R at the reserved rate and total propagation. Idle reserved capacity cannot serve other circuits.",
        ],
        [
          "Packet switching",
          "Datagrams carry destination addresses and can take different routes. Store-and-forward requires receipt of the whole packet before transmission on the next link. Buffer contention adds queueing delay.",
        ],
        [
          "Virtual circuits",
          "Setup installs per-connection forwarding state. Packets follow that path using short identifiers that may change per hop. A virtual circuit can still share bandwidth with other flows.",
        ],
        [
          "Time and rate",
          "Serialization is packet length L in bits divided by rate R in bits/s. Propagation is distance divided by signal speed. Throughput is limited by the slowest hop. Goodput counts only delivered application data.",
        ],
        [
          "Windows",
          "One cycle C includes data serialization T, both propagation delays, ACK serialization and processing. With W outstanding frames, utilization is min(1, WT/C) on a lossless full-duplex path. Stop-and-wait sets W to one.",
        ],
        [
          "Sequence space",
          "For full use take W = ceil(C/T). An m-bit counter supports W ≤ 2ᵐ−1 in Go-Back-N and W ≤ 2ᵐ⁻¹ in equal-window selective repeat. Check whether the counter numbers frames or bytes.",
        ],
      ],
      example:
        "Three links each need 4 ms to serialize and 1 ms to propagate. Packet one arrives after 15 ms. Packet ten arrives after 15 + 9 × 4 = 51 ms.",
    },
    {
      name: "Error Detection",
      desc: "Parity, checksums & CRC division",
      rule: "A generator of degree r uses r+1 divisor bits and exactly r check bits. Preserve leading zeros in the remainder.",
      formula: "Transmit M × xʳ XOR remainder(M × xʳ divided by G)",
      rows: [
        [
          "Parity",
          "Even parity adds a bit so the total number of ones is even. Every odd number of bit flips changes parity. Two flips can cancel.",
        ],
        [
          "Distance",
          "Hamming distance counts differing positions. If the closest two valid words differ in d positions, every pattern of up to d−1 bit errors is detectable.",
        ],
        [
          "Checksum",
          "Add equal-width words with end-around carry and complement the result. Including the checksum at the receiver should give all ones. Compensating changes may cancel.",
        ],
        [
          "CRC encoding",
          "Read coefficients from highest power to constant, inserting zeros for missing powers. Append r zeros to the message. XOR the divisor under the leading one and repeat until fewer than r+1 bits remain.",
        ],
        [
          "Receiver test",
          "Divide the entire received word without extra padding. A nonzero remainder proves an error. A zero remainder can also arise if the error polynomial is a multiple of the generator.",
        ],
        [
          "Guarantees",
          "A degree-r generator with nonzero constant detects every burst of length at most r. A factor of x+1 guarantees detection of every odd-weight error.",
        ],
      ],
      example:
        "For message 101 and generator 1011, divide 101000 by 1011. XOR 101100 to leave 000100. Append 100 to the original message and send 101100.",
    },
    {
      name: "MAC & Ethernet",
      desc: "Shared media, collisions & switching",
      rule: "For collision detection, budget the round trip to the farthest station. For carrier sensing alone, ask when the first signal reaches the listener.",
      formula: "Minimum frame bits ≥ 2 × one-way propagation × bit rate",
      rows: [
        [
          "Random access",
          "An unslotted frame can overlap starts in two frame times. Slotted starts reduce the vulnerable interval to one. At Poisson load G attempts per frame time, successful frames per frame time are G exp(−2G) and G exp(−G) respectively.",
        ],
        [
          "Shared Ethernet",
          "CSMA/CD listens before and during transmission. A collision triggers a jam, an abort and randomized binary exponential backoff. Switched full-duplex Ethernet has no shared collision domain.",
        ],
        [
          "Other access methods",
          "Wireless collision avoidance uses waiting, backoff and optionally RTS/CTS before data. A token grants one station permission at a time. Bound its return by travel time plus other stations’ holding times.",
        ],
        [
          "Ethernet frame",
          "Destination and source are 48-bit MAC addresses. A standard untagged frame spans 64–1518 bytes including the 4-byte FCS, excluding preamble and interframe gap. Usual IPv4 MTU is 1500 bytes.",
        ],
        [
          "Learning switch",
          "Learn the source MAC on ingress. Forward a known destination to its port or filter it if that is the ingress. Flood unknown unicast and broadcast within the LAN except back to the arrival port.",
        ],
        [
          "Next hop",
          "For a remote IP destination, send the frame to the local router interface. An ordinary switch forwards it without becoming the destination.",
        ],
      ],
      example:
        "At 10 Mbps with 20 microseconds one way, collision timing alone needs 400 bits. If standard Ethernet framing also applies, enforce its 512-bit floor.",
    },
    {
      name: "Routing",
      desc: "Distance vector, link state & convergence",
      rule: "When updates are synchronous, read every neighbor’s previous vector before writing the new row. Keep next hop and total cost separate.",
      formula: "Dₓ(y) = min over neighbors v of [cost(x,v) + Dᵥ(y)]",
      rows: [
        [
          "Distance vector",
          "Initialize self to zero, neighbors to their link costs and unknown destinations to infinity. Use Bellman–Ford to minimize separately for each destination. The minimizing neighbor is the next hop.",
        ],
        [
          "Failure",
          "An old advertisement can describe a path through the very router that lost the route. Mutual reliance raises estimates in steps, called count to infinity.",
        ],
        [
          "Loop mitigation",
          "Split horizon omits a route when advertising back toward its next hop. Poison reverse advertises infinity instead. Longer loops may survive. RIP uses hop count and treats 16 as unreachable.",
        ],
        [
          "Link state",
          "Routers flood local adjacencies and costs. Sequence and age information help discard stale advertisements. Each router uses the resulting graph to calculate its own shortest-path tree. OSPF groups routers into areas.",
        ],
        [
          "Dijkstra",
          "Set source distance to zero. Repeatedly settle the closest unsettled vertex and relax its outgoing edges. Nonnegative costs ensure the settled distance is final.",
        ],
        [
          "Unused edges",
          "For symmetric costs, compare each edge with the best detour between its endpoints. A strictly cheaper detour rules out that edge on any shortest path. A tie can still be used.",
        ],
      ],
      example:
        "A reaches B for 3 and C for 5. They advertise costs 6 and 2 to D. Compare 3+6 with 5+2. Store 7 via C, even though B is the closer neighbor.",
    },
    {
      name: "IPv4 & CIDR",
      desc: "Subnet masks, aggregation & forwarding",
      rule: "Check alignment before counting addresses. When several entries match, choose the longest prefix.",
      formula: "/p → 32 − p host bits → 2^(32 − p) addresses",
      rows: [
        [
          "Mask",
          "Write p leading ones and fill the remaining bits with zeros. Bitwise AND with the address gives the network. Set every host bit to one for its directed broadcast.",
        ],
        [
          "Block boundary",
          "In the partially masked octet take 256 minus the mask value as the step. Round the address octet down to a multiple of the step and clear later octets.",
        ],
        [
          "Hosts",
          "Ordinary subnets reserve network and broadcast addresses. A /31 on a point-to-point link can use both addresses. A /32 denotes one address.",
        ],
        [
          "Allocation",
          "For H ordinary hosts round H+2 up to a power of two. Allocate largest blocks first on aligned boundaries. Check containment in the parent and overlap with earlier allocations.",
        ],
        [
          "Aggregation",
          "Merge equal adjacent blocks only when their prefixes differ solely in the last prefix bit. Remove that bit. Check for extra addresses if an exact cover is required.",
        ],
        [
          "Lookup",
          "Compare the destination against each row under that row’s mask. Prefer the most specific match. A default /0 catches every otherwise unmatched address.",
        ],
      ],
      example:
        "For 192.0.2.153/27 the step is 32. The network begins at .128, broadcast is .159 and hosts run from .129 to .158. A matching /28 at .144 would win for .153.",
    },
    {
      name: "Fragmentation & NAT",
      desc: "MTU, offsets, reassembly & translation",
      rule: "Remove the IP header once before splitting. Add an IP header to every fragment. The transport header is part of the original payload.",
      formula: "Aligned payload = 8 × floor((MTU − IP header bytes)/8)",
      rows: [
        [
          "Sizes",
          "IPv4 IHL counts 4-byte words. The normal 5-word header is 20 bytes. Total length includes that header. The link MTU limits the entire IP packet, excluding Ethernet framing.",
        ],
        [
          "Offsets",
          "Offset counts eight-byte units from the original payload start. Each nonfinal fragment needs aligned data. Last byte index = offset × 8 + data length − 1.",
        ],
        [
          "Flags",
          "With DF set, an oversized packet cannot be fragmented and is dropped. Otherwise MF is one when more original data follows. MF zero and offset zero can indicate an unfragmented packet.",
        ],
        [
          "Second router",
          "Split each arriving piece independently, preserving its original byte position. The last child inherits its parent’s MF. Reassembly takes place at the destination using source, destination, protocol and identification.",
        ],
        [
          "NAT",
          "Outbound source NAT maps a private source to a public address. Port translation also maps a source port. Replies use the inverse mapping on their destination. Address substitution leaves length unchanged.",
        ],
        [
          "Checksums",
          "Changing an IPv4 address requires a new header checksum. TCP also includes addresses in its pseudo-header, so translation affects its checksum too.",
        ],
      ],
      example:
        "For 3000 payload bytes, MTU 1500 and a 20-byte header, send data lengths 1480, 1480 and 40. Offsets are 0, 185 and 370. Only the last has MF clear.",
    },
    {
      name: "TCP",
      desc: "Byte streams, flow & congestion control",
      rule: "Track the receiver limit and congestion window independently. Convert both to the same units before choosing the smaller.",
      formula: "New data allowance = max(0, min(rwnd, cwnd) − bytes in flight)",
      rows: [
        [
          "Handshake",
          "SYN(x) → SYN(y) with ACK(x+1) → ACK(y+1). Each direction has its own 32-bit sequence space. SYN and FIN each consume one position. An ACK alone consumes none.",
        ],
        [
          "Byte stream",
          "Sequence is the first data byte number. Cumulative ACK names the next contiguous byte needed. Out-of-order data beyond a hole cannot advance that ACK. Selective acknowledgements can report later blocks.",
        ],
        [
          "Flow control",
          "The receiver advertises available buffer space. The unscaled maximum is 65,535 bytes. Negotiated scaling permits a left shift up to 14 bits. To sustain rate R bits/s, allow roughly R × RTT / 8 bytes outstanding.",
        ],
        [
          "Slow start",
          "In the usual exam model each new segment ACK increases cwnd by one MSS. A full window roughly doubles per RTT until ssthresh. Use the initial window specified in the question.",
        ],
        [
          "Avoidance",
          "Above threshold, increase by about one MSS per successful RTT. A timeout typically sets threshold to half the flight size with a two-MSS floor and restarts at one MSS. Follow the stated variant for duplicate ACK recovery.",
        ],
        [
          "Wrap and close",
          "At B bytes/s the sequence space cycles in 2³²/B seconds. For active close, sending FIN enters FIN-WAIT-1. Its ACK leads to FIN-WAIT-2. Receipt of the other FIN leads to TIME-WAIT after the final ACK.",
        ],
      ],
      example:
        "At cwnd 12 KB, rwnd 9 KB and 6 KB outstanding, only 3 KB more can go. If cwnd doubles while rwnd stays fixed, the same receiver cap still applies.",
    },
    {
      name: "Socket API",
      desc: "Client and server calls, peers & state",
      rule: "Keep the listening descriptor open for future clients. Use the descriptor returned by accept for that client’s data.",
      formula: "Server socket → bind → listen → accept → recv/send → close",
      rows: [
        [
          "Endpoint",
          "A socket descriptor refers to kernel state. TCP distinguishes live connections by local IP, local port, remote IP and remote port. Many clients can share one server port.",
        ],
        [
          "Active open",
          "A client creates a stream socket and calls connect with the server address. The OS can assign the local address and ephemeral port automatically.",
        ],
        [
          "Passive open",
          "bind names a local endpoint. listen makes it passive. accept removes a completed connection from the pending queue and returns a new descriptor.",
        ],
        [
          "Stream I/O",
          "send and recv may process fewer bytes than requested. Loop until the application record is complete. A zero return on a positive-length stream receive signals orderly end of data.",
        ],
        [
          "Shutdown",
          "shutdown of the write side lets a process finish sending and continue reading. A crash may instead leave a peer waiting until it transmits or a timer detects failure.",
        ],
        [
          "Datagram sockets",
          "sendto supplies a destination per datagram. On Linux, connect can set a default datagram peer without a stream handshake. A later connect can change the peer.",
        ],
      ],
      example:
        "A server accepts three clients and closes one connected socket. If it kept the listener, it now has three relevant descriptors, one listener and two connected sockets.",
    },
    {
      name: "DNS & HTTP",
      desc: "Name resolution, requests & page timing",
      rule: "Draw the dependency chain. The browser needs the address before TCP setup and the base HTML before discovering embedded objects.",
      formula:
        "Cold serial HTTP/1.x without reuse → DNS time + 2 RTTs per object",
      rows: [
        [
          "Hierarchy",
          "An iterative resolver follows referrals from root to top-level domain to delegated authoritative servers. Count one query-response pair per contacted server. Recursive service asks another resolver to return the final answer.",
        ],
        [
          "Records",
          "A gives an IPv4 address, NS identifies an authoritative server and CNAME points to a canonical name. Cached records can remove lookup steps until their TTL expires.",
        ],
        [
          "HTTP exchange",
          "A request specifies a method and target. A response has status, headers and optionally a body. GET retrieves a resource. A 304 response lets a client reuse a validated cached representation.",
        ],
        [
          "Persistence",
          "In the simple small-object model, TCP setup costs one RTT and request plus response one more. HTTP/1.1 can reuse the connection for later requests to that server. Cookies let a server recognize a returning browser.",
        ],
        [
          "Parallelism",
          "For n embedded objects on k parallel nonpersistent connections, add 2 × ceil(n/k) RTTs after HTML. With serial reuse add n RTTs. With ideal pipelining on the open connection add one RTT.",
        ],
        [
          "Timing traps",
          "Use those shortcuts only for negligible transmission time and no extra handshakes. Distinct servers may require new lookups and connections. Count simultaneous requests by elapsed rounds.",
        ],
      ],
      example:
        "Two DNS round trips, TCP setup and HTML take four RTTs. Six images over three parallel nonpersistent connections take four more. Pipelining over the original open connection brings the total to five.",
    },
  ],
};
