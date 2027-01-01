import { useId } from "react";

type Node = [name: string, x: number, y: number];
type Graph = {
  nodes: Node[];
  edges: string;
  height: number;
  directed?: boolean;
  description: string;
};
// Edges use node indices. A colon introduces an edge label.
const diagrams: Record<string, Graph> = {
  mst: {
    height: 220,
    nodes: [
      ["A", 160, 22],
      ["B", 26, 192],
      ["C", 294, 192],
      ["D", 160, 122],
    ],
    edges: "01:1 12:2 23:2 30:3 02:2 13:5",
    description:
      "Undirected graph with weights AB 1, BC 2, CD 2, DA 3, AC 2 and BD 5.",
  },
  triangles: {
    height: 168,
    nodes: [
      ["A", 42, 26],
      ["B", 42, 142],
      ["C", 160, 100],
      ["D", 278, 26],
      ["E", 278, 142],
    ],
    edges: "01 12 20 23 34 42 03",
    description: "Triangles ABC and CDE with additional edge AD.",
  },
  links: {
    height: 92,
    nodes: [
      ["S", 19, 58],
      ["A", 113, 58],
      ["B", 207, 58],
      ["D", 301, 58],
    ],
    edges: "01:12 12:6 23:12",
    description:
      "Three links in sequence, with rates 12, 6 and 12 megabits per second.",
  },
  matching: {
    height: 230,
    nodes: [
      ["a", 64, 25],
      ["b", 64, 85],
      ["c", 64, 145],
      ["d", 64, 205],
      ["1", 256, 25],
      ["2", 256, 85],
      ["3", 256, 145],
      ["4", 256, 205],
    ],
    edges: "04 05 14 15 25 26 27 36 37",
    description:
      "Neighbours of a and b are 1 and 2. Neighbours of c are 2, 3, 4. Neighbours of d are 3 and 4.",
  },
  flow: {
    height: 208,
    directed: true,
    nodes: [
      ["B₁", 160, 26],
      ["B₂", 72, 104],
      ["B₃", 248, 104],
      ["B₄", 160, 182],
    ],
    edges: "01 02 13 23",
    description:
      "B1 defines d1: x=1, then branches to B2 defining d2: x=2 or B3 defining d3: y=x. Both lead to B4, which reads x and y.",
  },
  dijkstra: {
    height: 188,
    directed: true,
    nodes: [
      ["s", 24, 94],
      ["a", 160, 22],
      ["b", 160, 166],
      ["t", 296, 94],
    ],
    edges: "01:2 02:5 21:−6 13:3 23:1",
    description:
      "Directed edges from s to a cost 2, s to b cost 5, b to a cost negative 6, a to t cost 3 and b to t cost 1.",
  },
  expression: {
    height: 221,
    nodes: [
      ["+", 185, 22],
      ["×", 111, 81],
      ["+", 255, 81],
      ["+", 54, 140],
      ["+", 164, 140],
      ["e", 222, 140],
      ["f", 290, 140],
      ["a", 23, 199],
      ["b", 85, 199],
      ["c", 132, 199],
      ["d", 196, 199],
    ],
    edges: "01 02 13 14 25 26 37 38 49 4a",
    description: "Expression tree for ((a+b) times (c+d)) plus (e+f).",
  },
  heap: {
    height: 174,
    nodes: [
      ["3", 160, 24],
      ["7", 86, 87],
      ["4", 234, 87],
      ["12", 40, 150],
      ["8", 132, 150],
      ["9", 195, 150],
    ],
    edges: "01 02 13 14 25",
    description:
      "Root 3 with children 7 and 4. Children of 7 are 12 and 8. Left child of 4 is 9.",
  },
  dag: {
    height: 156,
    directed: true,
    nodes: [
      ["a", 34, 26],
      ["b", 34, 130],
      ["c", 160, 26],
      ["d", 160, 130],
      ["e", 286, 78],
    ],
    edges: "02 12 13 24 34",
    description: "Edges a to c, b to c, b to d, c to e and d to e.",
  },
  scope: {
    height: 168,
    nodes: [
      ["P", 160, 23],
      ["Q", 92, 84],
      ["R", 228, 84],
      ["S", 92, 145],
    ],
    edges: "01 02 13",
    description: "P lexically encloses siblings Q and R. Q encloses S.",
  },
  cycle: {
    height: 194,
    nodes: [
      ["1", 40, 97],
      ["2", 100, 24],
      ["3", 220, 24],
      ["4", 280, 97],
      ["5", 220, 170],
      ["6", 100, 170],
    ],
    edges: "01 12 23 34 45 50 03",
    description: "Cycle 1,2,3,4,5,6,1 with edge 1–4.",
  },
  dom: {
    height: 200,
    directed: true,
    nodes: [
      ["A", 26, 100],
      ["B", 112, 27],
      ["C", 112, 173],
      ["D", 201, 100],
      ["E", 292, 100],
      ["F", 201, 173],
    ],
    edges: "01 02 13 23 34 43 35",
    description: "Edges A to B and C, B and C to D, D to E and F, E back to D.",
  },
  network: {
    height: 208,
    nodes: [
      ["A", 22, 104],
      ["B", 124, 24],
      ["C", 124, 184],
      ["D", 282, 24],
      ["E", 282, 184],
    ],
    edges: "01:2 02:6 12:1 13:5 23:2 34:1 24:6",
    description:
      "Undirected link costs AB 2, AC 6, BC 1, BD 5, CD 2, DE 1 and CE 6.",
  },
};
const ticks = [0, 1, 2, 3, 4];
export function Figure({ name }: { name: string }) {
  const id = useId();
  if (name === "cube")
    return (
      <svg
        className="exam-figure"
        role="img"
        aria-label="Cube with adjacent front and right faces shaded. The top is unpainted."
        viewBox="0 0 320 166"
      >
        <g stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path
            fill="var(--surface, white)"
            d="M77 48 L143 12 L243 12 L177 48Z"
          />
          <path
            fill="var(--green)"
            fillOpacity=".28"
            d="M77 48 H177 V148 H77Z"
          />
          <path
            fill="var(--green)"
            fillOpacity=".55"
            d="M177 48 L243 12 V112 L177 148Z"
          />
        </g>
        <text x="128" y="100">
          Painted
        </text>
        <text transform="translate(210 80) rotate(-29)">Painted</text>
      </svg>
    );
  if (name === "grid")
    return (
      <svg
        className="exam-figure"
        role="img"
        aria-label="Lattice with x increasing right and y increasing down. Crosses mark blocked points (1,2) and (3,3)."
        viewBox="0 0 320 212"
      >
        {ticks.map((i) => (
          <g key={i}>
            <path
              stroke="currentColor"
              opacity=".45"
              fill="none"
              d={`M${84 + i * 38} 34v152 M84 ${34 + i * 38}h152`}
            />
            <text x={84 + i * 38} y={14}>
              {i}
            </text>
            <text x={64} y={34 + i * 38}>
              {i}
            </text>
          </g>
        ))}
        <text x="46" y="14">
          y ↓
        </text>
        <text x="270" y="14">
          x →
        </text>
        <path
          d="M116 104l12 12m-12 0l12 -12M192 142l12 12m-12 0l12 -12"
          stroke="currentColor"
          strokeWidth={3}
        />
        <g fill="var(--green)">
          <circle cx="84" cy="34" r="6" />
          <circle cx="236" cy="186" r="6" />
        </g>
        <text x="272" y="186">
          End
        </text>
        <text x="119" y="48">
          Start
        </text>
      </svg>
    );
  const { nodes, edges, height, directed, description } = diagrams[name];
  const flow = name === "flow";
  const lines = edges.split(" ");
  return (
    <svg
      className="exam-figure"
      viewBox={"0 0 320 " + height}
      role="img"
      aria-label={description}
    >
      <defs>
        <marker
          id={id}
          markerWidth="7"
          markerHeight="7"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path fill="currentColor" d="M0 0L6 3L0 6Z" />
        </marker>
      </defs>
      {name === "links" && (
        <text x="160" y="13">
          Link rates (Mb/s)
        </text>
      )}
      {lines.map((e) => {
        const [, x, y] = nodes[parseInt(e[0], 16)],
          [, u, v] = nodes[parseInt(e[1], 16)];
        const length = Math.hypot(u - x, v - y),
          dx = (u - x) / length,
          dy = (v - y) / length;
        const inset = flow ? 22 / Math.abs(dy) : 18;
        const label = e.split(":")[1];
        const shift = lines.includes(e[1] + e[0]) ? 6 * dx : 0;
        return (
          <g key={e}>
            <line
              x1={x + dx * inset}
              y1={y + dy * inset + shift}
              x2={u - dx * inset}
              y2={v - dy * inset + shift}
              stroke="currentColor"
              strokeWidth={1.8}
              markerEnd={directed ? "url(#" + id + ")" : undefined}
            />
            {label && (
              <g transform={`translate(${(x + u) / 2} ${(y + v) / 2})`}>
                <rect
                  x="-14"
                  y="-11"
                  width="28"
                  height="22"
                  rx="6"
                  fill="var(--surface,white)"
                />
                <text>{label}</text>
              </g>
            )}
          </g>
        );
      })}
      {nodes.map(([label, x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          {flow ? (
            <>
              <rect x="-56" y="-22" width="112" height="44" rx="7" />
              <text y="-8">{label}</text>
              <text y="10">
                {["d₁: x = 1", "d₂: x = 2", "d₃: y = x", "read x, y"][i]}
              </text>
            </>
          ) : (
            <>
              <circle r="16" />
              <text>{label}</text>
            </>
          )}
        </g>
      ))}
    </svg>
  );
}
