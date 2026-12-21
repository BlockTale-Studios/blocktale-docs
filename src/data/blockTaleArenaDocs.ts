import { DocPage } from './types';

export const BLOCK_TALE_ARENA_DOCS: DocPage[] = [
  {
    slug: 'arena-overview',
    resource: 'blocktalearena',
    groupKey: 'blocktalearena',
    icon: 'swords',
    en: {
      eyebrow: 'BlockTaleArena',
      title: 'Overview & Features',
      description: 'Ranked 1v1 matchmaking with Modern RPG Dialog & Classic Chest UIs, animated 3D classes & ELO crests, Split VS intros, live Bossbar HUD, and 1.21.4–26.x support.',
      blocks: [
        {
          type: 'p',
          text: '**BlockTaleArena** is a competitive **1v1 Ranked Arena & Duels** plugin engineered for **Paper, Leaf, and Folia `26.2+`**, seamlessly supporting **Minecraft `1.21.4 – 26.x`** clients side by side. It pairs a custom **Modern RPG Dialog Hub (`1.21.6–26.x`)** featuring live full-body skins, sortable rankings (`RATING`, `WINS`, `WIN %`, `STREAK`), and animated 3D `.bbmodel` heroes & rank crests with a **Classic Textured Chest Menu (`1.21.4–26.x`)**, cinematic Diamond-Wipe + Blue/Red Split VS overlays, signature right-click combat skills, and a custom Bossbar HUD.',
        },
        {
          type: 'heading',
          id: 'live-showcase',
          level: 2,
          text: 'Interactive In-Game Showcase',
        },
        {
          type: 'arena-showcase',
        },
        {
          type: 'heading',
          id: 'core-features',
          level: 2,
          text: 'Core Features',
        },
        {
          type: 'list',
          items: [
            '**Live #1 Champion Stage & Sortable Hub:** Renders the #1 Arena Champion live in full body inside crimson theater curtains, alongside 4 leaderboard tabs (`RATING`, `WINS`, `WIN %`, `STREAK`), class filter (`ALL CLASSES`, per-class views), clickable player record cards, Recent Match summary, and timed queue toggle.',
            '**Dual Modless UI + Cross-Version Play (`1.21.4 ↔ 26.2`):** Automatically serves the **Modern RPG Dialog** to `1.21.6–26.x` players and the **Legacy Textured Chest UI** (with `PROFILE` side drawer, player heads & `/arena mode` toggle) to `1.21.4–1.21.5` players—both versions match cleanly against each other in the same queue.',
            '**Animated 3D Hero Models & Class VFX (`.bbmodel`):** Ships 5 distinct kits with custom stage shaders and combat roles: **Mender** (`Holy Paladin · 24 HP · Healing Pulse / Mender’s Radiance`), **Mage** (`Arcane Warlock · 20 HP · Arcane Bolt`), **Warrior** (`Molten Berserker · 22 HP · Heroic Leap`), **Ranger** (`Woodland Sniper · 20 HP · Power III Bow`), and **Own Gear** (`Current Inventory · 20 HP`).',
            '**8-Tier ELO Competitive Ladder (`ranks.yml`):** Tracks `Bronze` (`<950`), `Silver` (`950–1099`), `Gold` (`1100–1299`), `Platinum` (`1300–1499`), `Diamond` (`1500–1699`), `Crimson` (`1700–1899`), `Master` (`1900–2099`), and `Grandmaster` (`2100+`) with spinning 3D pedestals, coin multipliers (`+10%` to `+80%`), win-streak caps, `LADDER STANDINGS`, and `SEASON PROFILE` (`K-Factor`, `Peak Tier`).',
            '**Queue Search, Diamond Wipe, Split VS & Bossbar HUD:** Expanding ELO range (`SEARCHING 0:02 | ELO ±170`), `MATCH FOUND` banner, full-screen diamond wipe, Split Blue/Red `VS · FIGHT!` intro with both fighters’ skins, 6-second `GET READY` countdown, top Bossbar (`ELO · Head · Opponent · MM:SS`), and instant `VICTORY!` ELO + coin payout.',
            '**100% Buyer-Editable YAML & Multi-Language:** Customize tiers & promotion commands in `ranks.yml`, kits/stats/abilities in `classes.yml`, chest layout & titles in `menus.yml`, rewards & console commands in `config.yml`, and unlimited locales via `messages-<lang>.yml` (`EN` & `TR` built-in).',
            '**Enterprise Storage, Pack Server & Nexo/IA Export:** Switch live between `json`, `sqlite`, and `mysql` (`HikariCP`) via `/arena admin migrate`, auto-serve `26.2` vs `1.21.4` and `EN` vs `TR` packs over built-in HTTP, or export in 1 click via `/arena pack export nexo|itemsadder`.',
          ],
        },
        {
          type: 'heading',
          id: 'visual-gallery',
          level: 2,
          text: 'In-Game Screenshot Gallery',
        },
        {
          type: 'gallery',
          items: [
            {
              src: 'screenshots/arena-hub.png',
              title: 'RPG Arena Hub (ARENA · RANKED 1V1)',
              caption: 'Live #1 Champion skin stage, sortable RANKINGS (`RATING`, `WINS`, `WIN %`, `STREAK`), `YOUR RECORD`, `RECENT MATCH`, `ELO Ranks`, `Classic Menu`, and 1-click matchmaking.',
              badge: 'Modern UI',
            },
            {
              src: 'screenshots/arena-classes.png',
              title: '3D Class Showcase & Stage Shaders',
              caption: 'Selectable 3D `.bbmodel` hero stage (Mender, Mage, Warrior, Ranger, Own Gear) with animated aura rings, `OFFENSE`/`DEFENSE`/`MOBILITY` bars, Class Mastery #1, and `EQUIP CLASS` / `QUEUE NOW`.',
              badge: 'classes.yml',
            },
            {
              src: 'screenshots/arena-ranks.png',
              title: '8-Tier ELO Competitive Ladder',
              caption: 'Interactive Bronze through Grandmaster ladder with spinning 3D crest pedestals, Next Tier % progress bar, coin bonuses, streak caps, `LADDER STANDINGS`, and `SEASON PROFILE`.',
              badge: 'ranks.yml',
            },
            {
              src: 'screenshots/arena-queue.png',
              title: 'Live Queue & Dynamic ELO Search HUD',
              caption: 'Active `IN QUEUE (0:03) CANCEL` toggle with live footer range notice (`Searching within +/-120 ELO`) and expanding actionbar search (`SEARCHING 0:02 | ELO ±170 | /arena leave`).',
              badge: 'Matchmaking',
            },
            {
              src: 'screenshots/arena-cross-version.png',
              title: 'Simultaneous 1.21.4 ↔ 26.2 Matchmaking',
              caption: 'Split capture showing a Minecraft 1.21.4 client using the Legacy Textured Chest UI matching simultaneously against a Minecraft 26.2 client on the Modern RPG Hub.',
              badge: '1.21.4 ↔ 26.2',
            },
            {
              src: 'screenshots/arena-chest.png',
              title: 'Classic Textured Chest Menu',
              caption: 'Left `PROFILE` summary drawer (`C:MENDER`, `ELO:1016`, `RNK:#1`), player head rows, Recent Match book, and 1-click Modern Dialog switch.',
              badge: 'Classic UI',
            },
            {
              src: 'screenshots/arena-vs.png',
              title: 'Split Blue vs Red VS · FIGHT! Overlay',
              caption: 'Full-screen VS matchup screen rendered after the diamond wipe transition with full-body skins, class labels, and animated `FIGHT!` stamp.',
              badge: 'VS Intro',
            },
            {
              src: 'screenshots/arena-bossbar.png',
              title: 'Match Bossbar HUD & Ability Combat',
              caption: 'Custom top Bossbar displaying opponent ELO rating (`984`), head icon, name (`meroland`), and live match clock (`4:58`) during signature ability combat.',
              badge: 'Match HUD',
            },
            {
              src: 'screenshots/arena-victory.png',
              title: 'Victory Overlay & Live ELO/Coin Payout',
              caption: '`VICTORY!` summary showing opponent defeated, ELO delta (`+15 ELO`), remaining hearts (`12.0❤`), and updated rating + coins awarded in chat.',
              badge: 'Payout',
            },
            {
              src: 'screenshots/arena-hero-models.png',
              title: 'All 5 In-Game Class Stages (.bbmodel)',
              caption: 'Side-by-side in-game captures of Mender, Mage, Warrior, Ranger, and Own Gear hero stages with custom class shaders.',
              badge: '5 Classes',
            },
            {
              src: 'screenshots/arena-rank-models.png',
              title: '3D ELO Emblem Showcase (.bbmodel)',
              caption: 'In-game captures of Silver, Gold, Platinum, Diamond, Crimson, Master, and Grandmaster 3D crest pedestals.',
              badge: 'ELO Crests',
            },
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'BlockTaleArena',
      title: 'Genel Bakış & Özellikler',
      description: 'Modern RPG Dialog & Klasik Sandık arayüzleri, animasyonlu 3D sınıf ve lig modelleri, Split VS karşılaşmaları, canlı Bossbar HUD ve 1.21.4–26.x desteği.',
      blocks: [
        {
          type: 'p',
          text: '**BlockTaleArena**, **Paper, Leaf ve Folia `26.2+`** sunucuları için geliştirilmiş, **Minecraft `1.21.4 – 26.x`** istemcileri aynı kuyrukta sorunsuz eşleştiren eksiksiz bir **1v1 Dereceli Arena ve Düello** eklentisidir. `1.21.6–26.x` istemcilerde tam gövdeli canlı oyuncu skini, sıralama sekmeleri (`RATING`, `WINS`, `WIN %`, `STREAK`) ve 3D `.bbmodel` sınıf/lig modelleri sunan **Modern RPG Dialog Hub**; `1.21.4–26.x` istemcilerde ise **Klasik Koyu Sandık Menüsü**, elmas silme geçişi, Mavi/Kırmızı Split VS ekranı, sınıfa özel aktif yetenekler ve özel Bossbar HUD ile çalışır.',
        },
        {
          type: 'heading',
          id: 'live-showcase',
          level: 2,
          text: 'İnteraktif Oyun İçi Vitrin',
        },
        {
          type: 'arena-showcase',
        },
        {
          type: 'heading',
          id: 'core-features',
          level: 2,
          text: 'Öne Çıkan Özellikler',
        },
        {
          type: 'list',
          items: [
            '**Canlı #1 Şampiyon Sahnesi & Sıralama Hub’ı:** Sol perde sahnesinde #1 Arena Şampiyonu canlı 3D tam gövde skiniyle görünür; `RATING`, `WINS`, `WIN %`, `STREAK` sekmeleri, `ALL CLASSES` sınıf filtresi, tıklanabilir oyuncu profilleri, Son Maç (`RECENT MATCH`) özeti ve anlık sıra sayacı yer alır.',
            '**Modsuz Çift Arayüz + `1.21.4 ↔ 26.2` Çapraz Eşleştirme:** `1.21.6–26.x` oyunculara Modern RPG Dialog ekranını, `1.21.4–1.21.5` veya Klasik Mod seçenlere sol `PROFILE` çekmeceli Textured Sandık Menüsünü sunar (`/arena mode` ile tek tık geçiş); iki sürüm aynı kuyrukta birbiriyle maç yapabilir.',
            '**5 Özel Animasyonlu 3D Sınıf Vitrini (`.bbmodel`):** Kendine özgü shader halkaları ve oynanış rolüne sahip 5 sınıf dahildir: **Mender** (`Holy Paladin · 24 HP · Healing Pulse / Mender’s Radiance`), **Mage** (`Arcane Warlock · 20 HP · Arcane Bolt`), **Warrior** (`Molten Berserker · 22 HP · Heroic Leap`), **Ranger** (`Woodland Sniper · 20 HP · Power III Bow`) ve **Own Gear** (`Mevcut Envanter · 20 HP`).',
            '**8 Kademeli ELO Lig Merdiveni (`ranks.yml`):** `Bronze` (`<950`), `Silver` (`950–1099`), `Gold` (`1100–1299`), `Platinum` (`1300–1499`), `Diamond` (`1500–1699`), `Crimson` (`1700–1899`), `Master` (`1900–2099`) ve `Grandmaster` (`2100+`) liglerini dönen 3D armalar, coin çarpanı (`+10%` – `+80%`), seri bonusu sınırı, `LADDER STANDINGS` ve `SEASON PROFILE` özetleriyle sergiler.',
            '**Canlı Kuyruk, Elmas Geçiş, Split VS & Bossbar:** Sırada `IN QUEUE (0:03)` + genişleyen `SEARCHING | ELO ±170` barı çalışır; eşleşme bulunduğunda tam ekran elmas silme efektiyle Mavi/Kırmızı `VS · FIGHT!` banner’ı açılır, 6 saniyelik geri sayım sonrası rakip ELO/kafa/süreli özel Bossbar eşliğinde düello başlar ve `VICTORY!` ekranında ELO + coin verilir.',
            '**%100 YAML Düzenleme & Sınırsız Dil (`messages-<dil>.yml`):** `ranks.yml`, `classes.yml`, `menus.yml` ve `config.yml` ile tüm lig, kit, yetenek, sandık slotu, başlık ve terfi/zafer komutlarını kod bilmeden düzenleyin (`EN` ve `TR` paketleriyle hazır).',
            '**SQLite / MySQL HikariCP, Paket Sunucusu & Nexo/IA:** `/arena admin migrate <json|mysql|sqlite>` komutuyla canlı veri aktarın; dahili HTTP sunucusuyla `26.2`/`1.21.4` ve `EN`/`TR` paketlerini otomatik dağıtın ya da `/arena pack export nexo|itemsadder` ile tek komutla birleştirin.',
          ],
        },
        {
          type: 'heading',
          id: 'visual-gallery',
          level: 2,
          text: 'Oyun İçi Ekran Görüntüsü Galerisi',
        },
        {
          type: 'gallery',
          items: [
            {
              src: 'screenshots/arena-hub.png',
              title: 'RPG Arena Hub (ARENA · RANKED 1V1)',
              caption: 'Canlı #1 Şampiyon skini, sıralama sekmeleri (`RATING`, `WINS`, `WIN %`, `STREAK`), `YOUR RECORD`, `RECENT MATCH`, `ELO Ranks`, `Classic Menu` ve tek tık sıra butonu.',
              badge: 'Modern UI',
            },
            {
              src: 'screenshots/arena-classes.png',
              title: '3D Sınıf Vitrini & Shader Efektleri',
              caption: 'Seçilebilir 3D `.bbmodel` kahraman sahneleri (Mender, Mage, Warrior, Ranger, Own Gear), hücum/savunma/hız barları, Class Mastery #1 ve `EQUIP CLASS` / `QUEUE NOW`.',
              badge: 'classes.yml',
            },
            {
              src: 'screenshots/arena-ranks.png',
              title: '8 Kademeli ELO Lig Merdiveni',
              caption: 'Bronze’dan Grandmaster’a dönen 3D lig armaları, sıradaki lig ilerleme çubuğu (%), coin bonusu, seri ödülü sınırı, `LADDER STANDINGS` ve `SEASON PROFILE`.',
              badge: 'ranks.yml',
            },
            {
              src: 'screenshots/arena-queue.png',
              title: 'Canlı Kuyruk & ELO Arama Sayacı',
              caption: 'Aktif `IN QUEUE (0:03) CANCEL` butonu, alt çerçevede `Searching within +/-120 ELO` bilgisi ve aksiyon çubuğunda genişleyen arama sayacı.',
              badge: 'Eşleştirme',
            },
            {
              src: 'screenshots/arena-cross-version.png',
              title: '1.21.4 İle 26.2 Eşzamanlı Eşleşme',
              caption: 'Sol pencerede Minecraft 1.21.4 Klasik Sandık Menüsü kullanırken sağda Minecraft 26.2 Modern RPG Hub üzerinden aynı arenaya kuyruğa girildiğini gösteren gerçek test.',
              badge: '1.21.4 ↔ 26.2',
            },
            {
              src: 'screenshots/arena-chest.png',
              title: 'Klasik Textured Sandık Menüsü',
              caption: 'Sol `PROFILE` çekmecesi (`C:MENDER`, `ELO:1016`, `RNK:#1`), sıralama kafaları, Son Maç kitabı ve Modern Dialog ekranına tek tık geçiş.',
              badge: 'Klasik UI',
            },
            {
              src: 'screenshots/arena-vs.png',
              title: 'Mavi / Kırmızı Split VS · FIGHT! Girişi',
              caption: 'Elmas geçiş efekti sonrası tam ekran açılan Split VS kartı: iki oyuncunun tam gövde skini, sınıf adı ve animasyonlu `FIGHT!` damgası.',
              badge: 'VS Girişi',
            },
            {
              src: 'screenshots/arena-bossbar.png',
              title: 'Maç Bossbar HUD & Aktif Yetenek Savaşı',
              caption: 'Ekran üstünde rakip ELO’su (`984`), kafası, ismi (`meroland`) ve canlı maç süresini (`4:58`) gösteren özel Bossbar ve `Mender’s Radiance` iyileştirmesi.',
              badge: 'Maç HUD',
            },
            {
              src: 'screenshots/arena-victory.png',
              title: 'Zafer Ekranı & Anlık ELO / Coin Ödülü',
              caption: 'Maç bitiminde açılan `VICTORY!` özeti, kazanılan puan (`+15 ELO`), kalan kalp (`12.0❤`) ve sohbete yazılan yeni ELO + Coin bildirimi.',
              badge: 'Ödül Özeti',
            },
            {
              src: 'screenshots/arena-hero-models.png',
              title: '5 Sınıfın Oyun İçi 3D Sahnesi (.bbmodel)',
              caption: 'Mender, Mage, Warrior, Ranger ve Own Gear sınıflarının kendi shader halkalarıyla gerçek oyun içi 3D model görünümleri.',
              badge: '5 Sınıf',
            },
            {
              src: 'screenshots/arena-rank-models.png',
              title: '3D Lig Arması Koleksiyonu (.bbmodel)',
              caption: 'Gümüş, Altın, Platin, Elmas, Kızıl, Usta ve Büyük Usta ligleri için oyun içi 3D arma kaideleri.',
              badge: 'ELO Armaları',
            },
          ],
        },
      ],
    },
  },
  {
    slug: 'arena-install',
    resource: 'blocktalearena',
    groupKey: 'blocktalearena',
    icon: 'download',
    en: {
      eyebrow: 'BlockTaleArena',
      title: 'Installation & Arena Setup',
      description: 'Install BlockTaleArena, configure Resource Pack hosting or Nexo/ItemsAdder, and create arenas in 60 seconds.',
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: 'Install the JAR & Boot Server',
              body: 'Place `BlockTaleArena-1.0.0.jar` into `plugins/` (Paper, Leaf, or Folia `26.2+` on Java `21+`) and start your server to generate `config.yml`, `ranks.yml`, `classes.yml`, `menus.yml`, `messages-en.yml`, and `messages-tr.yml`.',
            },
            {
              title: 'Configure Resource Pack Delivery',
              body: 'Set `resource-pack.host` inside `config.yml` to your public server IP or domain (port `8086` open in firewall), OR run `/arena pack export nexo` / `/arena pack export itemsadder` and set `resource-pack.assume-external-pack: true`.',
              code: {
                lang: 'yaml',
                value: `resource-pack:
  enabled: true
  assume-external-pack: false
  host: "play.yourserver.com"
  port: 8086
  send-on-join: true`,
              },
            },
            {
              title: 'Create Your First Arena',
              body: 'Stand in your arena world and define Fighter 1 spawn, Fighter 2 spawn, Spectator point, Void Y cutoff, and global Return Lobby:',
              code: {
                lang: 'bash',
                value: `/arena admin create colosseum
/arena admin setpos1 colosseum
/arena admin setpos2 colosseum
/arena admin setspec colosseum
/arena admin setminy colosseum 45
/arena admin setlobby`,
              },
            },
            {
              title: 'Open the Arena Hub & Test Matchmaking',
              body: 'Run `/arena` to preview the RPG Hub, inspect classes (`/arena classes`), view ELO tiers (`/arena ranks`), or challenge another player with `/duel <player>`.',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Testing With Alts / Same IP',
          body: [
            'Keep `matchmaking.allow-same-ip: true` during local testing or if players connect through a shared Bungee/Velocity IP without forwarded real-IP headers. Set it to `false` in production when player IPs are forwarded cleanly.',
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'BlockTaleArena',
      title: 'Kurulum & Arena Oluşturma',
      description: 'BlockTaleArena kurulumunu yapın, Resource Pack veya Nexo/ItemsAdder bağlantısını bağlayın ve 1 dakikada ilk arenanızı oluşturun.',
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: 'JAR Dosyasını Yükleyin & Sunucuyu Başlatın',
              body: '`BlockTaleArena-1.0.0.jar` dosyasını `plugins/` klasörüne atın (Paper / Leaf / Folia `26.2+`, Java `21+`) ve sunucuyu başlatıp `config.yml`, `ranks.yml`, `classes.yml`, `menus.yml` ve dil dosyalarının oluşmasını bekleyin.',
            },
            {
              title: 'Resource Pack Sunucusunu veya Nexo/IA Ayarlayın',
              body: '`config.yml` içindeki `resource-pack.host` satırına sunucunuzun dış IP veya domain adresini yazın (port `8086` açık olmalı). Kendi Nexo veya ItemsAdder paketinizi kullanıyorsanız `/arena pack export nexo` yazıp `assume-external-pack: true` yapmanız yeterlidir.',
              code: {
                lang: 'yaml',
                value: `resource-pack:
  enabled: true
  assume-external-pack: false
  host: "oyna.sunucun.com"
  port: 8086
  send-on-join: true`,
              },
            },
            {
              title: 'Arenayı Oyun İçinden Tanımlayın',
              body: 'Arena haritanıza gidip iki oyuncu doğuş noktasını, izleyici noktasını, boşluktan düşme Y sınırını ve maç sonu lobi noktasını kaydedin:',
              code: {
                lang: 'bash',
                value: `/arena admin create kolezyum
/arena admin setpos1 kolezyum
/arena admin setpos2 kolezyum
/arena admin setspec kolezyum
/arena admin setminy kolezyum 45
/arena admin setlobby`,
              },
            },
            {
              title: 'Menüyü Test Edin',
              body: '`/arena` ile ana menüyü, `/arena classes` ile sınıfları ve `/arena ranks` ile 3D ELO lig ekranını açıp test edin; doğrudan arkadaşınıza meydan okumak için `/duel <oyuncu>` kullanın.',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Aynı IP / Proxy Ortamında Eşleştirme',
          body: [
            'Yerel testlerde veya proxy gerçek IP yönlendirmesi kapalıysa `matchmaking.allow-same-ip: true` kalmalıdır. Gerçek IP yönlendirmesi aktif büyük sunucularda yan hesap kasmayı engellemek için `false` yapabilirsiniz.',
          ],
        },
      ],
    },
  },
  {
    slug: 'arena-commands',
    resource: 'blocktalearena',
    groupKey: 'blocktalearena',
    icon: 'terminal',
    en: {
      eyebrow: 'BlockTaleArena',
      title: 'Commands & Permissions',
      description: 'Complete list of player commands, aliases, direct duel invitations, admin utilities, and permission nodes.',
      blocks: [
        {
          type: 'heading',
          id: 'player-commands',
          level: 2,
          text: 'Player Commands',
        },
        {
          type: 'table',
          headers: ['Command', 'Aliases', 'Permission', 'Description'],
          rows: [
            ['`/arena`', '`/ranked`, `/1v1`, `/arenas`, `/kuyruk`', '`blocktalearena.use`', 'Open the Ranked 1v1 Arena Hub'],
            ['`/arena queue`', '`/arena join`, `/arena play`', '`blocktalearena.use`', 'Join Ranked 1v1 matchmaking queue'],
            ['`/arena leave`', '`/arena quit`, `/arena exit`', '`blocktalearena.use`', 'Leave matchmaking queue, exit spectate, or forfeit match'],
            ['`/arena classes`', '`/arena class`, `/arena kit`', '`blocktalearena.use`', 'Open the 3D Class Showcase selector'],
            ['`/arena ranks`', '`/arena rank`, `/arena elo`, `/arena lig`', '`blocktalearena.use`', 'Open the 8-tier ELO Ladder & Rewards menu'],
            ['`/arena mode [dialog|classic]`', '`/arena ui`, `/arena mod`', '`blocktalearena.use`', 'Switch between Modern RPG Dialog & Classic Chest UI'],
            ['`/arena spectate [player]`', '`/arena spec`', '`blocktalearena.spectate`', 'Spectate a running match'],
            ['`/arena pack [send]`', '—', '`blocktalearena.use`', 'Request or reapply the BlockTaleArena pack'],
            ['`/duel <player|accept|decline> [class]`', '`/duello`, `/vs`', '`blocktalearena.use`', 'Send, accept, or decline unranked 1v1 duels'],
          ],
        },
        {
          type: 'heading',
          id: 'admin-commands',
          level: 2,
          text: 'Admin Commands (`blocktalearena.admin`)',
        },
        {
          type: 'table',
          headers: ['Command', 'Description'],
          rows: [
            ['`/arena admin create <id>`', 'Create a new arena definition at your location'],
            ['`/arena admin delete <id>`', 'Remove an arena definition'],
            ['`/arena admin setpos1|setpos2|setspec <id>`', 'Set Fighter 1, Fighter 2, or Spectator teleport spawn'],
            ['`/arena admin setminy <id> <y>`', 'Set void instant-loss Y height threshold'],
            ['`/arena admin setlobby`', 'Set the global return spawn after matches finish'],
            ['`/arena admin inspect <player>`', 'View detailed player Tier, ELO, Peak, Record, Streak & Class'],
            ['`/arena admin setelo <player> <rating>`', 'Manually override a player’s ELO rating'],
            ['`/arena admin resetstats <player>`', 'Reset a player’s rating, wins, losses, class stats & history'],
            ['`/arena admin migrate <sqlite|mysql|json>`', 'Migrate all player profiles and arenas without losing data'],
            ['`/arena admin list`', 'List all configured arenas and live busy/ready state'],
            ['`/arena pack export <nexo|itemsadder>`', 'Export ready-to-merge pack textures, fonts, shaders & YAML'],
            ['`/arena pack reload`', 'Restart internal HTTP server & resend packs to online players'],
            ['`/arena reload`', 'Reload `config.yml`, `ranks.yml`, `classes.yml`, `menus.yml`, & locales'],
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'BlockTaleArena',
      title: 'Komutlar & Yetkiler',
      description: 'Tüm oyuncu komutları, takma adlar (aliases), düello davetleri, admin yönetim araçları ve yetki düğümleri.',
      blocks: [
        {
          type: 'heading',
          id: 'player-commands',
          level: 2,
          text: 'Oyuncu Komutları',
        },
        {
          type: 'table',
          headers: ['Komut', 'Kısayollar (Aliases)', 'Yetki', 'Açıklama'],
          rows: [
            ['`/arena`', '`/ranked`, `/1v1`, `/arenas`, `/kuyruk`', '`blocktalearena.use`', 'Ana Dereceli 1v1 Hub menüsünü açar'],
            ['`/arena queue`', '`/arena join`, `/arena play`', '`blocktalearena.use`', 'Dereceli 1v1 eşleştirme sırasına katılır'],
            ['`/arena leave`', '`/arena quit`, `/arena exit`', '`blocktalearena.use`', 'Sıradan çıkar, izlemeden ayrılır veya maçtan çekilir'],
            ['`/arena classes`', '`/arena class`, `/arena kit`', '`blocktalearena.use`', '3D animasyonlu Sınıf Vitrini menüsünü açar'],
            ['`/arena ranks`', '`/arena rank`, `/arena elo`, `/arena lig`', '`blocktalearena.use`', '8 kademeli ELO Lig & Ödül menüsünü açar'],
            ['`/arena mode [dialog|classic]`', '`/arena ui`, `/arena mod`', '`blocktalearena.use`', 'Modern RPG Menü ve Klasik Sandık Menüsü arasında geçer'],
            ['`/arena spectate [oyuncu]`', '`/arena spec`', '`blocktalearena.spectate`', 'Devam eden canlı maçı izler'],
            ['`/arena pack [send]`', '—', '`blocktalearena.use`', 'Resource pack paketini oyuncuya tekrar gönderir'],
            ['`/duel <oyuncu|accept|decline> [sınıf]`', '`/duello`, `/vs`', '`blocktalearena.use`', 'Derecesiz özel 1v1 düello daveti gönderir veya yanıtlar'],
          ],
        },
        {
          type: 'heading',
          id: 'admin-commands',
          level: 2,
          text: 'Admin Komutları (`blocktalearena.admin`)',
        },
        {
          type: 'table',
          headers: ['Komut', 'Açıklama'],
          rows: [
            ['`/arena admin create <id>`', 'Bulunduğunuz noktada yeni bir arena tanımı oluşturur'],
            ['`/arena admin delete <id>`', 'Tanımlı bir arenayı siler'],
            ['`/arena admin setpos1|setpos2|setspec <id>`', '1. Oyuncu, 2. Oyuncu ve İzleyici doğuş noktalarını kaydeder'],
            ['`/arena admin setminy <id> <y>`', 'Boşluğa düşünce anında yenilgi Y seviyesini belirler'],
            ['`/arena admin setlobby`', 'Maç bitiminde oyuncuların döneceği lobi noktasını belirler'],
            ['`/arena admin inspect <oyuncu>`', 'Oyuncunun ligi, ELO, rekor, kazanma oranı ve serisini inceler'],
            ['`/arena admin setelo <oyuncu> <puan>`', 'Oyuncunun ELO puanını manuel ayarlar'],
            ['`/arena admin resetstats <oyuncu>`', 'Oyuncunun istatistik, seri ve ELO geçmişini sıfırlar'],
            ['`/arena admin migrate <sqlite|mysql|json>`', 'Tüm arena ve oyuncu verilerini kesintisiz başka veritabanına taşır'],
            ['`/arena admin list`', 'Kayıtlı arenaları ve anlık meşgul/hazır durumlarını listeler'],
            ['`/arena pack export <nexo|itemsadder>`', 'Nexo veya ItemsAdder için hazır doku, font ve YAML üretir'],
            ['`/arena pack reload`', 'Paket HTTP sunucusunu yeniler ve paketi çevrimiçi oyunculara yollar'],
            ['`/arena reload`', '`config.yml`, `ranks.yml`, `classes.yml`, `menus.yml` ve dil dosyalarını yeniler'],
          ],
        },
      ],
    },
  },
  {
    slug: 'arena-config',
    resource: 'blocktalearena',
    groupKey: 'blocktalearena',
    icon: 'settings',
    en: {
      eyebrow: 'BlockTaleArena',
      title: 'Configuration (config.yml)',
      description: 'Reference for config.yml covering language selection, SQLite/MySQL storage, ELO K-factor, reward commands, and Redis scaling.',
      blocks: [
        {
          type: 'code',
          filename: 'plugins/BlockTaleArena/config.yml',
          lang: 'yaml',
          code: `language: en

storage:
  type: json # json | sqlite | mysql
  migrate-from-json: true
  sqlite:
    file: "blocktalearena.db"
  mysql:
    host: "127.0.0.1"
    port: 3306
    database: "blocktalearena"
    username: "root"
    password: ""
    use-ssl: false
    pool-size: 10

ui:
  prefer-dialogs: true
  allow-player-switch: true
  match-dialog-width: 474

matchmaking:
  default-rating: 1000
  elo-k-factor: 32
  min-elo-change: 8
  initial-search-range: 120
  range-expand-per-second: 25
  max-search-range: 800
  allow-same-ip: true
  prevent-immediate-rematch: true
  countdown-seconds: 6
  victory-celebration-ticks: 60
  duel-invite-expire-seconds: 60
  intro-overlay-enabled: true
  intro-blackout-ticks: 24
  intro-vs-ticks: 40
  intro-fight-ticks: 25
  match-time-limit-seconds: 300
  recent-history-limit: 10
  restore-player-state: true
  default-class: "mender"

rewards:
  enabled: true
  economy-provider: internal # internal | vault | playerpoints
  give-on-unranked-duel: false
  starting-coins: 0
  win-coins: 150
  loss-coins: 25
  streak-bonus-enabled: true
  rank-up-sound: true
  rank-up-broadcast: false
  # Placeholders: {player} {uuid} {opponent} {rating} {tier} {tier_id} {delta} {coins}
  win-commands: []
  loss-commands: []`,
        },
        {
          type: 'heading',
          id: 'reward-commands',
          level: 2,
          text: 'Custom Match Reward & Promotion Commands',
        },
        {
          type: 'p',
          text: 'Both `rewards.win-commands` / `rewards.loss-commands` (`config.yml`) and tier-specific `promotion-commands` (`ranks.yml`) support automatic console execution with `{player}`, `{uuid}`, `{opponent}`, `{rating}`, `{tier}`, `{tier_id}`, `{delta}`, and `{coins}` placeholders.',
        },
      ],
    },
    tr: {
      eyebrow: 'BlockTaleArena',
      title: 'Yapılandırma (config.yml)',
      description: 'Dil seçimi, SQLite/MySQL depolama, ELO eşleştirme ayarları, kazanma/kaybetme ödül komutları ve Redis ayarları.',
      blocks: [
        {
          type: 'code',
          filename: 'plugins/BlockTaleArena/config.yml',
          lang: 'yaml',
          code: `language: tr

storage:
  type: json # json | sqlite | mysql
  migrate-from-json: true
  sqlite:
    file: "blocktalearena.db"
  mysql:
    host: "127.0.0.1"
    port: 3306
    database: "blocktalearena"
    username: "root"
    password: ""
    use-ssl: false
    pool-size: 10

ui:
  prefer-dialogs: true
  allow-player-switch: true
  match-dialog-width: 474

matchmaking:
  default-rating: 1000
  elo-k-factor: 32
  min-elo-change: 8
  initial-search-range: 120
  range-expand-per-second: 25
  max-search-range: 800
  allow-same-ip: true
  prevent-immediate-rematch: true
  countdown-seconds: 6
  victory-celebration-ticks: 60
  duel-invite-expire-seconds: 60
  intro-overlay-enabled: true
  intro-blackout-ticks: 24
  intro-vs-ticks: 40
  intro-fight-ticks: 25
  match-time-limit-seconds: 300
  recent-history-limit: 10
  restore-player-state: true
  default-class: "mender"

rewards:
  enabled: true
  economy-provider: internal # internal | vault | playerpoints
  give-on-unranked-duel: false
  starting-coins: 0
  win-coins: 150
  loss-coins: 25
  streak-bonus-enabled: true
  rank-up-sound: true
  rank-up-broadcast: false
  # Yer tutucular: {player} {uuid} {opponent} {rating} {tier} {tier_id} {delta} {coins}
  win-commands: []
  loss-commands: []`,
        },
        {
          type: 'heading',
          id: 'reward-commands',
          level: 2,
          text: 'Özel Maç ve Lig Terfi Komutları',
        },
        {
          type: 'p',
          text: 'Hem `config.yml` içindeki `win-commands` / `loss-commands` satırları hem de `ranks.yml` içindeki `promotion-commands` listesi konsoldan otomatik komut çalıştırır. Kullanılabilir değişkenler: `{player}`, `{uuid}`, `{opponent}`, `{rating}`, `{tier}`, `{tier_id}`, `{delta}`, `{coins}`.',
        },
      ],
    },
  },
  {
    slug: 'arena-customization',
    resource: 'blocktalearena',
    groupKey: 'blocktalearena',
    icon: 'layout',
    en: {
      eyebrow: 'BlockTaleArena',
      title: 'Editing Ranks, Classes, Menus & Locales',
      description: 'Customize every customer-facing detail from ranks.yml, classes.yml, menus.yml, and custom messages-<lang>.yml files—without touching Java.',
      blocks: [
        {
          type: 'heading',
          id: 'ranks-yml',
          level: 2,
          text: 'Ranked ELO Tiers (`ranks.yml`)',
        },
        {
          type: 'p',
          text: 'Edit division names (EN/TR), rating ranges (`min-elo` / `max-elo`), hex colors, coin multipliers (`coin-bonus-percent`), win-streak ELO bonus caps, and tier-up console commands:',
        },
        {
          type: 'code',
          filename: 'plugins/BlockTaleArena/ranks.yml',
          lang: 'yaml',
          code: `ranks:
  gold:
    display-name: "Gold"
    display-name-tr: "Altin"
    card-label: "GOLD"
    min-elo: 1100
    max-elo: 1299
    color: "#FACC15"
    coin-bonus-percent: 20
    streak-bonus-cap: 4
    badge-glyph: "\\uE062"
    emblem-glyph: "\\uE072"
    promotion-commands:
      - "lp user {player} permission set arena.gold true"
      - "broadcast &6{player} reached {tier} ({rating} ELO)!"`,
        },
        {
          type: 'heading',
          id: 'classes-yml',
          level: 2,
          text: 'Custom Fighter Classes (`classes.yml`)',
        },
        {
          type: 'p',
          text: 'Edit showcase names/titles (`display-name`, `display-name-tr`, `title`, `title-tr`), descriptions (`description-1` / `-tr`, `description-2` / `-tr`), `armor-label`, `ability-label`, `max-health`, `walk-speed`, enchantments, potions, or custom right-click abilities (`HEALING_PULSE`, `ARCANE_BOLT`, `HEROIC_LEAP`). Default presets visible in-game: **Mender** (`Holy Paladin · 24 HP · Healing Pulse (12s)` / *Mender’s Radiance* restoring `4.0 Hearts`), **Mage** (`Arcane Warlock · 20 HP · Arcane Bolt (6s)`), **Warrior** (`Molten Berserker · 22 HP · Heroic Leap (9s)`), **Ranger** (`Woodland Sniper · 20 HP · Power III Bow · 115% Speed`), and **Own Gear** (`Current Inventory · 20 HP`). Add new class keys anytime and reload with `/arena reload`.',
        },
        {
          type: 'heading',
          id: 'menus-yml',
          level: 2,
          text: 'Menu Titles, Chest Slots & Materials (`menus.yml`)',
        },
        {
          type: 'code',
          filename: 'plugins/BlockTaleArena/menus.yml',
          lang: 'yaml',
          code: `titles:
  dialog-hub: "&6&lBlockTaleArena"
  dialog-hub-tr: "&6&lBlockTaleArena · 1v1"
  dialog-classes: "&6&lArena Classes · Showcase"
  dialog-classes-tr: "&6&lArena Siniflari · Vitrin"
  dialog-ranks: "&6&lArena · Ranked Tiers"
  dialog-ranks-tr: "&6&lArena · ELO Ligleri"
  chest-hub: "&8Arena · Ranked 1v1"
  chest-hub-tr: "&8Arena · Dereceli 1v1"
  chest-classes: "&8Select Arena Class"
  chest-classes-tr: "&8Arena Sinifi Sec"
  chest-ranks: "&8ELO Ranked Tiers"
  chest-ranks-tr: "&8ELO Dereceli Ligler"

chest:
  hub:
    size: 54
    champion-slot: 10
    top-slots: [12, 13, 14, 15, 16, 21, 22, 23, 24, 25]
    class-slot: 28
    stats-slot: 37
    ranks-slot: 38
    recent-slot: 46
    filter-slot: 4
    queue-slot: 43
    spectate-slot: 34
    mode-slot: 53
  classes: { size: 27, back-slot: 22 }
  ranks: { size: 27, back-slot: 22 }`,
        },
        {
          type: 'heading',
          id: 'custom-languages',
          level: 2,
          text: 'Custom Languages (`messages-<lang>.yml`)',
        },
        {
          type: 'p',
          text: 'Bundled locales are `messages-en.yml` and `messages-tr.yml`. To add German, Spanish, or French, copy `messages-en.yml` to `messages-de.yml`, translate the entries, set `language: de` in `config.yml`, and run `/arena reload`. Missing keys automatically fall back to English safely.',
        },
      ],
    },
    tr: {
      eyebrow: 'BlockTaleArena',
      title: 'Lig, Sınıf, Menü & Dil Düzenleme',
      description: 'Koda dokunmadan ranks.yml, classes.yml, menus.yml ve özel messages-<dil>.yml dosyalarıyla tüm sunucu deneyimini özelleştirin.',
      blocks: [
        {
          type: 'heading',
          id: 'ranks-yml',
          level: 2,
          text: 'ELO Ligleri & Terfi Komutları (`ranks.yml`)',
        },
        {
          type: 'p',
          text: 'Bronz’dan Büyük Usta’ya kadar tüm lig isimlerini, min/max ELO eşiklerini, renk kodlarını, coin bonus yüzdesini, seri bonus üst sınırını ve terfi anında çalışacak komutları düzenleyin:',
        },
        {
          type: 'code',
          filename: 'plugins/BlockTaleArena/ranks.yml',
          lang: 'yaml',
          code: `ranks:
  gold:
    display-name: "Gold"
    display-name-tr: "Altin"
    card-label: "GOLD"
    min-elo: 1100
    max-elo: 1299
    color: "#FACC15"
    coin-bonus-percent: 20
    streak-bonus-cap: 4
    badge-glyph: "\\uE062"
    emblem-glyph: "\\uE072"
    promotion-commands:
      - "lp user {player} permission set arena.gold true"
      - "broadcast &6{player} artik {tier} liginde ({rating} ELO)!"`,
        },
        {
          type: 'heading',
          id: 'classes-yml',
          level: 2,
          text: 'Sınıflar, Açıklamalar & Yetenekler (`classes.yml`)',
        },
        {
          type: 'p',
          text: '`display-name`, `title`, `description-1`, `description-2`, `armor-label`, `ability-label` alanları ile bunların `-tr` Türkçe karşılıklarını, can (`max-health`), hız (`walk-speed`) ve özel sağ tık yeteneklerini (`HEALING_PULSE`, `ARCANE_BOLT`, `HEROIC_LEAP`) dilediğiniz gibi değiştirin. Varsayılan sınıflar: **Mender** (`Holy Paladin · 24 HP · Healing Pulse (12s)` — maç içi *Mender’s Radiance* ile `+4.0 Kalp`), **Mage** (`Arcane Warlock · 20 HP · Arcane Bolt (6s)`), **Warrior** (`Molten Berserker · 22 HP · Heroic Leap (9s)`), **Ranger** (`Woodland Sniper · 20 HP · Power III Bow · %115 Hız`) ve **Own Gear** (`20 HP`).',
        },
        {
          type: 'heading',
          id: 'menus-yml',
          level: 2,
          text: 'Sandık Menüsü Slotları, Başlıklar & Materyaller (`menus.yml`)',
        },
        {
          type: 'code',
          filename: 'plugins/BlockTaleArena/menus.yml',
          lang: 'yaml',
          code: `titles:
  dialog-hub: "&6&lBlockTaleArena"
  dialog-hub-tr: "&6&lBlockTaleArena · 1v1"
  dialog-classes: "&6&lArena Siniflari · Vitrin"
  dialog-ranks: "&6&lArena · ELO Ligleri"
  chest-hub: "&8Arena · Dereceli 1v1"
  chest-classes: "&8Arena Sinifi Sec"
  chest-ranks: "&8ELO Dereceli Ligler"

chest:
  hub:
    size: 54
    champion-slot: 10
    top-slots: [12, 13, 14, 15, 16, 21, 22, 23, 24, 25]
    class-slot: 28
    stats-slot: 37
    ranks-slot: 38
    recent-slot: 46
    filter-slot: 4
    queue-slot: 43
    spectate-slot: 34
    mode-slot: 53
  classes: { size: 27, back-slot: 22 }
  ranks: { size: 27, back-slot: 22 }`,
        },
        {
          type: 'heading',
          id: 'custom-languages',
          level: 2,
          text: 'Sınırsız Dil Desteği (`messages-<dil>.yml`)',
        },
        {
          type: 'p',
          text: 'Varsayılan olarak `messages-en.yml` ve `messages-tr.yml` gelir. Yeni bir dil eklemek için `messages-en.yml` dosyasını örneğin `messages-de.yml` olarak kopyalayıp `config.yml` içinden `language: de` yapmanız ve `/arena reload` çalıştırmanız yeterlidir.',
        },
      ],
    },
  },
  {
    slug: 'arena-resource-pack',
    resource: 'blocktalearena',
    groupKey: 'blocktalearena',
    icon: 'package',
    en: {
      eyebrow: 'BlockTaleArena',
      title: 'Resource Pack & Nexo/ItemsAdder Export',
      description: 'How BlockTaleArena delivers modern 26.2 vs 1.21.4 legacy packs automatically and exports 1-click assets for Nexo & ItemsAdder.',
      blocks: [
        {
          type: 'heading',
          id: 'bundled-packs',
          level: 2,
          text: 'Automatic Multi-Version Pack Delivery',
        },
        {
          type: 'table',
          headers: ['Pack ZIP', 'Client Version & Locale', 'HTTP Endpoint'],
          rows: [
            ['`BlockTaleArena-pack-26.2.zip`', '`1.21.9+` / `26.2` (EN)', '`/pack-modern.zip` (`language: en`)'],
            ['`BlockTaleArena-pack-26.2-tr.zip`', '`1.21.9+` / `26.2` (TR)', '`/pack-modern.zip` (`language: tr`)'],
            ['`BlockTaleArena-pack-legacy.zip`', '`1.21.4` – `1.21.8` (EN)', '`/pack-legacy.zip` (`language: en`)'],
            ['`BlockTaleArena-pack-legacy-tr.zip`', '`1.21.4` – `1.21.8` (TR)', '`/pack-legacy.zip` (`language: tr`)'],
          ],
        },
        {
          type: 'heading',
          id: 'export-cmd',
          level: 2,
          text: '1-Click Nexo & ItemsAdder Integration',
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Export Integration Folder',
              body: 'Run `/arena pack export nexo` or `/arena pack export itemsadder` from console or in-game. Assets and YAML configs generate cleanly inside `plugins/BlockTaleArena/exports/`.',
            },
            {
              title: 'Enable External Pack Mode',
              body: 'Set `resource-pack.assume-external-pack: true` in `config.yml`, drop the exported assets into your Nexo or ItemsAdder pack folder, rebuild your pack, and reload.',
            },
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'BlockTaleArena',
      title: 'Resource Pack & Nexo/ItemsAdder Aktarımı',
      description: 'Modern 26.2 ve 1.21.4 istemcilerine otomatik paket dağıtımı ile tek komutla Nexo / ItemsAdder birleştirme rehberi.',
      blocks: [
        {
          type: 'heading',
          id: 'bundled-packs',
          level: 2,
          text: 'Otomatik Çoklu Sürüm Paket Seçimi',
        },
        {
          type: 'table',
          headers: ['Paket ZIP', 'İstemci Sürümü & Dil', 'Otomatik Sunum'],
          rows: [
            ['`BlockTaleArena-pack-26.2.zip`', '`1.21.9+` / `26.2` (EN)', '`/pack-modern.zip` (`language: en`)'],
            ['`BlockTaleArena-pack-26.2-tr.zip`', '`1.21.9+` / `26.2` (TR)', '`/pack-modern.zip` (`language: tr`)'],
            ['`BlockTaleArena-pack-legacy.zip`', '`1.21.4` – `1.21.8` (EN)', '`/pack-legacy.zip` (`language: en`)'],
            ['`BlockTaleArena-pack-legacy-tr.zip`', '`1.21.4` – `1.21.8` (TR)', '`/pack-legacy.zip` (`language: tr`)'],
          ],
        },
        {
          type: 'heading',
          id: 'export-cmd',
          level: 2,
          text: 'Tek Komutla Nexo / ItemsAdder Birleştirme',
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Paket Dosyalarını Dışa Aktarın',
              body: '`/arena pack export nexo` veya `/arena pack export itemsadder` komutunu çalıştırın; tüm fontlar, shader’lar, 3D model dokuları ve YAML tanımları `plugins/BlockTaleArena/exports/` altına çıkarılır.',
            },
            {
              title: 'Harici Paket Modunu Açın',
              body: '`config.yml` içinden `resource-pack.assume-external-pack: true` ayarlayıp çıkan klasörü Nexo veya ItemsAdder dizininize aktarın ve paketinizi yenileyin.',
            },
          ],
        },
      ],
    },
  },
  {
    slug: 'arena-placeholders',
    resource: 'blocktalearena',
    groupKey: 'blocktalearena',
    icon: 'sliders',
    en: {
      eyebrow: 'BlockTaleArena',
      title: 'PlaceholderAPI & Variables',
      description: 'Every PlaceholderAPI tag under %blocktalearena_*% plus console reward command placeholders.',
      blocks: [
        {
          type: 'heading',
          id: 'papi',
          level: 2,
          text: 'PlaceholderAPI Expansion (`%blocktalearena_*%`)',
        },
        {
          type: 'table',
          headers: ['Placeholder', 'Description', 'Example Output'],
          rows: [
            ['`%blocktalearena_queue_size%`', 'Players currently searching 1v1 queue', '`4`'],
            ['`%blocktalearena_active_matches%`', 'Live duels currently running', '`2`'],
            ['`%blocktalearena_champion_name%`', '#1 Leaderboard champion username', '`cengiz1x`'],
            ['`%blocktalearena_champion_rating%`', '#1 Leaderboard champion ELO rating', '`1542`'],
            ['`%blocktalearena_rating%`', 'Player current ELO rating', '`1184`'],
            ['`%blocktalearena_peak%`', 'Player highest peak ELO', '`1240`'],
            ['`%blocktalearena_wins%` / `_losses%`', 'Total ranked wins / losses', '`18` / `5`'],
            ['`%blocktalearena_win_rate%`', 'Win percentage (`%`)', '`78%`'],
            ['`%blocktalearena_streak%` / `_best_streak%`', 'Current / best win streak', '`3` / `7`'],
            ['`%blocktalearena_rank%`', 'Leaderboard position', '`#4`'],
            ['`%blocktalearena_tier%` / `_tier_id%`', 'Division name (`Gold II`) or tier id (`gold`)', '`Gold II`'],
            ['`%blocktalearena_tier_badge%`', 'Tier badge glyph for resource-pack HUDs', 'Glyph character'],
            ['`%blocktalearena_class%`', 'Selected arena class ID', '`mender`'],
            ['`%blocktalearena_coins%`', 'Internal arena coins balance', '`950`'],
            ['`%blocktalearena_in_queue%` / `_in_match%`', 'Boolean status flags', '`true` / `false`'],
            ['`%blocktalearena_ui_mode%`', 'Current UI preference', '`modern` / `classic`'],
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'BlockTaleArena',
      title: 'PlaceholderAPI & Değişkenler',
      description: 'Tab, scoreboard ve hologramlarda kullanabileceğiniz tüm %blocktalearena_*% yer tutucuları.',
      blocks: [
        {
          type: 'heading',
          id: 'papi',
          level: 2,
          text: 'PlaceholderAPI Değişkenleri (`%blocktalearena_*%`)',
        },
        {
          type: 'table',
          headers: ['Placeholder', 'Açıklama', 'Örnek Çıktı'],
          rows: [
            ['`%blocktalearena_queue_size%`', 'Sırada rakip bekleyen oyuncu sayısı', '`4`'],
            ['`%blocktalearena_active_matches%`', 'Anlık devam eden canlı düello sayısı', '`2`'],
            ['`%blocktalearena_champion_name%`', 'Sıralama 1. oyuncusunun adı', '`cengiz1x`'],
            ['`%blocktalearena_champion_rating%`', 'Sıralama 1. oyuncusunun ELO puanı', '`1542`'],
            ['`%blocktalearena_rating%`', 'Oyuncunun güncel ELO puanı', '`1184`'],
            ['`%blocktalearena_peak%`', 'Ulaşılan en yüksek ELO rekoru', '`1240`'],
            ['`%blocktalearena_wins%` / `_losses%`', 'Toplam galibiyet / mağlubiyet sayısı', '`18` / `5`'],
            ['`%blocktalearena_win_rate%`', 'Kazanma yüzdesi', '`78%`'],
            ['`%blocktalearena_streak%` / `_best_streak%`', 'Mevcut / en iyi kazanma serisi', '`3` / `7`'],
            ['`%blocktalearena_rank%`', 'Genel sıralama sırası', '`#4`'],
            ['`%blocktalearena_tier%` / `_tier_id%`', 'Görünen lig (`Altin II`) veya kimlik (`gold`)', '`Altin II`'],
            ['`%blocktalearena_tier_badge%`', 'HUD uyumlu lig rozeti karakteri', 'Rozet karakteri'],
            ['`%blocktalearena_class%`', 'Seçili sınıf kimliği', '`mender`'],
            ['`%blocktalearena_coins%`', 'Dahili arena coin bakiyesi', '`950`'],
            ['`%blocktalearena_in_queue%` / `_in_match%`', 'Sırada veya maçta olma durumu', '`true` / `false`'],
            ['`%blocktalearena_ui_mode%`', 'Seçili menü modu', '`modern` / `classic`'],
          ],
        },
      ],
    },
  },
];
