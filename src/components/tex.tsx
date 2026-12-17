import katex from "katex";
import { Fragment } from "react";

export function Tex({ tex, block = false }: { tex: string; block?: boolean }) {
  const html = katex.renderToString(tex, { throwOnError: false, displayMode: block });
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Plain text with LaTeX between single $ signs. */
export function MathText({ text }: { text: string }) {
  const pieces = text.split("$");
  return (
    <>
      {pieces.map((piece, i) =>
        i % 2 === 1 ? <Tex key={i} tex={piece} /> : <Fragment key={i}>{piece}</Fragment>,
      )}
    </>
  );
}
