import type { Block, DocPage, DocResource, Lang, SidebarGroup } from './types';
import { SIDEBAR_GROUPS } from './sidebar';
import { GETTING_STARTED_DOCS } from './gettingStarted';
import { MERCHANT_STALLS_DOCS } from './merchantStallsDocs';
import { GHOST_BRIDGE_DOCS } from './ghostBridgeDocs';
import { BLOCK_TALE_ARENA_DOCS } from './blockTaleArenaDocs';

export const ALL_PAGES: DocPage[] = [
  ...GETTING_STARTED_DOCS,
  ...MERCHANT_STALLS_DOCS,
  ...GHOST_BRIDGE_DOCS,
  ...BLOCK_TALE_ARENA_DOCS,
];

const PAGE_MAP = new Map<string, DocPage>(ALL_PAGES.map((p) => [p.slug, p]));

export function getPage(slug: string): DocPage | undefined {
  return PAGE_MAP.get(slug);
}

export function getVisibleGroups(resource: DocResource): SidebarGroup[] {
  if (resource === 'all') {
    return SIDEBAR_GROUPS;
  }
  return SIDEBAR_GROUPS.filter((group) => group.resource === resource);
}

export function getOrderedSlugs(resource: DocResource = 'all'): string[] {
  return getVisibleGroups(resource).flatMap((group) => group.slugs);
}

export function getAdjacentPages(
  slug: string,
  resource: DocResource = 'all',
): { prev?: DocPage; next?: DocPage } {
  let ordered = getOrderedSlugs(resource);
  let idx = ordered.indexOf(slug);
  if (idx === -1) {
    ordered = getOrderedSlugs('all');
    idx = ordered.indexOf(slug);
  }
  if (idx === -1) {
    return {};
  }
  const prevSlug = idx > 0 ? ordered[idx - 1] : undefined;
  const nextSlug = idx < ordered.length - 1 ? ordered[idx + 1] : undefined;
  return {
    prev: prevSlug ? PAGE_MAP.get(prevSlug) : undefined,
    next: nextSlug ? PAGE_MAP.get(nextSlug) : undefined,
  };
}

export interface TocHeading {
  id: string;
  level: 2 | 3;
  text: string;
}

export function collectHeadings(blocks: Block[]): TocHeading[] {
  const headings: TocHeading[] = [];
  for (const block of blocks) {
    if (block.type === 'heading') {
      headings.push({ id: block.id, level: block.level, text: block.text });
    }
  }
  return headings;
}

export function pageToMarkdown(page: DocPage, lang: Lang): string {
  const content = page[lang];
  const lines: string[] = [
    `# ${content.title}`,
    '',
    content.description,
    '',
  ];

  for (const block of content.blocks) {
    switch (block.type) {
      case 'p':
        lines.push(block.text, '');
        break;
      case 'heading':
        lines.push(`${block.level === 2 ? '##' : '###'} ${block.text}`, '');
        break;
      case 'callout': {
        const tag = block.variant.toUpperCase();
        lines.push(`> [!${tag}]${block.title ? ` ${block.title}` : ''}`);
        for (const item of block.body) {
          lines.push(`> ${item}`);
        }
        lines.push('');
        break;
      }
      case 'code':
        if (block.filename) {
          lines.push(`**${block.filename}**`);
        }
        lines.push(`\`\`\`${block.lang}`, block.code, '```', '');
        break;
      case 'tabs':
        for (const tab of block.items) {
          lines.push(`#### ${tab.label}${tab.filename ? ` (${tab.filename})` : ''}`);
          lines.push(`\`\`\`${tab.lang}`, tab.code, '```', '');
        }
        break;
      case 'steps':
        block.items.forEach((step, idx) => {
          lines.push(`${idx + 1}. **${step.title}** — ${step.body}`);
          if (step.code) {
            lines.push(`   \`\`\`${step.code.lang}`, step.code.value, '   ```');
          }
        });
        lines.push('');
        break;
      case 'table':
        lines.push(`| ${block.headers.join(' | ')} |`);
        lines.push(`| ${block.headers.map(() => '---').join(' | ')} |`);
        for (const row of block.rows) {
          lines.push(`| ${row.join(' | ')} |`);
        }
        lines.push('');
        break;
      case 'cards':
        for (const card of block.items) {
          lines.push(`- **${card.title}** (\`${card.targetSlug}\`): ${card.description}`);
        }
        lines.push('');
        break;
      case 'list':
        for (const item of block.items) {
          lines.push(`- ${item}`);
        }
        lines.push('');
        break;
      case 'gallery':
        for (const item of block.items) {
          lines.push(`![${item.title}](${item.src}) — ${item.caption}`);
        }
        lines.push('');
        break;
      case 'showcase':
        lines.push('*[Interactive UI & Resource Pack Showcase]*', '');
        break;
      case 'arena-showcase':
        lines.push('*[Interactive BlockTaleArena In-Game Showcase]*', '');
        break;
    }
  }

  return lines.join('\n').trim();
}

