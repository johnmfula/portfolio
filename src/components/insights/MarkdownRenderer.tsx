import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy } from 'lucide-react';
import { slugifyHeading } from '@/utils/markdown';
import { ArticleDiagram } from './ArticleDiagram';
import { trackEvent } from '@/utils/analytics';

interface MarkdownRendererProps {
  content: string;
  articleSlug?: string;
}

interface CodeBlockProps {
  code: string;
  language: string;
  articleSlug?: string;
}

function CodeBlock({ code, language, articleSlug }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      trackEvent('code_copy', {
        language: language || 'text',
        article: articleSlug ?? 'unknown',
      });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1220] shadow-md">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
        <span className="font-mono text-xs font-semibold tracking-wider text-sky-400 uppercase">
          {language || 'code'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-slate-100 sm:p-5">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const tokenRegex =
    /(`[^`]+`)|(\[[^\]]+\]\([^)]+\))|(\*\*[^*]+\*\*)|(\*[^*]+\*)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];

    if (token.startsWith('`')) {
      nodes.push(
        <code
          key={key++}
          className="rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[0.87em] text-slate-900"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('[')) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        const isInternal = href.startsWith('/');
        if (isInternal) {
          nodes.push(
            <Link
              key={key++}
              to={href}
              className="font-medium text-blue-700 underline decoration-blue-300 underline-offset-4 transition hover:text-blue-900 hover:decoration-blue-700"
            >
              {label}
            </Link>
          );
        } else {
          nodes.push(
            <a
              key={key++}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-700 underline decoration-blue-300 underline-offset-4 transition hover:text-blue-900 hover:decoration-blue-700"
            >
              {label}
            </a>
          );
        }
      }
    } else if (token.startsWith('**')) {
      nodes.push(
        <strong key={key++} className="font-semibold text-slate-900">
          {renderInline(token.slice(2, -2))}
        </strong>
      );
    } else if (token.startsWith('*')) {
      nodes.push(
        <em key={key++} className="italic">
          {renderInline(token.slice(1, -1))}
        </em>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

export function MarkdownRenderer({ content, articleSlug }: MarkdownRendererProps) {
  const cleanedContent = content.replace(/<!--[\s\S]*?-->/g, '');
  const lines = cleanedContent.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // closing ```
      blocks.push(
        <CodeBlock
          key={blockKey++}
          code={codeLines.join('\n')}
          language={lang}
          articleSlug={articleSlug}
        />
      );
      continue;
    }

    // Custom diagram directive :::diagram <id>:::
    const diagramMatch = /^:::diagram\s+([a-z0-9-]+):::$/i.exec(trimmed);
    if (diagramMatch) {
      blocks.push(<ArticleDiagram key={blockKey++} id={diagramMatch[1]} />);
      i++;
      continue;
    }

    // Headings H2 / H3
    const h2Match = /^##\s+(.+)$/.exec(trimmed);
    if (h2Match) {
      const text = h2Match[1].trim();
      const id = slugifyHeading(text);
      blocks.push(
        <h2
          key={blockKey++}
          id={id}
          className="mt-11 mb-4 scroll-mt-24 border-b border-slate-200 pb-2.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.65rem]"
        >
          {renderInline(text)}
        </h2>
      );
      i++;
      continue;
    }

    const h3Match = /^###\s+(.+)$/.exec(trimmed);
    if (h3Match) {
      const text = h3Match[1].trim();
      const id = slugifyHeading(text);
      blocks.push(
        <h3
          key={blockKey++}
          id={id}
          className="mt-7 mb-3 scroll-mt-24 font-display text-xl font-bold text-slate-900"
        >
          {renderInline(text)}
        </h3>
      );
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push(
        <blockquote
          key={blockKey++}
          className="my-6 rounded-r-xl border-l-4 border-blue-600 bg-blue-50/70 px-5 py-4 text-[15px] leading-relaxed text-slate-800"
        >
          {renderInline(quoteLines.join(' '))}
        </blockquote>
      );
      continue;
    }

    // Markdown Table
    if (
      trimmed.startsWith('|') &&
      i + 1 < lines.length &&
      /^\|?[\s:-]+\|/.test(lines[i + 1].trim())
    ) {
      const headers = parseTableRow(trimmed);
      i += 2; // skip header & separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseTableRow(lines[i]));
        i++;
      }
      blocks.push(
        <div
          key={blockKey++}
          className="my-7 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs"
        >
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead className="bg-slate-900 text-white">
              <tr>
                {headers.map((head, idx) => (
                  <th
                    key={idx}
                    scope="col"
                    className="px-4 py-3.5 font-display text-xs font-semibold tracking-wide uppercase"
                  >
                    {renderInline(head)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 align-top leading-relaxed">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      blocks.push(
        <ul
          key={blockKey++}
          className="my-5 space-y-2.5 pl-6 text-[16.5px] leading-relaxed text-slate-700 list-disc marker:text-blue-600"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push(
        <ol
          key={blockKey++}
          className="my-5 space-y-2.5 pl-6 text-[16.5px] leading-relaxed text-slate-700 list-decimal marker:font-semibold marker:text-blue-700"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(trimmed)) {
      blocks.push(<hr key={blockKey++} className="my-8 border-slate-200" />);
      i++;
      continue;
    }

    // Paragraph (join consecutive plain lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{2,3}\s+|```|:::diagram|>|\||[-*]\s+|\d+\.\s+|---+$)/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }

    if (paraLines.length > 0) {
      blocks.push(
        <p key={blockKey++} className="my-4 text-[16.5px] leading-[1.8] text-slate-700">
          {renderInline(paraLines.join(' '))}
        </p>
      );
    }
  }

  return <div className="article-prose">{blocks}</div>;
}
