import { Fragment, type ReactNode } from "react";
import type { LegalBlock, LegalDocument as Doc } from "@/content/legal/types";

const INLINE_RE = /\[([^\]]+)\]\(([^)]+)\)|(\[[^\]]*[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]{3,}[^\]]*\])/g;

/** Renders [text](url) as links and [PLACEHOLDERS] as highlighted marks. */
function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE_RE)) {
    out.push(text.slice(last, m.index));
    if (m[3]) {
      out.push(
        <mark key={m.index} className="legal-placeholder">
          {m[3]}
        </mark>
      );
    } else {
      const external = /^https?:/.test(m[2]);
      out.push(
        <a key={m.index} href={m[2]} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {m[1]}
        </a>
      );
    }
    last = m.index! + m[0].length;
  }
  out.push(text.slice(last));
  return <>{out}</>;
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string")
    return (
      <p>
        <Inline text={block} />
      </p>
    );
  if ("list" in block)
    return (
      <ul>
        {block.list.map((item, i) => (
          <li key={i}>
            <Inline text={item} />
          </li>
        ))}
      </ul>
    );
  return (
    <div className="legal-table-wrap" tabIndex={0} role="region" aria-label="Přehled cookies">
      <table className="legal-table">
        <thead>
          <tr>
            {block.table.head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.table.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} data-label={block.table.head[j]}>
                  <Inline text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LegalDocument({ doc }: { doc: Doc }) {
  return (
    <article className="legal">
      <h1>{doc.title}</h1>
      {doc.intro?.map((p, i) => (
        <p key={i}>
          <Inline text={p} />
        </p>
      ))}
      {doc.sections.map((s) => (
        <section key={s.title}>
          <h2>{s.title}</h2>
          {s.blocks.map((b, i) => (
            <Fragment key={i}>
              <Block block={b} />
            </Fragment>
          ))}
        </section>
      ))}
      <p className="legal-updated">
        Poslední aktualizace: <Inline text={doc.updated} />
      </p>
      <p>
        <a href="/">← Zpět na úvodní stránku</a>
      </p>
    </article>
  );
}