function extractBlockSearchText(blocks: Block[]): string {
  const parts: string[] = [];
  for (const block of blocks) {
    switch (block.type) {
      case 'p':
        parts.push(block.text);
        break;
      case 'heading':
        parts.push(block.text);
        break;
      case 'callout':
        if (block.title) parts.push(block.title);
        parts.push(...block.body);
        break;
      case 'code':
        if (block.filename) parts.push(block.filename);
        parts.push(block.code);
        break;
      case 'tabs':
        for (const tab of block.items) {
          parts.push(tab.label, tab.filename ?? '', tab.code);
        }
        break;
      case 'steps':
        for (const step of block.items) {
          parts.push(step.title, step.body, step.code?.value ?? '');
        }
        break;
      case 'table':
        parts.push(...block.headers);
        for (const row of block.rows) {
          parts.push(...row);
        }
        break;
      case 'cards':
        for (const card of block.items) {
          parts.push(card.title, card.description);
        }
        break;
      case 'list':
        parts.push(...block.items);
        break;
      case 'gallery':
        for (const item of block.items) {
          parts.push(item.title, item.caption);
        }
        break;
      case 'showcase':
        parts.push('Classic Chest UI Modern Wide Menu Dialog 1.21.4 Legacy Resource Pack');
        break;
      case 'arena-showcase':
        parts.push('BlockTaleArena RPG Hub 3D Classes Mender Mage Warrior Ranger Own Gear ELO Ranks Silver Gold Platinum Diamond Crimson Master Grandmaster Split VS Bossbar Victory 1.21.4 Chest UI');
        break;
    }
  }
  return parts.join(' ');
}

function stripMarkdown(input: string): string {
  return input
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
}

export interface SearchHit {
  page: DocPage;
  snippet: string;
  matchedSection?: string;
}

export function searchPages(query: string, lang: Lang): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return ALL_PAGES.slice(0, 8).map((page) => ({
      page,
      snippet: stripMarkdown(page[lang].description),
    }));
  }

  const scored: { score: number; hit: SearchHit }[] = [];

  for (const page of ALL_PAGES) {
    const content = page[lang];
    const otherLang: Lang = lang === 'tr' ? 'en' : 'tr';
    const altContent = page[otherLang];

    let score = 0;
    if (content.title.toLowerCase().includes(q)) score += 10;
    if (content.description.toLowerCase().includes(q)) score += 6;
    if (page.slug.toLowerCase().includes(q)) score += 4;
    if (altContent.title.toLowerCase().includes(q)) score += 3;

    let matchedSection: string | undefined;
    for (const block of content.blocks) {
      if (block.type === 'heading' && block.text.toLowerCase().includes(q)) {
        score += 5;
        matchedSection ??= block.text;
      }
    }

    const bodyText = stripMarkdown(extractBlockSearchText(content.blocks));
    const bodyLower = bodyText.toLowerCase();
    const matchIdx = bodyLower.indexOf(q);
    if (matchIdx !== -1) {
      score += 2;
    }

    if (score > 0) {
      let snippet = stripMarkdown(content.description);
      if (matchIdx !== -1) {
        const start = Math.max(0, matchIdx - 42);
        const end = Math.min(bodyText.length, matchIdx + q.length + 78);
        const raw = bodyText.slice(start, end).replace(/\s+/g, ' ').trim();
        snippet = `${start > 0 ? '...' : ''}${raw}${end < bodyText.length ? '...' : ''}`;
      }
      scored.push({
        score,
        hit: { page, snippet, matchedSection },
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 12).map((entry) => entry.hit);
}
