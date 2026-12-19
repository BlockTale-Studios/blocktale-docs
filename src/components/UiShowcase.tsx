import { useState } from 'react';
import { Monitor, Layers, ShieldCheck, Sparkles, Play, Image as ImageIcon } from 'lucide-react';
import type { Lang } from '../data/types';

interface UiShowcaseProps {
  uiLang: Lang;
}

type ShowcaseTab = 'modern' | 'classic' | 'legacy';

const PACK_SCREENS = [
  { key: 'shop', labelEn: 'Buyer Shop', labelTr: 'Oyuncu Dükkanı', file: 'tex-en-shop.png' },
  { key: 'manage', labelEn: 'Manage Stall', labelTr: 'Tezgah Yönetimi', file: 'tex-en-manage.png' },
  { key: 'buy', labelEn: 'Quantity Picker', labelTr: 'Adet Seçimi', file: 'tex-en-buy.png' },
  { key: 'upgrade', labelEn: 'Tier Upgrades', labelTr: 'Seviye Yükseltme', file: 'tex-en-upgrade.png' },
  { key: 'search', labelEn: 'Global Search', labelTr: 'Global Arama', file: 'tex-en-search.png' },
  { key: 'browse', labelEn: 'Browse Directory', labelTr: 'Tezgah Listesi', file: 'tex-en-browse.png' },
];

