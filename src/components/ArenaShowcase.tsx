import { useState } from 'react';
import { Swords, Trophy, Users, ShieldCheck, Layers, Play, Image as ImageIcon } from 'lucide-react';
import type { Lang } from '../data/types';

interface ArenaShowcaseProps {
  uiLang: Lang;
}

type ArenaTab = 'hub' | 'classes' | 'ranks' | 'match' | 'legacy';

const ARENA_CLASSES = [
  {
    key: 'mender',
    nameEn: 'Mender',
    nameTr: 'Mender (Şifacı)',
    subEn: 'Holy Paladin · 24 HP',
    subTr: 'Kutsal Paladin · 24 HP',
    ability: 'Healing Pulse (12s)',
    speed: '105%',
    armor: 'Iron/Dia P3',
    file: 'arena-class-mender.png',
  },
  {
    key: 'mage',
    nameEn: 'Mage',
    nameTr: 'Mage (Büyücü)',
    subEn: 'Arcane Warlock · 20 HP',
    subTr: 'Arkana Büyücüsü · 20 HP',
    ability: 'Arcane Bolt (6s)',
    speed: '110%',
    armor: 'Arcane Leather',
    file: 'arena-class-mage.png',
  },
  {
    key: 'warrior',
    nameEn: 'Warrior',
    nameTr: 'Warrior (Savaşçı)',
    subEn: 'Molten Berserker · 22 HP',
    subTr: 'Alevli Savaşçı · 22 HP',
    ability: 'Heroic Leap (9s)',
    speed: '105%',
    armor: 'Netherite/Dia',
    file: 'arena-class-warrior.png',
  },
  {
    key: 'ranger',
    nameEn: 'Ranger',
    nameTr: 'Ranger (Nişancı)',
    subEn: 'Woodland Sniper · 20 HP',
    subTr: 'Orman Nişancısı · 20 HP',
    ability: 'Power III Bow',
    speed: '115%',
    armor: 'Chain/Dia',
    file: 'arena-class-ranger.png',
  },
  {
    key: 'owngear',
    nameEn: 'Own Gear',
    nameTr: 'Kendi Ekipmanın',
    subEn: 'Current Inventory · 20 HP',
    subTr: 'Mevcut Envanter · 20 HP',
    ability: 'Custom Items',
    speed: '100%',
    armor: 'Own Armor',
    file: 'arena-class-owngear.png',
  },
];

const ARENA_RANKS = [
  { key: 'silver', labelEn: 'Silver (950–1099)', labelTr: 'Gümüş (950–1099)', file: 'arena-rank-silver.png' },
  { key: 'gold', labelEn: 'Gold (1100–1299)', labelTr: 'Altın (1100–1299)', file: 'arena-rank-gold.png' },
  { key: 'platinum', labelEn: 'Platinum (1300–1499)', labelTr: 'Platin (1300–1499)', file: 'arena-rank-platinum.png' },
  { key: 'diamond', labelEn: 'Diamond (1500–1699)', labelTr: 'Elmas (1500–1699)', file: 'arena-rank-diamond.png' },
  { key: 'crimson', labelEn: 'Crimson (1700–1899)', labelTr: 'Kızıl (1700–1899)', file: 'arena-rank-crimson.png' },
  { key: 'master', labelEn: 'Master (1900–2099)', labelTr: 'Usta (1900–2099)', file: 'arena-rank-master.png' },
  { key: 'gm', labelEn: 'Grandmaster (2100+)', labelTr: 'Büyük Usta (2100+)', file: 'arena-rank-gm.png' },
];

const MATCH_STEPS = [
  { key: 'queue', labelEn: 'Queue Timer', labelTr: 'Sıra Sayacı', file: 'arena-queue.png' },
  { key: 'vs', labelEn: 'Split VS Intro', labelTr: 'VS Karşılaşması', file: 'arena-vs.png' },
  { key: 'bossbar', labelEn: 'Bossbar & Skill', labelTr: 'Bossbar & Yetenek', file: 'arena-bossbar.png' },
  { key: 'combat', labelEn: 'Live PvP Duel', labelTr: 'Canlı Düello', file: 'arena-combat.png' },
  { key: 'victory', labelEn: 'Victory & ELO', labelTr: 'Zafer & ELO', file: 'arena-victory.png' },
];

