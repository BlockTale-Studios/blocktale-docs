import { useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, FileText, Search, X } from 'lucide-react';
import type { Lang } from '../data/types';
import { searchPages } from '../data/docs';
import { RESOURCE_META } from '../data/sidebar';
import { DocIcon } from './IconMap';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onSelectPage: (slug: string) => void;
}

export function SearchModal({ open, onClose, lang, onSelectPage }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const hits = useMemo(() => searchPages(query, lang), [query, lang]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    if (activeIndex >= hits.length) {
      setActiveIndex(0);
    }
  }, [hits.length, activeIndex]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (hits.length === 0 ? 0 : (prev + 1) % hits.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (hits.length === 0 ? 0 : (prev - 1 + hits.length) % hits.length));
      } else if (e.key === 'Enter' && hits[activeIndex]) {
        e.preventDefault();
        onSelectPage(hits[activeIndex].page.slug);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, hits, activeIndex, onClose, onSelectPage]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border fd-border bg-[var(--fd-popover)] text-[var(--fd-popover-foreground)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b fd-border px-4 py-3">
          <Search className="size-4 shrink-0 text-[var(--fd-muted-foreground)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={
              lang === 'tr'
                ? 'Dokümanlarda ara (menus.yml, redis, ghost-api...)'
                : 'Search documentation (menus.yml, redis, ghost-api...)'
            }
            className="w-full bg-transparent text-sm text-[var(--fd-foreground)] placeholder:text-[var(--fd-muted-foreground)] focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-md p-1 text-[var(--fd-muted-foreground)] hover:bg-[var(--fd-accent)] hover:text-[var(--fd-foreground)]"
            >
              <X className="size-4" />
            </button>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border fd-border px-1.5 py-0.5 text-[11px] font-mono text-[var(--fd-muted-foreground)]"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[380px] overflow-y-auto p-2">
          {hits.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center text-sm text-[var(--fd-muted-foreground)]">
              <FileText className="mb-2 size-6 opacity-50" />
              <p>
                {lang === 'tr'
                  ? `"${query}" için sonuç bulunamadı.`
                  : `No results found for "${query}".`}
              </p>
            </div>
          ) : (
            hits.map((hit, idx) => {
              const selected = idx === activeIndex;
              const content = hit.page[lang];
              const resourceLabel = RESOURCE_META[hit.page.resource][lang];
              return (
                <button
                  key={hit.page.slug}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onSelectPage(hit.page.slug);
                    onClose();
                  }}
                  className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                    selected
                      ? 'bg-[var(--fd-primary-soft)] text-[var(--fd-foreground)]'
                      : 'hover:bg-[var(--fd-accent)]'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border fd-border ${
                      selected
                        ? 'border-[var(--fd-primary)]/40 bg-[var(--fd-primary)] text-white'
                        : 'bg-[var(--fd-muted)] text-[var(--fd-muted-foreground)]'
                    }`}
                  >
                    <DocIcon name={hit.page.icon} className="size-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-medium text-[var(--fd-foreground)]">
                        {content.title}
                      </span>
                      <span className="rounded bg-[var(--fd-muted)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--fd-muted-foreground)]">
                        {resourceLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-[var(--fd-muted-foreground)]">
                      {hit.snippet}
                    </p>
                  </div>
                  {selected ? (
                    <CornerDownLeft className="mt-1.5 size-3.5 shrink-0 text-[var(--fd-primary)]" />
                  ) : null}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t fd-border bg-[var(--fd-muted)]/40 px-4 py-2 text-[11px] text-[var(--fd-muted-foreground)]">
          <div className="flex items-center gap-3">
            <span>↑↓ {lang === 'tr' ? 'Gezin' : 'Navigate'}</span>
            <span>↵ {lang === 'tr' ? 'Aç' : 'Open'}</span>
          </div>
          <span>BlockTale Search</span>
        </div>
      </div>
    </div>
  );
}
