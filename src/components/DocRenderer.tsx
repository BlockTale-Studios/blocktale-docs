import type { ReactNode } from 'react';
import { AlertTriangle, ArrowUpRight, Hash, Info, Lightbulb, ShieldAlert } from 'lucide-react';
import type { Block, Lang } from '../data/types';
import { CodeBlock, CodeTabs } from './CodeBlock';
import { DocIcon } from './IconMap';
import { UiShowcase } from './UiShowcase';
import { ArenaShowcase } from './ArenaShowcase';

interface DocRendererProps {
  blocks: Block[];
  uiLang: Lang;
  onSelectPage: (slug: string) => void;
}

function renderInline(text: string, onSelectPage: (slug: string) => void): ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={idx}
          className="rounded-md border fd-border bg-[var(--fd-muted)] px-1.5 py-0.5 text-[0.84em] font-medium text-[var(--fd-foreground)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return (
        <strong key={idx} className="font-semibold text-[var(--fd-foreground)]">
          {part.slice(2, -2)}
        </strong>
      );
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (href.startsWith('slug:')) {
        const slug = href.slice(5);
        return (
          <button
            key={idx}
            type="button"
            onClick={() => onSelectPage(slug)}
            className="font-medium text-[var(--fd-primary)] underline decoration-[var(--fd-primary)]/40 underline-offset-4 hover:decoration-[var(--fd-primary)]"
          >
            {label}
          </button>
        );
      }
      return (
        <a
          key={idx}
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noreferrer' : undefined}
          className="inline-flex items-center gap-0.5 font-medium text-[var(--fd-primary)] underline decoration-[var(--fd-primary)]/40 underline-offset-4 hover:decoration-[var(--fd-primary)]"
        >
          {label}
          {href.startsWith('http') ? <ArrowUpRight className="size-3.5" /> : null}
        </a>
      );
    }

    return <span key={idx}>{part}</span>;
  });
}

function CalloutBlock({
  variant,
  title,
  body,
  onSelectPage,
}: {
  variant: 'info' | 'warning' | 'tip' | 'danger';
  title?: string;
  body: string[];
  onSelectPage: (slug: string) => void;
}) {
  const palette = {
    info: {
      accent: 'var(--fd-info)',
      icon: <Info className="size-4 text-[var(--fd-info)]" />,
    },
    tip: {
      accent: 'var(--fd-success)',
      icon: <Lightbulb className="size-4 text-[var(--fd-success)]" />,
    },
    warning: {
      accent: 'var(--fd-warning)',
      icon: <AlertTriangle className="size-4 text-[var(--fd-warning)]" />,
    },
    danger: {
      accent: 'var(--fd-danger)',
      icon: <ShieldAlert className="size-4 text-[var(--fd-danger)]" />,
    },
  }[variant];

  return (
    <div
      className="my-4 flex gap-3 rounded-xl border fd-border bg-[var(--fd-card)] p-4 shadow-xs"
      style={{ borderLeftWidth: '3px', borderLeftColor: palette.accent }}
    >
      <div className="mt-0.5 shrink-0">{palette.icon}</div>
      <div className="min-w-0 flex-1 space-y-1.5 text-sm leading-relaxed">
        {title ? (
          <div className="font-semibold text-[var(--fd-foreground)]">
            {renderInline(title, onSelectPage)}
          </div>
        ) : null}
        {body.map((line, i) => (
          <p key={i} className="m-0 text-[var(--fd-muted-foreground)]">
            {renderInline(line, onSelectPage)}
          </p>
        ))}
      </div>
    </div>
  );
}