export function UiShowcase({ uiLang }: UiShowcaseProps) {
  const [tab, setTab] = useState<ShowcaseTab>('modern');
  const [selectedPackIdx, setSelectedPackIdx] = useState(0);
  const [modernAnimated, setModernAnimated] = useState(true);

  const base = import.meta.env.BASE_URL;
  const activeScreen = PACK_SCREENS[selectedPackIdx] ?? PACK_SCREENS[0];
  const tr = uiLang === 'tr';

  return (
    <div className="my-5 overflow-hidden rounded-2xl border fd-border bg-[var(--fd-card)] shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b fd-border bg-[var(--fd-muted)]/55 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--fd-foreground)]">
          <Sparkles className="size-4 text-[var(--fd-primary)]" />
          <span>{tr ? 'Arayüz & Kaynak Paketi Önizlemesi' : 'UI & Resource Pack Showcase'}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1 rounded-lg border fd-border bg-[var(--fd-background)] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setTab('modern')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors ${
              tab === 'modern'
                ? 'bg-[var(--fd-primary)] text-white'
                : 'text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
            }`}
          >
            <Monitor className="size-3.5" />
            <span>{tr ? 'Modern RPG Dialog UI' : 'Modern RPG Dialog UI'}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('classic')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors ${
              tab === 'classic'
                ? 'bg-[var(--fd-primary)] text-white'
                : 'text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
            }`}
          >
            <Layers className="size-3.5" />
            <span>{tr ? 'Normal Menü (Klasik)' : 'Normal Menu (Classic)'}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('legacy')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors ${
              tab === 'legacy'
                ? 'bg-[var(--fd-primary)] text-white'
                : 'text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
            }`}
          >
            <ShieldCheck className="size-3.5" />
            <span>1.21.4 Legacy Pack</span>
          </button>
        </div>
      </div>

      {tab === 'modern' ? (
        <div className="p-4">
          <div className="rounded-xl border fd-border bg-[var(--fd-background)] p-3">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[var(--fd-foreground)]">
                  {tr
                    ? 'Birleşik 450px PNG Pencere Sistemi — Pazar Merkezi & Tezgah Postası'
                    : 'Unified 450px RPG Dialog Canvas — Market Hub & Stall Mailbox'}
                </span>
                <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-400">
                  {modernAnimated ? (tr ? 'CANLI ANİMASYON' : 'LIVE ANIMATION') : '450px PNG CANVAS'}
                </span>
              </div>

              <div className="inline-flex items-center gap-1 rounded-lg border fd-border bg-[var(--fd-muted)]/40 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setModernAnimated(true)}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium transition-colors ${
                    modernAnimated
                      ? 'bg-[var(--fd-primary)] text-white'
                      : 'text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
                  }`}
                >
                  <Play className="size-3" />
                  <span>{tr ? 'Animasyonlu' : 'Animated'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModernAnimated(false)}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium transition-colors ${
                    !modernAnimated
                      ? 'bg-[var(--fd-primary)] text-white'
                      : 'text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
                  }`}
                >
                  <ImageIcon className="size-3" />
                  <span>{tr ? 'Statik PNG' : 'Static PNG'}</span>
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border fd-border bg-[#14161a]">
              <img
                src={`${base}screenshots/${modernAnimated ? 'modern-dialog-animated.gif' : 'modern-dialog-unified.png'}`}
                alt={tr ? 'MerchantStalls Modern RPG Dialog UI' : 'MerchantStalls Modern RPG Dialog UI'}
                className="h-auto w-full object-contain"
                style={{ imageRendering: 'pixelated' }}
              />
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 text-xs">
              <div className="rounded-lg border fd-border bg-[var(--fd-muted)]/25 p-2.5">
                <div className="font-semibold text-[var(--fd-foreground)]">
                  {tr ? 'Boşluksuz Tek Çerçeve' : 'Seamless Unified Window'}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--fd-muted-foreground)]">
                  {tr
                    ? 'Üst sekmeler, coin kasası, bilgi panelleri, ikili kart ızgarası ve alt çubuk 0px boşlukla tek pencere olarak birleşir.'
                    : 'Header tabs, coin vault, summary banners, dual cards, and footer merge with zero vertical gaps.'}
                </p>
              </div>
              <div className="rounded-lg border fd-border bg-[var(--fd-muted)]/25 p-2.5">
                <div className="font-semibold text-[var(--fd-foreground)]">
                  {tr ? 'İstemci Taraflı Akıcı Animasyon' : 'Zero-Flicker Sprite Animations'}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--fd-muted-foreground)]">
                  {tr
                    ? 'Dönen altın coin, dalgalanan tente ve mühürlü posta animasyonları doğrudan istemcide akıcı çalışır; imleç sıçraması yaşanmaz.'
                    : 'Spinning coin, waving awning stall, and wax-sealed mail animate smoothly client-side without menu reopen flicker.'}
                </p>
              </div>
              <div className="rounded-lg border fd-border bg-[var(--fd-muted)]/25 p-2.5">
                <div className="font-semibold text-[var(--fd-foreground)]">
                  {tr ? 'Tek Tıkla Normal Menü Geçişi' : '1-Click Normal Menu Toggle'}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--fd-muted-foreground)]">
                  {tr
                    ? '1.21.6–26.x oyuncular dilerse pencere içinden Klasik Normal Menüye geçebilir; 1.21.4–1.21.5 istemciler otomatik düşer.'
                    : '1.21.6–26.x players can toggle to the Normal Chest Menu anytime; 1.21.4–1.21.5 falls back automatically.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'classic' ? (
        <div className="grid grid-cols-1 gap-5 p-4 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border fd-border bg-[var(--fd-background)] p-3">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--fd-foreground)]">
                  {tr ? 'Oyun İçi Çekim — Normal Menü' : 'In-Game Capture — Normal Menu'}
                </span>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-500">
                  LIVE CAPTURE
                </span>
              </div>
              <div className="overflow-hidden rounded-lg border fd-border bg-black/90">
                <img
                  src={`${base}screenshots/ingame-manage-tr.png`}
                  alt="MerchantStalls In-Game Normal Menu"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--fd-muted-foreground)]">
              {tr
                ? 'Klasik Normal Menü görünümü: Tezgah Yönetimi sekmesi, haftalık ihale sayacı, adlandırma/teklif/bırakma butonları ve envanterden tek tıkla ürün ekleme.'
                : 'Classic Normal Menu capture showing the Manage tab, weekly auction timer, rename/bid/give-up buttons, and 1-click bag item listing.'}
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-xl border fd-border bg-[var(--fd-background)] p-3">
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--fd-foreground)]">
                  {tr ? 'Paket Ekran Şablonları' : 'Resource Pack Screen Templates'}
                </span>
                <span className="rounded bg-[var(--fd-primary-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--fd-primary)]">
                  merchantstalls:*
                </span>
              </div>
              <div className="mb-2.5 flex flex-wrap gap-1">
                {PACK_SCREENS.map((scr, idx) => (
                  <button
                    key={scr.key}
                    type="button"
                    onClick={() => setSelectedPackIdx(idx)}
                    className={`rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                      idx === selectedPackIdx
                        ? 'border-[var(--fd-primary)] bg-[var(--fd-primary-soft)] text-[var(--fd-primary)]'
                        : 'fd-border text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
                    }`}
                  >
                    {tr ? scr.labelTr : scr.labelEn}
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-center rounded-lg border fd-border bg-[#161618] p-4">
                <img
                  src={`${base}screenshots/${activeScreen.file}`}
                  alt={tr ? activeScreen.labelTr : activeScreen.labelEn}
                  className="max-h-56 w-auto"
                  style={{ imageRendering: 'pixelated' }}
                />
              </div>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--fd-muted-foreground)]">
              {tr
                ? 'Tüm PNG arayüz dokuları plugins/MerchantStalls/resource-packs/ içine otomatik çıkarılır; dilediğiniz gibi düzenleyebilir veya Nexo’ya aktarabilirsiniz.'
                : 'Every pixel-art GUI sheet exports cleanly into plugins/MerchantStalls/resource-packs/ for effortless editing or Nexo merging.'}
            </p>
          </div>
        </div>
      ) : null}

      {tab === 'legacy' ? (
        <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2">
          <div className="rounded-xl border fd-border bg-[var(--fd-background)] p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold text-[var(--fd-foreground)]">
                1.21.4 – 1.21.8 (Legacy Pack)
              </span>
              <span className="rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-500">
                custom_model_data
              </span>
            </div>
            <p className="mb-3 text-xs leading-relaxed text-[var(--fd-muted-foreground)]">
              {tr
                ? '1.21.4 istemcileri modern 26.2 item_model bileşenini tanımadığı için mor-siyah kare hatası yaşamaz; dahili HTTP sunucusu sürümü tespit edip otomatik MerchantStalls-pack-legacy.zip dağıtır.'
                : '1.21.4–1.21.8 clients do not support 26.2 item_model JSON schemas. MerchantStalls detects protocol version automatically and serves MerchantStalls-pack-legacy.zip using custom_model_data overrides.'}
            </p>
            <div className="flex items-center gap-3 rounded-lg border fd-border bg-[#161618] p-3">
              <img
                src={`${base}screenshots/tex-coin.png`}
                alt="Custom Coin Sprite"
                className="size-10 shrink-0"
                style={{ imageRendering: 'pixelated' }}
              />
              <div className="text-xs text-zinc-300">
                <div className="font-semibold text-white">
                  {tr ? 'Akıllı Sürüm Yönlendirmesi' : 'Automatic Version Routing'}
                </div>
                <div className="text-[11px] text-zinc-400">
                  1.21.9–26.x → <code>/pack-modern.zip</code>
                  <br />
                  1.21.4–1.21.8 → <code>/pack-legacy.zip</code>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border fd-border bg-[var(--fd-background)] p-4">
            <div className="mb-2 text-xs font-bold text-[var(--fd-foreground)]">
              {tr ? 'Otomatik Düşüş Mekanizması' : 'Graceful Client Fallback'}
            </div>
            <ul className="space-y-2 text-xs leading-relaxed text-[var(--fd-muted-foreground)]">
              <li>
                • <strong>1.21.4–1.21.5:</strong>{' '}
                {tr
                  ? 'Legacy Resource Pack + Normal Menü otomatik olarak seçilir.'
                  : 'Legacy Resource Pack + Normal Menu automatically selected.'}
              </li>
              <li>
                • <strong>1.21.6–1.21.8:</strong>{' '}
                {tr
                  ? 'Modern Dialog PNG Canvas (fallback ikonlarla) veya Normal Menü seçeneği.'
                  : 'Modern Dialog PNG Canvas (with fallback glyphs) or Normal Menu switchable.'}
              </li>
              <li>
                • <strong>1.21.9–26.x:</strong>{' '}
                {tr
                  ? 'Canlı animasyonlu PNG RPG pencere arayüzü, gerçek eşya sprite’ları ve özel tooltip çerçeveleri.'
                  : 'Live animated PNG RPG window UI, inline item sprites, and custom tooltip frames.'}
              </li>
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}
