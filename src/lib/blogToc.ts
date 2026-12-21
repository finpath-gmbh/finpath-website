/** Table of contents for blog posts, built from the "#" and "##" headings of the Markdown body. */

export interface TocEntry {
  id: string;
  title: string;
}

/** "Bis wann muss das Geld …?" → "bis-wann-muss-das-geld". Same result on the server and in the browser. */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Plain text of a Markdown heading line: drops bold, italics, code and link targets. */
function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .trim();
}

/** Top-level sections of a post ("# " and "## " lines; both are shown as h2). */
export function tableOfContents(body: string): TocEntry[] {
  return body
    .split("\n")
    .map((line) => /^#{1,2}\s+(.+)$/.exec(line)?.[1])
    .filter((title): title is string => Boolean(title))
    .map((title) => {
      const text = plainText(title);
      return { id: headingId(text), title: text };
    });
}
