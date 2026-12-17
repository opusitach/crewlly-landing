/**
 * Legal documents are plain data so they can be edited without touching the layout.
 *
 * Inline syntax inside any string:
 *   [text](https://url)  – link
 *   [PLACEHOLDER]        – missing information; highlighted in dev, blocks the production build
 */
export type LegalBlock =
  | string
  | { list: string[] }
  | { table: { head: string[]; rows: string[][] } };

export type LegalSection = { title: string; blocks: LegalBlock[] };

export type LegalDocument = {
  title: string;
  /** Short intro under the heading (optional). */
  intro?: string[];
  sections: LegalSection[];
  updated: string;
};
