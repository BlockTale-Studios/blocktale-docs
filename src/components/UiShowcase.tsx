import { useState } from 'react';
import { Monitor, Layers, ShieldCheck, SlidersHorizontal, Sparkles } from 'lucide-react';
import type { Lang } from '../data/types';

interface UiShowcaseProps {
  uiLang: Lang;
}

type ShowcaseTab = 'classic' | 'modern' | 'legacy';

const PACK_SCREENS = [
  { key: 'shop', labelEn: 'Buyer Shop', labelTr: 'Oyuncu Dükkanı', file: 'tex-en-shop.png' },
  { key: 'manage', labelEn: 'Manage Stall', labelTr: 'Tezgah Yönetimi', file: 'tex-en-manage.png' },
  { key: 'buy', labelEn: 'Quantity Picker', labelTr: 'Adet Seçimi', file: 'tex-en-buy.png' },
  { key: 'upgrade', labelEn: 'Tier Upgrades', labelTr: 'Seviye Yükseltme', file: 'tex-en-upgrade.png' },
  { key: 'search', labelEn: 'Global Search', labelTr: 'Global Arama', file: 'tex-en-search.png' },
  { key: 'browse', labelEn: 'Browse Directory', labelTr: 'Tezgah Listesi', file: 'tex-en-browse.png' },
];

