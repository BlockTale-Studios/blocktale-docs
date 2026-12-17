import { useState, type ReactNode } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import type { Lang } from '../data/types';

type CodeLang = 'yaml' | 'java' | 'json' | 'bash' | 'text';

interface CodeBlockProps {
  code: string;
  lang: CodeLang;
  filename?: string;
  uiLang: Lang;
  compact?: boolean;
}

const JAVA_KEYWORDS = new Set([
  'package',
  'import',
  'public',
  'private',
  'protected',
  'class',
  'interface',
  'record',
  'enum',
  'extends',
  'implements',
  'static',
  'final',
  'void',
  'return',
  'if',
  'else',
  'for',
  'while',
  'switch',
  'case',
  'new',
  'try',
  'catch',
  'throw',
  'throws',
  'boolean',
  'int',
  'long',
  'double',
  'float',
  'true',
  'false',
  'null',
]);

const BASH_CMDS = new Set([
  'git',
  'npm',
  'npx',
  'node',
  'curl',
  'docker',
  'systemctl',
  'redis-cli',
  'java',
  'mkdir',
  'cd',
  'cp',
  'echo',
  'export',
]);

function renderHighlightedLine(line: string, lang: CodeLang, lineIdx: number): ReactNode {
  if (lang === 'text') {
    return line || '\u00A0';
  }

  if (lang === 'yaml') {
    const trimmed = line.trimStart();
    if (trimmed.startsWith('#')) {
      return <span className="italic text-zinc-500 dark:text-slate-400">{line}</span>;
    }

    const listMatch = line.match(/^(\s*-\s+)(.*)$/);
    if (listMatch) {
      const [, prefix, rest] = listMatch;
      const kv = rest.match(/^([A-Za-z0-9_.-]+)(\s*:\s*)(.*)$/);
      if (kv) {
        return (
          <>
            <span className="text-zinc-400 dark:text-slate-500">{prefix}</span>
            <span className="text-sky-700 dark:text-sky-400">{kv[1]}</span>
            <span className="text-zinc-400 dark:text-slate-500">{kv[2]}</span>
            {highlightYamlValue(kv[3])}
          </>
        );
      }
      return (
        <>
          <span className="text-zinc-400 dark:text-slate-500">{prefix}</span>
          {highlightYamlValue(rest)}
        </>
      );
    }

    const kvMatch = line.match(/^(\s*)([A-Za-z0-9_."'-]+)(\s*:\s*)(.*)$/);
    if (kvMatch) {
      const [, indent, key, colon, value] = kvMatch;
      return (
        <>
          {indent}
          <span className="text-sky-700 dark:text-sky-400">{key}</span>
          <span className="text-zinc-400 dark:text-slate-500">{colon}</span>
          {highlightYamlValue(value)}
        </>
      );
    }
    return highlightYamlValue(line);
  }

  if (lang === 'json') {
    const kv = line.match(/^(\s*)("[^"]+")(\s*:\s*)(.*)$/);
    if (kv) {
      const [, indent, key, colon, value] = kv;
      return (
        <>
          {indent}
          <span className="text-sky-700 dark:text-sky-400">{key}</span>
          <span className="text-zinc-500 dark:text-slate-400">{colon}</span>
          {highlightJsonValue(value)}
        </>
      );
    }
    return highlightJsonValue(line);
  }

  if (lang === 'bash') {
    const trimmed = line.trimStart();
    if (trimmed.startsWith('#')) {
      return <span className="italic text-zinc-500 dark:text-slate-400">{line}</span>;
    }
    const tokens = line.split(/(\s+|"[^"]*"|'[^']*')/);
    return tokens.map((tok, i) => {
      if (!tok) return null;
      if (tok.startsWith('"') || tok.startsWith("'")) {
        return (
          <span key={`${lineIdx}-${i}`} className="text-emerald-700 dark:text-emerald-400">
            {tok}
          </span>
        );
      }
      if (tok.startsWith('--') || (tok.startsWith('-') && tok.length > 1 && !/^\s+$/.test(tok))) {
        return (
          <span key={`${lineIdx}-${i}`} className="text-amber-700 dark:text-amber-300">
            {tok}
          </span>
        );
      }
      if (BASH_CMDS.has(tok)) {
        return (
          <span key={`${lineIdx}-${i}`} className="font-medium text-sky-700 dark:text-sky-400">
            {tok}
          </span>
        );
      }
      if (tok.startsWith('http://') || tok.startsWith('https://')) {
        return (
          <span
            key={`${lineIdx}-${i}`}
            className="text-indigo-700 underline decoration-indigo-500/40 dark:text-indigo-300"
          >
            {tok}
          </span>
        );
      }
      return <span key={`${lineIdx}-${i}`}>{tok}</span>;
    });
  }

  if (lang === 'java') {
    const trimmed = line.trimStart();
    if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
      return <span className="italic text-zinc-500 dark:text-slate-400">{line}</span>;
    }
    const tokens = line.split(/(\s+|"[^"]*"|@[A-Za-z0-9_]+|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+\b)/);
    return tokens.map((tok, i) => {
      if (!tok) return null;
      if (tok.startsWith('"')) {
        return (
          <span key={`${lineIdx}-${i}`} className="text-emerald-700 dark:text-emerald-400">
            {tok}
          </span>
        );
      }
      if (tok.startsWith('@')) {
        return (
          <span key={`${lineIdx}-${i}`} className="text-amber-700 dark:text-amber-300">
            {tok}
          </span>
        );
      }
      if (JAVA_KEYWORDS.has(tok)) {
        return (
          <span key={`${lineIdx}-${i}`} className="font-medium text-violet-700 dark:text-violet-400">
            {tok}
          </span>
        );
      }
      if (/^\d+$/.test(tok)) {
        return (
          <span key={`${lineIdx}-${i}`} className="text-amber-700 dark:text-amber-300">
            {tok}
          </span>
        );
      }
      return <span key={`${lineIdx}-${i}`}>{tok}</span>;
    });
  }

  return line || '\u00A0';
}

function highlightYamlValue(val: string): ReactNode {
  if (!val) return null;
  const commentIdx = val.indexOf(' #');
  const main = commentIdx >= 0 ? val.slice(0, commentIdx) : val;
  const comment = commentIdx >= 0 ? val.slice(commentIdx) : '';

  let renderedMain: ReactNode = main;
  const t = main.trim();
  if (t === 'true' || t === 'false' || t === 'null') {
    renderedMain = <span className="text-amber-700 dark:text-amber-300">{main}</span>;
  } else if (/^-?\d+(\.\d+)?$/.test(t)) {
    renderedMain = <span className="text-orange-600 dark:text-orange-300">{main}</span>;
  } else if (t.startsWith('"') || t.startsWith("'")) {
    renderedMain = <span className="text-emerald-700 dark:text-emerald-400">{main}</span>;
  } else if (t.startsWith('[') && t.endsWith(']')) {
    renderedMain = <span className="text-indigo-700 dark:text-indigo-300">{main}</span>;
  } else if (t.length > 0) {
    renderedMain = <span className="text-emerald-700 dark:text-emerald-300/90">{main}</span>;
  }

  return (
    <>
      {renderedMain}
      {comment ? <span className="italic text-zinc-500 dark:text-slate-400">{comment}</span> : null}
    </>
  );
}

function highlightJsonValue(val: string): ReactNode {
  const parts = val.split(/("[^"]*"|\btrue\b|\bfalse\b|\bnull\b|-?\d+(?:\.\d+)?)/g);
  return parts.map((p, idx) => {
    if (!p) return null;
    if (p.startsWith('"')) {
      return (
        <span key={idx} className="text-emerald-700 dark:text-emerald-400">
          {p}
        </span>
      );
    }
    if (p === 'true' || p === 'false' || p === 'null') {
      return (
        <span key={idx} className="text-amber-700 dark:text-amber-300">
          {p}
        </span>
      );
    }
    if (/^-?\d+(\.\d+)?$/.test(p)) {
      return (
        <span key={idx} className="text-orange-600 dark:text-orange-300">
          {p}
        </span>
      );
    }
    return (
      <span key={idx} className="text-zinc-600 dark:text-slate-300">
        {p}
      </span>
    );
  });
}

export function CodeBlock({ code, lang, filename, uiLang, compact = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const lines = code.split('\n');

  return (
    <figure
      className={`group relative overflow-hidden rounded-xl border fd-border bg-[var(--fd-code-bg)] text-zinc-800 dark:text-slate-100 shadow-xs ${
        compact ? 'my-2.5' : 'my-4'
      }`}
    >
      <div className="flex items-center justify-between border-b fd-border bg-black/[0.025] dark:bg-white/[0.03] px-3.5 py-2 text-xs text-[var(--fd-muted-foreground)]">
        <div className="flex items-center gap-2 font-mono">
          <Terminal className="size-3.5 text-[var(--fd-primary)]" />
          <span className="font-medium text-[var(--fd-foreground)]">{filename ?? lang.toUpperCase()}</span>
          {filename ? (
            <span className="rounded bg-black/5 dark:bg-white/10 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--fd-muted-foreground)]">
              {lang}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md border fd-border bg-[var(--fd-card)] px-2 py-1 text-[11px] font-medium text-[var(--fd-muted-foreground)] transition-colors hover:bg-[var(--fd-accent)] hover:text-[var(--fd-foreground)]"
          aria-label={uiLang === 'tr' ? 'Kodu kopyala' : 'Copy code'}
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-emerald-500" />
              <span className="text-emerald-600 dark:text-emerald-400">
                {uiLang === 'tr' ? 'Kopyalandı' : 'Copied'}
              </span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              <span>{uiLang === 'tr' ? 'Kopyala' : 'Copy'}</span>
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto px-4 py-3.5 text-[13px] leading-[1.65] font-mono">
        <pre className="m-0">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="min-w-fit">
                {renderHighlightedLine(line, lang, idx)}
              </div>
            ))}
          </code>
        </pre>
      </div>
    </figure>
  );
}

interface CodeTabsProps {
  items: {
    label: string;
    filename?: string;
    lang: CodeLang;
    code: string;
  }[];
  uiLang: Lang;
}

export function CodeTabs({ items, uiLang }: CodeTabsProps) {
  const [active, setActive] = useState(0);
  const current = items[active] ?? items[0];
  if (!current) return null;

  return (
    <div className="my-4 overflow-hidden rounded-xl border fd-border bg-[var(--fd-code-bg)] text-zinc-800 dark:text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b fd-border bg-black/[0.03] dark:bg-white/[0.04] px-3 pt-2">
        <div className="flex items-center gap-1">
          {items.map((tab, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={`${tab.label}-${idx}`}
                type="button"
                onClick={() => setActive(idx)}
                className={`border-b-2 px-3 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-[var(--fd-primary)] text-[var(--fd-foreground)]'
                    : 'border-transparent text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        {current.filename ? (
          <span className="pb-1.5 font-mono text-[11px] text-[var(--fd-muted-foreground)]">
            {current.filename}
          </span>
        ) : null}
      </div>
      <div className="[&>figure]:my-0 [&>figure]:rounded-none [&>figure]:border-0">
        <CodeBlock code={current.code} lang={current.lang} uiLang={uiLang} />
      </div>
    </div>
  );
}