export function DocRenderer({ blocks, uiLang, onSelectPage }: DocRendererProps) {
  return (
    <div className="space-y-4">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case 'p':
            return (
              <p key={idx} className="text-[15px] leading-[1.75] text-[var(--fd-muted-foreground)]">
                {renderInline(block.text, onSelectPage)}
              </p>
            );

          case 'heading':
            if (block.level === 2) {
              return (
                <h2
                  key={idx}
                  id={block.id}
                  className="group mt-9 mb-3 flex scroll-mt-20 items-center gap-2 border-b fd-border pb-2 text-xl font-semibold tracking-tight text-[var(--fd-foreground)]"
                >
                  <a href={`#${block.id}`} className="flex items-center gap-2 no-underline">
                    <span>{block.text}</span>
                    <Hash className="size-4 text-[var(--fd-muted-foreground)] opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </h2>
              );
            }
            return (
              <h3
                key={idx}
                id={block.id}
                className="group mt-6 mb-2 flex scroll-mt-20 items-center gap-1.5 text-[17px] font-semibold tracking-tight text-[var(--fd-foreground)]"
              >
                <a href={`#${block.id}`} className="flex items-center gap-1.5 no-underline">
                  <span>{block.text}</span>
                  <Hash className="size-3.5 text-[var(--fd-muted-foreground)] opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </h3>
            );

          case 'callout':
            return (
              <CalloutBlock
                key={idx}
                variant={block.variant}
                title={block.title}
                body={block.body}
                onSelectPage={onSelectPage}
              />
            );

          case 'code':
            return (
              <CodeBlock
                key={idx}
                code={block.code}
                lang={block.lang}
                filename={block.filename}
                uiLang={uiLang}
              />
            );

          case 'tabs':
            return <CodeTabs key={idx} items={block.items} uiLang={uiLang} />;

          case 'steps':
            return (
              <div key={idx} className="fd-steps my-5">
                {block.items.map((step, stepIdx) => (
                  <div key={stepIdx} className="fd-step">
                    <span className="fd-step-badge">{stepIdx + 1}</span>
                    <h4 className="mb-1.5 text-[15px] font-semibold text-[var(--fd-foreground)]">
                      {step.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-[var(--fd-muted-foreground)]">
                      {renderInline(step.body, onSelectPage)}
                    </p>
                    {step.code ? (
                      <CodeBlock
                        code={step.code.value}
                        lang={step.code.lang}
                        uiLang={uiLang}
                        compact
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            );

          case 'table':
            return (
              <div key={idx} className="my-4 overflow-x-auto rounded-xl border fd-border bg-[var(--fd-card)]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b fd-border bg-[var(--fd-muted)]/60">
                      {block.headers.map((header, hIdx) => (
                        <th
                          key={hIdx}
                          className="px-4 py-2.5 text-xs font-semibold tracking-wide text-[var(--fd-foreground)] uppercase"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--fd-border)]">
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="transition-colors hover:bg-[var(--fd-muted)]/35">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className="px-4 py-2.5 align-top leading-relaxed text-[var(--fd-muted-foreground)]"
                          >
                            {renderInline(cell, onSelectPage)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'cards':
            return (
              <div key={idx} className="my-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {block.items.map((card, cIdx) => (
                  <button
                    key={cIdx}
                    type="button"
                    onClick={() => onSelectPage(card.targetSlug)}
                    className="group flex flex-col justify-between rounded-xl border fd-border bg-[var(--fd-card)] p-4 text-left transition-all hover:border-[var(--fd-primary)]/50 hover:bg-[var(--fd-accent)]/60"
                  >
                    <div>
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex size-8 items-center justify-center rounded-lg border fd-border bg-[var(--fd-muted)] text-[var(--fd-foreground)] transition-colors group-hover:border-[var(--fd-primary)]/40 group-hover:bg-[var(--fd-primary-soft)] group-hover:text-[var(--fd-primary)]">
                          <DocIcon name={card.icon} className="size-4" />
                        </div>
                        {card.badge ? (
                          <span className="rounded-full bg-[var(--fd-primary-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--fd-primary)]">
                            {card.badge}
                          </span>
                        ) : null}
                      </div>
                      <h4 className="mb-1 text-sm font-semibold text-[var(--fd-foreground)] group-hover:text-[var(--fd-primary)]">
                        {card.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-[var(--fd-muted-foreground)]">
                        {card.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            );

          case 'list':
            return (
              <ul key={idx} className="my-3 list-disc space-y-1.5 pl-6 text-[15px] leading-relaxed text-[var(--fd-muted-foreground)]">
                {block.items.map((item, lIdx) => (
                  <li key={lIdx}>{renderInline(item, onSelectPage)}</li>
                ))}
              </ul>
            );

          case 'showcase':
            return <UiShowcase key={idx} uiLang={uiLang} />;

          case 'arena-showcase':
            return <ArenaShowcase key={idx} uiLang={uiLang} />;

          case 'gallery': {
            const base = import.meta.env.BASE_URL;
            return (
              <div key={idx} className="my-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {block.items.map((item, gIdx) => (
                  <figure
                    key={gIdx}
                    className="overflow-hidden rounded-xl border fd-border bg-[var(--fd-card)] shadow-xs"
                  >
                    <div className="flex items-center justify-center border-b fd-border bg-[#151619] p-3">
                      <img
                        src={item.src.startsWith('http') ? item.src : `${base}${item.src.replace(/^\.?\//, '')}`}
                        alt={item.title}
                        className="max-h-56 w-auto rounded object-contain"
                        style={item.pixelated ? { imageRendering: 'pixelated' } : undefined}
                      />
                    </div>
                    <figcaption className="p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[var(--fd-foreground)]">{item.title}</span>
                        {item.badge ? (
                          <span className="rounded bg-[var(--fd-primary-soft)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--fd-primary)]">
                            {item.badge}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--fd-muted-foreground)]">
                        {item.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            );
          }
        }
      })}
    </div>
  );
}
