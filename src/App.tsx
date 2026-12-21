import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlignLeft,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Layers,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import type { DocResource, Lang } from './data/types';
import { RESOURCE_META } from './data/sidebar';
import {
  collectHeadings,
  getAdjacentPages,
  getPage,
  getVisibleGroups,
  pageToMarkdown,
} from './data/docs';
import { DocIcon } from './components/IconMap';
import { DocRenderer } from './components/DocRenderer';
import { SearchModal } from './components/SearchModal';

type Theme = 'dark' | 'light';

const DEFAULT_SLUG_FOR_RESOURCE: Record<DocResource, string> = {
  all: 'welcome',
  merchantstalls: 'ms-overview',
  ghostbridge: 'gb-overview',
  blocktalearena: 'arena-overview',
};

function readInitialSlug(): string {
  const rawHash = window.location.hash.replace(/^#/, '').trim();
  const hashSlug = rawHash.split('/')[0];
  if (hashSlug && getPage(hashSlug)) {
    return hashSlug;
  }
  return 'welcome';
}

function readInitialLang(): Lang {
  const saved = window.localStorage.getItem('blocktale-docs-lang');
  if (saved === 'tr' || saved === 'en') {
    return saved;
  }
  return navigator.language.toLowerCase().startsWith('tr') ? 'tr' : 'en';
}

function readInitialTheme(): Theme {
  const saved = window.localStorage.getItem('blocktale-docs-theme');
  if (saved === 'dark' || saved === 'light') {
    return saved;
  }
  return 'dark';
}

export function App() {
  const [activeSlug, setActiveSlug] = useState<string>(readInitialSlug);
  const [resourceFilter, setResourceFilter] = useState<DocResource>(() => {
    const initial = getPage(readInitialSlug());
    return initial && initial.resource !== 'all' ? 'all' : 'all';
  });
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [resourceMenuOpen, setResourceMenuOpen] = useState(false);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [activeHeadingId, setActiveHeadingId] = useState<string>('');
  const [pageCopied, setPageCopied] = useState(false);

  const activePage = useMemo(() => getPage(activeSlug) ?? getPage('welcome')!, [activeSlug]);
  const content = activePage[lang];
  const headings = useMemo(() => collectHeadings(content.blocks), [content.blocks]);
  const visibleGroups = useMemo(() => getVisibleGroups(resourceFilter), [resourceFilter]);
  const { prev, next } = useMemo(
    () => getAdjacentPages(activePage.slug, resourceFilter),
    [activePage.slug, resourceFilter],
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('blocktale-docs-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem('blocktale-docs-lang', lang);
  }, [lang]);

  useEffect(() => {
    document.title = `${content.title} — BlockTale Docs`;
  }, [content.title]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#/, '').trim();
      if (hash && getPage(hash)) {
        setActiveSlug(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prevOpen) => !prevOpen);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (headings.length === 0) {
      setActiveHeadingId('');
      return;
    }
    setActiveHeadingId(headings[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActiveHeadingId(visible[0].target.id);
        }
      },
      { rootMargin: '-76px 0px -65% 0px', threshold: 0.1 },
    );

    for (const heading of headings) {
      const el = document.getElementById(heading.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings, activePage.slug, lang]);

  const handleSelectPage = useCallback((slug: string) => {
    const target = getPage(slug);
    if (!target) return;
    setActiveSlug(slug);
    if (resourceFilter !== 'all' && target.resource !== resourceFilter) {
      setResourceFilter(target.resource === 'all' ? 'all' : target.resource);
    }
    window.history.replaceState(null, '', `#${slug}`);
    setMobileMenuOpen(false);
    setMobileTocOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [resourceFilter]);

  const handleSelectResource = (res: DocResource) => {
    setResourceFilter(res);
    setResourceMenuOpen(false);
    if (res === 'all') {
      return;
    }
    if (activePage.resource !== res) {
      const nextSlug = DEFAULT_SLUG_FOR_RESOURCE[res];
      setActiveSlug(nextSlug);
      window.history.replaceState(null, '', `#${nextSlug}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCopyPage = async () => {
    const md = pageToMarkdown(activePage, lang);
    try {
      await navigator.clipboard.writeText(md);
      setPageCopied(true);
      window.setTimeout(() => setPageCopied(false), 1800);
    } catch {
      setPageCopied(false);
    }
  };

  const toggleGroup = (key: string) => {
    setCollapsedGroups((prevCollapsed) => ({
      ...prevCollapsed,
      [key]: !prevCollapsed[key],
    }));
  };

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveHeadingId(id);
      setMobileTocOpen(false);
    }
  };

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="p-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => setResourceMenuOpen((prevOpen) => !prevOpen)}
            className="flex w-full items-center justify-between gap-2.5 rounded-xl border fd-border bg-[var(--fd-card)] px-3 py-2.5 text-left transition-colors hover:bg-[var(--fd-accent)]"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border fd-border bg-[var(--fd-primary-soft)] text-[var(--fd-primary)]">
                {resourceFilter === 'all' ? (
                  <Layers className="size-4" />
                ) : (
                  <DocIcon
                    name={
                      resourceFilter === 'merchantstalls'
                        ? 'store'
                        : resourceFilter === 'blocktalearena'
                          ? 'swords'
                          : 'network'
                    }
                    className="size-4"
                  />
                )}
              </div>
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold text-[var(--fd-foreground)]">
                  {RESOURCE_META[resourceFilter][lang]}
                </div>
                <div className="truncate text-[11px] text-[var(--fd-muted-foreground)]">
                  {lang === 'tr' ? RESOURCE_META[resourceFilter].descTr : RESOURCE_META[resourceFilter].descEn}
                </div>
              </div>
            </div>
            <ChevronDown
              className={`size-4 shrink-0 text-[var(--fd-muted-foreground)] transition-transform ${
                resourceMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {resourceMenuOpen ? (
            <div className="absolute right-0 left-0 z-40 mt-1.5 overflow-hidden rounded-xl border fd-border bg-[var(--fd-popover)] p-1 shadow-xl">
              {(['all', 'merchantstalls', 'ghostbridge', 'blocktalearena'] as DocResource[]).map((res) => {
                const isSelected = res === resourceFilter;
                return (
                  <button
                    key={res}
                    type="button"
                    onClick={() => handleSelectResource(res)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                      isSelected
                        ? 'bg-[var(--fd-primary-soft)] text-[var(--fd-primary)]'
                        : 'text-[var(--fd-foreground)] hover:bg-[var(--fd-accent)]'
                    }`}
                  >
                    {res === 'all' ? (
                      <Layers className="size-3.5 shrink-0" />
                    ) : (
                      <DocIcon
                        name={res === 'merchantstalls' ? 'store' : res === 'blocktalearena' ? 'swords' : 'network'}
                        className="size-3.5 shrink-0"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold">{RESOURCE_META[res][lang]}</div>
                      <div className="truncate text-[11px] text-[var(--fd-muted-foreground)]">
                        {lang === 'tr' ? RESOURCE_META[res].descTr : RESOURCE_META[res].descEn}
                      </div>
                    </div>
                    {isSelected ? <Check className="size-3.5 shrink-0" /> : null}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>

      <nav className="fd-sidebar-scroll flex-1 space-y-4 overflow-y-auto px-3 pb-6">
        {visibleGroups.map((group) => {
          const isCollapsed = Boolean(collapsedGroups[group.key]);
          return (
            <div key={group.key}>
              <button
                type="button"
                onClick={() => toggleGroup(group.key)}
                className="mb-1 flex w-full items-center justify-between px-2 py-1 text-xs font-semibold tracking-wide text-[var(--fd-muted-foreground)] uppercase hover:text-[var(--fd-foreground)]"
              >
                <span>{lang === 'tr' ? group.labelTr : group.labelEn}</span>
                <ChevronDown
                  className={`size-3.5 transition-transform ${isCollapsed ? '-rotate-90' : ''}`}
                />
              </button>
              {!isCollapsed ? (
                <ul className="space-y-0.5">
                  {group.slugs.map((slug) => {
                    const page = getPage(slug);
                    if (!page) return null;
                    const isActive = page.slug === activePage.slug;
                    return (
                      <li key={slug}>
                        <button
                          type="button"
                          onClick={() => handleSelectPage(slug)}
                          className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-[13px] transition-colors ${
                            isActive
                              ? 'bg-[var(--fd-primary-soft)] font-medium text-[var(--fd-primary)]'
                              : 'text-[var(--fd-muted-foreground)] hover:bg-[var(--fd-accent)] hover:text-[var(--fd-foreground)]'
                          }`}
                        >
                          <DocIcon name={page.icon} className="size-3.5 shrink-0" />
                          <span className="truncate">{page[lang].title}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>
          );
        })}
      </nav>

      <div className="border-t fd-border px-4 py-3 text-[11px] text-[var(--fd-muted-foreground)]">
        <div className="flex items-center justify-between">
          <span className="font-medium text-[var(--fd-foreground)]">BlockTale Suite</span>
          <span className="rounded border fd-border bg-[var(--fd-muted)] px-1.5 py-0.5 font-mono text-[10px]">
            1.21.11+
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--fd-background)] text-[var(--fd-foreground)]">
      <div className="nd-notebook-grid min-h-screen">
        {/* Top Sticky Header */}
        <header
          style={{ gridArea: 'header' }}
          className="sticky top-0 z-30 h-[var(--fd-header-h)] border-b fd-border bg-[var(--fd-background)]/85 backdrop-blur-md"
        >
          <div className="mx-auto flex h-full max-w-[97rem] items-center justify-between gap-3 px-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex size-9 items-center justify-center rounded-lg border fd-border bg-[var(--fd-card)] text-[var(--fd-foreground)] hover:bg-[var(--fd-accent)] lg:hidden"
                aria-label={lang === 'tr' ? 'Menüyü aç' : 'Open navigation'}
              >
                <Menu className="size-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setResourceFilter('all');
                  handleSelectPage('welcome');
                }}
                className="flex items-center gap-2.5 text-left"
              >
                <img
                  src={`${import.meta.env.BASE_URL}logo.png`}
                  alt="BlockTale Logo"
                  className="size-7 rounded-md object-contain"
                />
                <span className="font-display text-base font-bold tracking-tight text-[var(--fd-foreground)]">
                  BlockTale
                </span>
                <span className="hidden rounded-md border fd-border bg-[var(--fd-muted)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--fd-muted-foreground)] sm:inline-block">
                  Docs
                </span>
              </button>

              <div className="hidden h-5 w-px bg-[var(--fd-border)] md:block" />

              <nav className="hidden items-center gap-1 md:flex">
                {(['all', 'merchantstalls', 'ghostbridge', 'blocktalearena'] as DocResource[]).map((res) => {
                  const selected = resourceFilter === res;
                  return (
                    <button
                      key={res}
                      type="button"
                      onClick={() => handleSelectResource(res)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        selected
                          ? 'bg-[var(--fd-primary-soft)] text-[var(--fd-primary)]'
                          : 'text-[var(--fd-muted-foreground)] hover:bg-[var(--fd-accent)] hover:text-[var(--fd-foreground)]'
                      }`}
                    >
                      {RESOURCE_META[res][lang]}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex h-9 items-center gap-2 rounded-lg border fd-border bg-[var(--fd-secondary)] px-3 text-xs text-[var(--fd-muted-foreground)] transition-colors hover:border-[var(--fd-primary)]/40 hover:text-[var(--fd-foreground)]"
              >
                <Search className="size-3.5" />
                <span className="hidden sm:inline">
                  {lang === 'tr' ? 'Ara...' : 'Search...'}
                </span>
                <kbd className="hidden rounded border fd-border bg-[var(--fd-card)] px-1.5 py-0.5 text-[10px] font-medium sm:inline-block">
                  ⌘K
                </kbd>
              </button>

              <div className="inline-flex h-9 items-center rounded-lg border fd-border bg-[var(--fd-secondary)] p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`rounded-md px-2 py-1 transition-colors ${
                    lang === 'en'
                      ? 'bg-[var(--fd-card)] text-[var(--fd-foreground)] shadow-xs'
                      : 'text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('tr')}
                  className={`rounded-md px-2 py-1 transition-colors ${
                    lang === 'tr'
                      ? 'bg-[var(--fd-card)] text-[var(--fd-foreground)] shadow-xs'
                      : 'text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
                  }`}
                >
                  TR
                </button>
              </div>

              <button
                type="button"
                onClick={() => setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'))}
                className="inline-flex size-9 items-center justify-center rounded-lg border fd-border bg-[var(--fd-secondary)] text-[var(--fd-muted-foreground)] transition-colors hover:bg-[var(--fd-accent)] hover:text-[var(--fd-foreground)]"
                aria-label={lang === 'tr' ? 'Temayı değiştir' : 'Toggle theme'}
              >
                {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </button>
            </div>
          </div>
        </header>

        {/* Left Desktop Sidebar */}
        <aside
          style={{ gridArea: 'sidebar' }}
          className="sticky top-[var(--fd-header-h)] hidden h-[calc(100vh-var(--fd-header-h))] border-r fd-border bg-[var(--fd-background)] lg:block"
        >
          {renderSidebarContent()}
        </aside>

        {/* Main Documentation Article */}
        <main style={{ gridArea: 'main' }} className="min-w-0">
          {headings.length > 0 ? (
            <div className="border-b fd-border bg-[var(--fd-card)]/60 px-4 py-2.5 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileTocOpen((prevOpen) => !prevOpen)}
                className="flex w-full items-center justify-between text-xs font-medium text-[var(--fd-muted-foreground)]"
              >
                <span className="flex items-center gap-2">
                  <AlignLeft className="size-3.5" />
                  {lang === 'tr' ? 'Bu Sayfada' : 'On This Page'}
                </span>
                <ChevronDown
                  className={`size-3.5 transition-transform ${mobileTocOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileTocOpen ? (
                <ul className="mt-2 space-y-1 border-t fd-border pt-2">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <button
                        type="button"
                        onClick={() => scrollToHeading(h.id)}
                        className={`block w-full py-1 text-left text-xs ${
                          h.level === 3 ? 'pl-4' : 'pl-1'
                        } ${
                          activeHeadingId === h.id
                            ? 'font-medium text-[var(--fd-primary)]'
                            : 'text-[var(--fd-muted-foreground)]'
                        }`}
                      >
                        {h.text}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}

          <article className="mx-auto max-w-3xl px-5 py-8 md:px-10 md:py-10">
            <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[var(--fd-primary)]">
              <span>BlockTale</span>
              <span className="text-[var(--fd-muted-foreground)]">/</span>
              <span className="text-[var(--fd-muted-foreground)]">
                {RESOURCE_META[activePage.resource][lang]}
              </span>
              <span className="text-[var(--fd-muted-foreground)]">/</span>
              <span>{content.eyebrow}</span>
            </div>

            <div className="flex flex-wrap items-start justify-between gap-4">
              <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--fd-foreground)] sm:text-4xl">
                {content.title}
              </h1>
              <button
                type="button"
                onClick={handleCopyPage}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border fd-border bg-[var(--fd-card)] px-3 py-1.5 text-xs font-medium text-[var(--fd-muted-foreground)] transition-colors hover:bg-[var(--fd-accent)] hover:text-[var(--fd-foreground)]"
              >
                {pageCopied ? (
                  <>
                    <Check className="size-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      {lang === 'tr' ? 'Kopyalandı' : 'Copied'}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    <span>{lang === 'tr' ? 'Sayfayı Kopyala' : 'Copy Page'}</span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-3 text-base leading-relaxed text-[var(--fd-muted-foreground)]">
              {content.description}
            </p>

            <hr className="my-6 border-0 border-t fd-border" />

            <DocRenderer
              blocks={content.blocks}
              uiLang={lang}
              onSelectPage={handleSelectPage}
            />

            {(prev || next) ? (
              <div className="mt-12 grid grid-cols-1 gap-3 border-t fd-border pt-6 sm:grid-cols-2">
                {prev ? (
                  <button
                    type="button"
                    onClick={() => handleSelectPage(prev.slug)}
                    className="group flex flex-col items-start rounded-xl border fd-border bg-[var(--fd-card)] p-4 text-left transition-colors hover:border-[var(--fd-primary)]/40 hover:bg-[var(--fd-accent)]/60"
                  >
                    <span className="mb-1 flex items-center gap-1 text-xs text-[var(--fd-muted-foreground)]">
                      <ChevronLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
                      {lang === 'tr' ? 'Önceki' : 'Previous'}
                    </span>
                    <span className="text-sm font-semibold text-[var(--fd-foreground)] group-hover:text-[var(--fd-primary)]">
                      {prev[lang].title}
                    </span>
                  </button>
                ) : (
                  <div />
                )}

                {next ? (
                  <button
                    type="button"
                    onClick={() => handleSelectPage(next.slug)}
                    className="group flex flex-col items-end rounded-xl border fd-border bg-[var(--fd-card)] p-4 text-right transition-colors hover:border-[var(--fd-primary)]/40 hover:bg-[var(--fd-accent)]/60"
                  >
                    <span className="mb-1 flex items-center gap-1 text-xs text-[var(--fd-muted-foreground)]">
                      {lang === 'tr' ? 'Sonraki' : 'Next'}
                      <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="text-sm font-semibold text-[var(--fd-foreground)] group-hover:text-[var(--fd-primary)]">
                      {next[lang].title}
                    </span>
                  </button>
                ) : null}
              </div>
            ) : null}
          </article>
        </main>

        {/* Right Sticky Table of Contents */}
        <aside
          style={{ gridArea: 'toc' }}
          className="sticky top-[var(--fd-header-h)] hidden h-[calc(100vh-var(--fd-header-h))] overflow-y-auto px-4 py-8 lg:block"
        >
          {headings.length > 0 ? (
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[var(--fd-foreground)]">
                <AlignLeft className="size-3.5 text-[var(--fd-muted-foreground)]" />
                <span>{lang === 'tr' ? 'Bu Sayfada' : 'On This Page'}</span>
              </div>
              <ul className="space-y-1 border-l fd-border">
                {headings.map((h) => {
                  const isActive = activeHeadingId === h.id;
                  return (
                    <li key={h.id}>
                      <button
                        type="button"
                        onClick={() => scrollToHeading(h.id)}
                        className={`-ml-px block w-full border-l-2 py-1 text-left text-xs transition-colors ${
                          h.level === 3 ? 'pl-5' : 'pl-3'
                        } ${
                          isActive
                            ? 'border-[var(--fd-primary)] font-medium text-[var(--fd-primary)]'
                            : 'border-transparent text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
                        }`}
                      >
                        {h.text}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen ? (
        <div
          className="fixed inset-0 z-50 flex bg-black/55 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="flex h-full w-72 max-w-[85vw] flex-col border-r fd-border bg-[var(--fd-background)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-[var(--fd-header-h)] items-center justify-between border-b fd-border px-4">
              <div className="flex items-center gap-2">
                <img src={`${import.meta.env.BASE_URL}logo.png`} alt="BlockTale Logo" className="size-6 rounded object-contain" />
                <span className="font-display text-sm font-bold">BlockTale Docs</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-[var(--fd-muted-foreground)] hover:bg-[var(--fd-accent)]"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1">{renderSidebarContent()}</div>
          </div>
        </div>
      ) : null}

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        lang={lang}
        onSelectPage={handleSelectPage}
      />
    </div>
  );
}

export default App;
