import katex from "katex";
export default function MathText({ expression }: { expression: string }) {
  return (
    <span
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(expression, {
          throwOnError: false,
          strict: "ignore",
          trust: false,
        }),
      }}
    />
  );
}