export function ArenaShowcase({ uiLang }: ArenaShowcaseProps) {
  const [tab, setTab] = useState<ArenaTab>('hub');
  const [hubAnimated, setHubAnimated] = useState(true);
  const [classIdx, setClassIdx] = useState(-1); // -1 = animated GIF reel
  const [rankIdx, setRankIdx] = useState(-1); // -1 = animated GIF reel
  const [matchIdx, setMatchIdx] = useState(-1); // -1 = animated GIF reel

  const base = import.meta.env.BASE_URL;
  const tr = uiLang === 'tr';

  const activeClass = classIdx >= 0 ? (ARENA_CLASSES[classIdx] ?? ARENA_CLASSES[0]) : null;
  const activeRank = rankIdx >= 0 ? (ARENA_RANKS[rankIdx] ?? ARENA_RANKS[0]) : null;
  const activeMatch = matchIdx >= 0 ? (MATCH_STEPS[matchIdx] ?? MATCH_STEPS[0]) : null;

  return (
    <div className="my-5 overflow-hidden rounded-2xl border fd-border bg-[var(--fd-card)] shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b fd-border bg-[var(--fd-muted)]/55 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--fd-foreground)]">
          <Swords className="size-4 text-[var(--fd-primary)]" />
          <span>{tr ? 'Gerçek Oyun İçi Arayüz & Düello Vitrini' : 'Live In-Game UI & Duel Showcase'}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1 rounded-lg border fd-border bg-[var(--fd-background)] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setTab('hub')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors ${
              tab === 'hub'
                ? 'bg-[var(--fd-primary)] text-white'
                : 'text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
            }`}
          >
            <Layers className="size-3.5" />
            <span>{tr ? 'Arena Hub' : 'Arena Hub'}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('classes')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors ${
              tab === 'classes'
                ? 'bg-[var(--fd-primary)] text-white'
                : 'text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
            }`}
          >
            <Users className="size-3.5" />
            <span>{tr ? 'Sınıflar (.bbmodel)' : 'Classes (.bbmodel)'}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('ranks')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors ${
              tab === 'ranks'
                ? 'bg-[var(--fd-primary)] text-white'
                : 'text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
            }`}
          >
            <Trophy className="size-3.5" />
            <span>{tr ? 'ELO Ligleri' : 'ELO Ranks'}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('match')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors ${
              tab === 'match'
                ? 'bg-[var(--fd-primary)] text-white'
                : 'text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
            }`}
          >
            <Swords className="size-3.5" />
            <span>{tr ? 'VS & Düello Akışı' : 'VS & Match Flow'}</span>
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
            <span>1.21.4 ↔ 26.2</span>
          </button>
        </div>
      </div>

      {tab === 'hub' ? (
        <div className="p-4">
          <div className="rounded-xl border fd-border bg-[var(--fd-background)] p-3">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[var(--fd-foreground)]">
                  {tr
                    ? 'ARENA · RANKED 1V1 Hub — Canlı #1 Şampiyon & Sıralama Sekmeleri'
                    : 'ARENA · RANKED 1V1 Hub — Live Champion Stage & Sortable Rankings'}
                </span>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-500">
                  {hubAnimated ? (tr ? 'OYUN İÇİ GIF' : 'IN-GAME GIF') : 'IN-GAME 1080P'}
                </span>
              </div>
              <div className="inline-flex items-center gap-1 rounded-lg border fd-border bg-[var(--fd-muted)]/40 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setHubAnimated(true)}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium transition-colors ${
                    hubAnimated
                      ? 'bg-[var(--fd-primary)] text-white'
                      : 'text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
                  }`}
                >
                  <Play className="size-3" />
                  <span>{tr ? 'Animasyonlu' : 'Animated'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHubAnimated(false)}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium transition-colors ${
                    !hubAnimated
                      ? 'bg-[var(--fd-primary)] text-white'
                      : 'text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
                  }`}
                >
                  <ImageIcon className="size-3" />
                  <span>{tr ? 'Statik PNG' : 'Static PNG'}</span>
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border fd-border bg-[#0d1016]">
              <img
                src={`${base}screenshots/${hubAnimated ? 'arena-hub.gif' : 'arena-hub.png'}`}
                alt="BlockTaleArena Ranked 1v1 Hub"
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-3">
              <div className="rounded-lg border fd-border bg-[var(--fd-muted)]/25 p-2.5">
                <div className="font-semibold text-[var(--fd-foreground)]">
                  {tr ? 'Canlı #1 Şampiyon Sahnesi' : 'Live #1 Arena Champion Stage'}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--fd-muted-foreground)]">
                  {tr
                    ? 'Sol perde sahnesinde sıralama 1. oyuncusunun kendi Minecraft skini canlı olarak nefes alıp hareket eder.'
                    : 'Inside the crimson theater curtain, the #1 ranked player skin renders live in full body with subtle idle motion.'}
                </p>
              </div>
              <div className="rounded-lg border fd-border bg-[var(--fd-muted)]/25 p-2.5">
                <div className="font-semibold text-[var(--fd-foreground)]">
                  {tr ? '4 Sekmeli Sıralama & Sınıf Filtresi' : '4-Tab Rankings & Class Filter'}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--fd-muted-foreground)]">
                  {tr
                    ? 'RATING, WINS, WIN % ve STREAK sekmeleri + ALL CLASSES sınıf filtresiyle her oyuncunun profiline tek tıkla bakın.'
                    : 'Switch cleanly across RATING, WINS, WIN %, and STREAK tabs or filter by class; click any row to inspect records.'}
                </p>
              </div>
              <div className="rounded-lg border fd-border bg-[var(--fd-muted)]/25 p-2.5">
                <div className="font-semibold text-[var(--fd-foreground)]">
                  {tr ? 'Tek Tık Kuyruk, ELO & Klasik Mod' : 'Queue Timer, ELO & Classic Toggle'}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--fd-muted-foreground)]">
                  {tr
                    ? 'Kişisel özet (Rating, Peak, Win Rate, Recent Match), ELO Ligleri, Klasik Menü ve canlı sayaçlı Matchmaking butonu tek ekranda.'
                    : 'Personal season stats, Recent Match summary, ELO Ranks shortcut, Classic Menu toggle, and live timed matchmaking queue.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'classes' ? (
        <div className="p-4">
          <div className="rounded-xl border fd-border bg-[var(--fd-background)] p-3">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--fd-foreground)]">
                {activeClass
                  ? `${tr ? activeClass.nameTr : activeClass.nameEn} — ${tr ? activeClass.subTr : activeClass.subEn}`
                  : tr
                    ? '5 Özel Sınıf & Sahne Efekti (Mender, Mage, Warrior, Ranger, Own Gear)'
                    : '5 Custom Classes & Stage VFX (Mender, Mage, Warrior, Ranger, Own Gear)'}
              </span>
              <span className="rounded bg-violet-500/15 px-2 py-0.5 text-[10px] font-semibold text-violet-400">
                .bbmodel + Shader VFX
              </span>
            </div>

            <div className="mb-3 flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setClassIdx(-1)}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  classIdx === -1
                    ? 'border-[var(--fd-primary)] bg-[var(--fd-primary-soft)] text-[var(--fd-primary)]'
                    : 'fd-border text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
                }`}
              >
                <Play className="size-3" />
                <span>{tr ? 'Canlı Vitrin (GIF)' : 'All Classes Reel (GIF)'}</span>
              </button>
              {ARENA_CLASSES.map((cls, idx) => (
                <button
                  key={cls.key}
                  type="button"
                  onClick={() => setClassIdx(idx)}
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    classIdx === idx
                      ? 'border-[var(--fd-primary)] bg-[var(--fd-primary-soft)] text-[var(--fd-primary)]'
                      : 'fd-border text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
                  }`}
                >
                  {tr ? cls.nameTr : cls.nameEn}
                </button>
              ))}
            </div>

            <div className="overflow-hidden rounded-lg border fd-border bg-[#0d1016]">
              <img
                src={`${base}screenshots/${activeClass ? activeClass.file : 'arena-classes.gif'}`}
                alt={activeClass ? activeClass.nameEn : 'Arena Classes Showcase'}
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3 text-xs">
              <div className="rounded-lg border fd-border bg-[var(--fd-muted)]/25 p-2.5">
                <div className="font-semibold text-[var(--fd-foreground)]">
                  {activeClass ? (tr ? 'Özel Yetenek & Zırh' : 'Signature Ability & Armor') : tr ? 'Sınıfa Özel Hareketler' : 'Unique Animations Per Class'}
                </div>
                <p className="mt-1 text-[11px] text-[var(--fd-muted-foreground)]">
                  {activeClass
                    ? `${activeClass.ability} · Speed ${activeClass.speed} · ${activeClass.armor}`
                    : tr
                      ? 'Mender şifa aurası, Mage dönen büyü rünleri, Warrior lav dalgaları, Ranger ok hedefi ve Own Gear özel animasyonla sergilenir.'
                      : 'Mender radiance glow, Mage arcane rings, Warrior molten smash rings, Ranger forest aim, and Own Gear knight pose.'}
                </p>
              </div>
              <div className="rounded-lg border fd-border bg-[var(--fd-muted)]/25 p-2.5">
                <div className="font-semibold text-[var(--fd-foreground)]">
                  {tr ? 'Stat Barları & Class Mastery' : 'Stat Bars & Class Mastery'}
                </div>
                <p className="mt-1 text-[11px] text-[var(--fd-muted-foreground)]">
                  {tr
                    ? 'Saldırı/Savunma/Hız barları, sınıf #1 ustalık lideri, kişisel sınıf ELO’su ve doğrudan EQUIP CLASS / QUEUE NOW butonları.'
                    : 'Displays OFFENSE/DEFENSE/MOBILITY bars, #1 Class Master, personal Class ELO, and instant EQUIP CLASS / QUEUE NOW actions.'}
                </p>
              </div>
              <div className="rounded-lg border fd-border bg-[var(--fd-muted)]/25 p-2.5">
                <div className="font-semibold text-[var(--fd-foreground)]">
                  {tr ? '`classes.yml` ile Düzenlenebilir' : '100% Editable in `classes.yml`'}
                </div>
                <p className="mt-1 text-[11px] text-[var(--fd-muted-foreground)]">
                  {tr
                    ? 'İsim, açıklama, max can, hız, zırh etiketi ve bekleme sürelerini YAML’den değiştirip `/arena reload` ile yenileyin.'
                    : 'Customize titles, descriptions, health, walk speed, gear labels, and cooldowns live via `classes.yml`.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {tab === 'ranks' ? (
        <div className="p-4">
          <div className="rounded-xl border fd-border bg-[var(--fd-background)] p-3">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--fd-foreground)]">
                {activeRank
                  ? `${tr ? activeRank.labelTr : activeRank.labelEn} — ${tr ? '3D Lig Arması & Ödül Detayları' : '3D Tier Crest & Progression Perks'}`
                  : tr
                    ? '8 Kademeli ELO Lig Merdiveni (Bronze → Grandmaster)'
                    : '8-Tier ELO Competitive Ladder (Bronze → Grandmaster)'}
              </span>
              <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-400">
                ranks.yml
              </span>
            </div>

            <div className="mb-3 flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setRankIdx(-1)}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  rankIdx === -1
                    ? 'border-[var(--fd-primary)] bg-[var(--fd-primary-soft)] text-[var(--fd-primary)]'
                    : 'fd-border text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
                }`}
              >
                <Play className="size-3" />
                <span>{tr ? 'Tüm Ligler (GIF)' : 'All Tiers Reel (GIF)'}</span>
              </button>
              {ARENA_RANKS.map((rk, idx) => (
                <button
                  key={rk.key}
                  type="button"
                  onClick={() => setRankIdx(idx)}
                  className={`rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                    rankIdx === idx
                      ? 'border-[var(--fd-primary)] bg-[var(--fd-primary-soft)] text-[var(--fd-primary)]'
                      : 'fd-border text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
                  }`}
                >
                  {tr ? rk.labelTr : rk.labelEn}
                </button>
              ))}
            </div>

            <div className="overflow-hidden rounded-lg border fd-border bg-[#0d1016]">
              <img
                src={`${base}screenshots/${activeRank ? activeRank.file : 'arena-ranks.gif'}`}
                alt={activeRank ? activeRank.labelEn : 'Arena ELO Ranks Ladder'}
                className="h-auto w-full object-contain"
              />
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-[var(--fd-muted-foreground)]">
              {tr
                ? 'Her lig için dönen 3D .bbmodel arma, sıradaki lig ilerleme çubuğu (Next Tier %), maç coin bonusu (+10% → +80%), galibiyet serisi ELO ek puan sınırı ve LADDER STANDINGS / SEASON PROFILE özetleri canlı güncellenir.'
                : 'Displays a spinning 3D crest emblem, Next Tier ELO progress bar, Match Coin bonus (+10% to +80%), win-streak ELO bonus caps, LADDER STANDINGS, and SEASON PROFILE (K-Factor, Peak Tier, Streak).'}
            </p>
          </div>
        </div>
      ) : null}

      {tab === 'match' ? (
        <div className="p-4">
          <div className="rounded-xl border fd-border bg-[var(--fd-background)] p-3">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--fd-foreground)]">
                {activeMatch
                  ? `${tr ? activeMatch.labelTr : activeMatch.labelEn} — ${tr ? 'Oyun İçi Yakalama' : 'In-Game Capture'}`
                  : tr
                    ? 'Sıra → Elmas Geçiş → Split VS → Bossbar → Düello → Zafer'
                    : 'Queue → Diamond Wipe → Split VS → Bossbar → Combat → Victory'}
              </span>
              <span className="rounded bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-400">
                {tr ? 'TAM MAÇ AKIŞI' : 'FULL MATCH FLOW'}
              </span>
            </div>

            <div className="mb-3 flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setMatchIdx(-1)}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  matchIdx === -1
                    ? 'border-[var(--fd-primary)] bg-[var(--fd-primary-soft)] text-[var(--fd-primary)]'
                    : 'fd-border text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
                }`}
              >
                <Play className="size-3" />
                <span>{tr ? 'Tam Akış (GIF)' : 'Full Match Flow (GIF)'}</span>
              </button>
              {MATCH_STEPS.map((st, idx) => (
                <button
                  key={st.key}
                  type="button"
                  onClick={() => setMatchIdx(idx)}
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    matchIdx === idx
                      ? 'border-[var(--fd-primary)] bg-[var(--fd-primary-soft)] text-[var(--fd-primary)]'
                      : 'fd-border text-[var(--fd-muted-foreground)] hover:text-[var(--fd-foreground)]'
                  }`}
                >
                  {tr ? st.labelTr : st.labelEn}
                </button>
              ))}
            </div>

            <div className="overflow-hidden rounded-lg border fd-border bg-[#0d1016]">
              <img
                src={`${base}screenshots/${activeMatch ? activeMatch.file : 'arena-match.gif'}`}
                alt={activeMatch ? activeMatch.labelEn : 'BlockTaleArena Matchmaking & Combat Flow'}
                className="h-auto w-full object-contain"
              />
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-[var(--fd-muted-foreground)]">
              {tr
                ? 'Sırada ELO arama aralığı genişlerken eşleşme bulunur; tam ekran elmas silme efektinden sonra Mavi/Kırmızı VS tanıtımı, geri sayım, rakip kafalı + ELO + süreli Bossbar ve özel sınıf yeteneğiyle düello başlar.'
                : 'Live ELO search expands until a match is found, wipes cleanly into the Blue vs Red Split VS banner with animated skins, runs the 6-second GET READY countdown with custom Bossbar HUD, and pays out ELO + Coins on VICTORY!'}
            </p>
          </div>
        </div>
      ) : null}

      {tab === 'legacy' ? (
        <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border fd-border bg-[var(--fd-background)] p-3">
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--fd-foreground)]">
                  {tr ? '1.21.4 İle 26.2 Aynı Anda Eşleşir' : 'Live 1.21.4 ↔ 26.2 Matchmaking'}
                </span>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-500">
                  CROSS-VERSION
                </span>
              </div>
              <div className="overflow-hidden rounded-lg border fd-border bg-black">
                <img
                  src={`${base}screenshots/arena-cross-version.png`}
                  alt="Minecraft 1.21.4 vs 26.2 live side by side matchmaking"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--fd-muted-foreground)]">
              {tr
                ? 'Sol pencerede Minecraft 1.21.4 istemcisi Legacy Textured Sandık Menüsünü kullanırken, sağda Minecraft 26.2 oyuncusu Modern RPG Hub’da kuyruğa girip aynı arenada eşleşir.'
                : 'Real split-screen test: Minecraft 1.21.4 on the left opens the Legacy Textured Chest menu while Minecraft 26.2 on the right queues in the Modern RPG Hub and duels seamlessly.'}
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-xl border fd-border bg-[var(--fd-background)] p-3">
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--fd-foreground)]">
                  {tr ? 'Klasik Textured Sandık Menüsü (26.2 & 1.21.4)' : 'Classic Textured Chest UI (26.2 & 1.21.4)'}
                </span>
                <span className="rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-400">
                  menus.yml
                </span>
              </div>
              <div className="overflow-hidden rounded-lg border fd-border bg-black">
                <img
                  src={`${base}screenshots/arena-chest.png`}
                  alt="BlockTaleArena Classic Textured Chest Menu"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--fd-muted-foreground)]">
              {tr
                ? 'Sol PROFILE çekmecesi (C:MENDER, ELO:1016, RNK:#1), sıralama kafaları, Son Maç kitabı, CLASSES / ELO / WATCH / JOIN 1V1 butonları ve sağ üstten Modern RPG arayüzüne tek tık dönüş butonu.'
                : 'Features the left PROFILE drawer, leaderboard player heads, Recent Match book, CLASSES / ELO / WATCH / JOIN 1V1 controls, and 1-click toggle back to the Modern RPG Dialog.'}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
