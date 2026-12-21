export type Lang = 'en' | 'tr';

export type DocResource = 'all' | 'merchantstalls' | 'ghostbridge' | 'blocktalearena';

export interface GalleryItem {
  src: string;
  title: string;
  caption: string;
  badge?: string;
  pixelated?: boolean;
}

export type Block =
  | { type: 'p'; text: string }
  | { type: 'heading'; id: string; level: 2 | 3; text: string }
  | { type: 'callout'; variant: 'info' | 'warning' | 'tip' | 'danger'; title?: string; body: string[] }
  | { type: 'code'; filename?: string; lang: 'yaml' | 'java' | 'json' | 'bash' | 'text'; code: string }
  | { type: 'tabs'; items: { label: string; filename?: string; lang: 'yaml' | 'java' | 'json' | 'bash' | 'text'; code: string }[] }
  | { type: 'steps'; items: { title: string; body: string; code?: { lang: 'yaml' | 'bash' | 'json'; value: string } }[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'cards'; items: { title: string; description: string; badge?: string; targetSlug: string; icon: string }[] }
  | { type: 'list'; items: string[] }
  | { type: 'gallery'; items: GalleryItem[] }
  | { type: 'showcase' }
  | { type: 'arena-showcase' };

export interface LocalizedDocContent {
  title: string;
  description: string;
  eyebrow: string;
  blocks: Block[];
}

export interface DocPage {
  slug: string;
  resource: DocResource;
  groupKey: string;
  icon: string;
  en: LocalizedDocContent;
  tr: LocalizedDocContent;
}

export interface SidebarGroup {
  key: string;
  resource: DocResource;
  labelEn: string;
  labelTr: string;
  slugs: string[];
}
