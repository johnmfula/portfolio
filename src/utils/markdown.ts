export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~()[\]{}.,?!:;'"/\\&]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function extractTocHeadings(markdown: string): TocHeading[] {
  const cleaned = markdown.replace(/<!--[\s\S]*?-->/g, '');
  const lines = cleaned.split(/\r?\n/);
  const headings: TocHeading[] = [];
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (match) {
      const level = match[1].length as 2 | 3;
      const cleanText = match[2].replace(/\s+#*$/, '').trim();
      headings.push({
        id: slugifyHeading(cleanText),
        text: cleanText,
        level,
      });
    }
  }

  return headings;
}

export function countWords(markdown: string): number {
  const stripped = markdown
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/:::diagram\s+[^\n]+:::/g, ' ')
    .replace(/[#>*_`|[\]()-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!stripped) return 0;
  return stripped.split(' ').length;
}

/**
 * Lightweight, strict frontmatter parser tailored for JSON-in-frontmatter or
 * clean YAML-style frontmatter blocks separated by --- delimiters.
 *
 * Our articles use JSON frontmatter enclosed in `---json` ... `---` so parsing
 * is 100% deterministic with zero external YAML dependencies in both browser
 * and Node.js prerender scripts.
 */
export function parseArticleFile<T>(rawContent: string): { data: T; body: string } {
  const match = /^---json\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(rawContent.trimStart());
  if (!match) {
    throw new Error('Article file is missing valid ---json ... --- frontmatter block.');
  }
  const data = JSON.parse(match[1]) as T;
  const body = match[2].trim();
  return { data, body };
}
