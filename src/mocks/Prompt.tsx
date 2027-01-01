import { memo } from "react";
import type { Item } from "./engine";
import MathText from "../MathText";
import { Figure } from "./Figure";
import "./prompt.css";

export const Inline = memo(function Inline({ text }: { text: string }) {
  return (
    <span className="exam-inline">
      {text.split(/(\$[^$]+\$|~[^~]+~|\*[^*]+\*)/g).map((part, i) => {
        if (i % 2 === 0) return part;
        const inner = part.slice(1, -1);
        return part.startsWith("$") ? (
          <MathText key={i} expression={inner} />
        ) : part.startsWith("~") ? (
          <code key={i}>{inner}</code>
        ) : (
          <em key={i}>{inner}</em>
        );
      })}
    </span>
  );
});

function Code({ language, lines }: { language: string; lines: string[] }) {
  const source = lines.map((line) => line.slice(4)).join("\n");
  const tokens = source.split(
    /("[^"]*"|\b(?:int|char|unsigned|void|static|if|for|while|continue|return|SELECT|COUNT|DISTINCT|FROM|WHERE|NOT|IN|NULL|LEFT|JOIN|ON)\b|\b\d+\b)/g,
  );
  return (
    <div className="exam-code">
      <span>{language}</span>
      <pre>
        <code>
          {["C", "SQL"].includes(language)
            ? tokens.map((t, i) =>
                i % 2 ? (
                  <span
                    className={/^\d|^"/.test(t) ? "literal" : "keyword"}
                    key={i}
                  >
                    {t}
                  </span>
                ) : (
                  t
                ),
              )
            : source}
        </code>
      </pre>
    </div>
  );
}

// A line is a paragraph unless it begins a display equation, diagram,
// list, table or a named block of indented source.
export const Prompt = memo(function Prompt({ q }: { q: Item }) {
  const lines = q.text.split("\n"),
    blocks = [];
  for (let i = 0; i < lines.length;) {
    const key = i,
      line = lines[i++];
    function collect(prefix: string) {
      const start = i;
      while (lines[i]?.startsWith(prefix)) i++;
      return lines.slice(start, i);
    }
    switch (line[0]) {
      case "=":
        blocks.push(
          <div className="exam-equation" key={key}>
            <MathText expression={"\\displaystyle " + line.slice(1)} />
          </div>,
        );
        break;
      case "!":
        blocks.push(<Figure key={key} name={line.slice(1)} />);
        break;
      case ":":
        blocks.push(
          <Code key={key} language={line.slice(1)} lines={collect("    ")} />,
        );
        break;
      case "•":
        blocks.push(
          <ul key={key}>
            {[line, ...collect("•")].map((s, k) => (
              <li key={k}>
                <Inline text={s.slice(2)} />
              </li>
            ))}
          </ul>,
        );
        break;
      case "|": {
        const cells = (s: string) => s.slice(1).split("|");
        blocks.push(
          <div className="exam-data" key={key}>
            <table>
              <thead>
                <tr>
                  {cells(line).map((s, k) => (
                    <th scope="col" key={k}>
                      <Inline text={s} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {collect("|").map((row, j) => (
                  <tr key={j}>
                    {cells(row).map((s, k) => (
                      <td key={k}>
                        <Inline text={s} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
        break;
      }
      default:
        blocks.push(<Inline text={line} key={key} />);
    }
  }
  return <div className="mock-prompt">{blocks}</div>;
});
