import { DocResource, SidebarGroup } from './types';

export const RESOURCE_META: Record<DocResource, { en: string; tr: string; descEn: string; descTr: string }> = {
  all: {
    en: 'All Documentation',
    tr: 'Tüm Dokümantasyon',
    descEn: 'Complete BlockTale plugin suite & guides',
    descTr: 'Tüm BlockTale eklentileri ve kurulum rehberleri',
  },
  merchantstalls: {
    en: 'MerchantStalls',
    tr: 'MerchantStalls',
    descEn: 'Player Market Stalls & Custom UI',
    descTr: 'Oyuncu Pazar Tezgahları & Özel Menü',
  },
  ghostbridge: {
    en: 'GhostBridge',
    tr: 'GhostBridge',
    descEn: 'Multi-Server Sync & REST API',
    descTr: 'Çoklu Sunucu Senkronu & REST API',
  },
};

export const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    key: 'getting-started',
    resource: 'all',
    labelEn: 'Getting Started',
    labelTr: 'Başlangıç',
    slugs: ['welcome', 'faq'],
  },
  {
    key: 'merchantstalls',
    resource: 'merchantstalls',
    labelEn: 'MerchantStalls',
    labelTr: 'MerchantStalls',
    slugs: [
      'ms-overview',
      'ms-install',
      'ms-commands',
      'ms-config',
      'ms-menus',
      'ms-resource-pack',
      'ms-messages',
    ],
  },
  {
    key: 'ghostbridge',
    resource: 'ghostbridge',
    labelEn: 'GhostBridge',
    labelTr: 'GhostBridge',
    slugs: ['gb-overview', 'gb-install', 'gb-config', 'gb-api'],
  },
];