export function UiShowcase({ uiLang }: UiShowcaseProps) {
  const [tab, setTab] = useState<ShowcaseTab>('classic');
  const [selectedPackIdx, setSelectedPackIdx] = useState(0);
  const [demoQty, setDemoQty] = useState(16);

  const base = import.meta.env.BASE_URL;
  const activeScreen = PACK_SCREENS[selectedPackIdx] ?? PACK_SCREENS[0];
  const tr = uiLang === 'tr';

  return (
    <div className="my-5 overflow-hidden rounded-2xl border fd-border bg-[var(--fd-card)] shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b fd-border bg-[var(--fd-muted)]/55 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--fd-foreground)]">
          <Sparkles className="size-4 text-[var(--fd-primary)]" />
          <span>{tr ? 'Canlı Arayüz & Paket Önizlemesi' : 'Interactive UI & Pack Showcase'}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1 rounded-lg border fd-border bg-[var(--fd-background)] p-0.5 text-xs">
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
            <span>{tr ? 'Klasik Sandık (Pack)' : 'Classic Chest UI'}</span>
          </button>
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
            <span>{tr ? 'Modern Geniş Menü' : 'Modern Wide Menu'}</span>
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

      {tab === 'classic' ? (
        <div className="grid grid-cols-1 gap-5 p-4 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border fd-border bg-[var(--fd-background)] p-3">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--fd-foreground)]">
                  {tr ? 'Oyun İçi Çekim (Paper 26.2)' : 'In-Game Capture (Paper 26.2)'}
                </span>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-500">
                  LIVE CAPTURE
                </span>
              </div>
              <div className="overflow-hidden rounded-lg border fd-border bg-black/90">
                <img
                  src={`${base}screenshots/ingame-manage-tr.png`}
                  alt="MerchantStalls In-Game Classic Chest UI"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--fd-muted-foreground)]">
              {tr
                ? 'Gerçek oyun içi görünüm: Tezgah Yönetimi sekmesi, haftalık ihale sayacı, adlandırma/teklif/bırakma butonları ve envanterden tek tıkla ürün ekleme.'
                : 'Actual in-game capture showing the Manage tab, weekly auction timer, rename/bid/give-up buttons, and 1-click bag item listing.'}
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

      {tab === 'modern' ? (
        <div className="p-4">
          <div className="mx-auto max-w-xl rounded-xl border border-white/15 bg-[#1b1c20]/95 p-4 text-zinc-100 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <div className="text-sm font-bold tracking-wide text-white">
                  {tr ? 'TEZGAHIM · SATIN AL / YÖNET' : 'MY STALL · MODERN WIDE MENU'}
                </div>
                <div className="text-[11px] text-zinc-400">
                  {tr ? 'Bakiye: 2,669 Coin  |  Raf: 9/24  |  Komisyon: %4' : 'Balance: 2,669 Coins  |  Shelf: 9/24  |  Tax: 4%'}
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[11px]">
                <span className="rounded bg-emerald-600/80 px-2 py-0.5 font-semibold text-white">
                  {tr ? '▶ Raf' : '▶ Shelf'}
                </span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-zinc-300">
                  {tr ? 'Yönet' : 'Manage'}
                </span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-zinc-300">
                  {tr ? 'Satışlar' : 'Sales'}
                </span>
              </div>
            </div>

            <div className="my-3 grid grid-cols-3 gap-2 text-xs">
              {[
                { name: 'Diamond Sword', qty: 'x1', price: '1,250 Coins', color: 'text-sky-300' },
                { name: 'Golden Apple', qty: 'x8', price: '320 Coins', color: 'text-amber-300' },
                { name: 'Elytra', qty: 'x1', price: '8,500 Coins', color: 'text-violet-300' },
              ].map((item) => (
                <div
                  key={item.name}
                  className="rounded-lg border border-white/10 bg-white/[0.05] p-2.5 text-center"
                >
                  <div className={`font-semibold ${item.color}`}>{item.name}</div>
                  <div className="mt-0.5 text-[11px] text-zinc-400">{item.qty}</div>
                  <div className="mt-1 font-mono text-[11px] text-amber-400">{item.price}</div>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-white/10 bg-black/30 p-3">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-zinc-300">
                  <SlidersHorizontal className="size-3.5 text-sky-400" />
                  {tr ? `Miktar Kaydırıcı: x${demoQty}` : `Quantity Slider: x${demoQty}`}
                </span>
                <span className="font-mono font-semibold text-emerald-400">
                  {demoQty * 40} Coins
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={64}
                value={demoQty}
                onChange={(e) => setDemoQty(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
              <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-[11px]">
                {[1, 8, 16, 32, 64].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDemoQty(preset)}
                    className={`rounded border py-1 font-medium transition-colors ${
                      demoQty === preset
                        ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                        : 'border-white/10 bg-white/[0.04] text-zinc-300 hover:bg-white/10'
                    }`}
                  >
                    {tr ? `Al: x${preset}` : `Buy x${preset}`}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setTab('classic')}
                  className="rounded border border-sky-400/30 bg-sky-500/15 py-1 font-medium text-sky-200 hover:bg-sky-500/25"
                >
                  {tr ? 'Sandık Menüsü' : 'Chest UI'}
                </button>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-[var(--fd-muted-foreground)]">
            {tr
              ? 'Minecraft 1.21.6–26.2 istemcilerinde yerli Dialog API ile modsuz geniş arayüz; eski sürüm girenler otomatik Klasik Sandık menüsüne düşer.'
              : 'Uses the native Mojang Dialog API on 1.21.6–26.2 clients with automatic fallback to Classic Chest GUI for 1.21.4–1.21.5 players.'}
          </p>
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
                ? '1.21.4 istemcileri modern 26.2 item_model bileşenini tanımadığı için mor-siyah kare hatası yaşamaz; dahili HTTP sunucusu User-Agent/ViaVersion sürümünü tespit edip otomatik MerchantStalls-pack-legacy.zip dağıtır.'
                : '1.21.4–1.21.8 clients do not support 26.2 item_model JSON schemas. MerchantStalls detects protocol version automatically and serves MerchantStalls-pack-legacy.zip using custom_model_data overrides — eliminating purple/black missing textures.'}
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
                • <strong>{tr ? '1.21.4–1.21.5:' : '1.21.4–1.21.5:'}</strong>{' '}
                {tr
                  ? 'Legacy Resource Pack + Klasik Sandık Menüsü (`VersionCompat` otomatik saptar).'
                  : 'Legacy Resource Pack + Classic Chest Menu automatically selected.'}
              </li>
              <li>
                • <strong>{tr ? '1.21.6–1.21.8:' : '1.21.6–1.21.8:'}</strong>{' '}
                {tr
                  ? 'Legacy Resource Pack + Modern Geniş Menü veya Klasik Menü seçeneği.'
                  : 'Legacy Resource Pack + Modern Wide Menu or Classic Chest switchable.'}
              </li>
              <li>
                • <strong>{tr ? '1.21.9–26.x:' : '1.21.9–26.x:'}</strong>{' '}
                {tr
                  ? 'Modern Pack + tüm özel tooltip çerçeveleri + `/stall mod` tam destek.'
                  : 'Modern Pack + custom tooltip frames + full `/stall mod` switching.'}
              </li>
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}
