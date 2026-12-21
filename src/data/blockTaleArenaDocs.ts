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
      description: 'Ranked 1v1 matchmaking with Modern RPG Dialog & Classic Chest UIs, animated 3D hero & rank sprites, Split VS intro overlays, and 100% YAML customization.',
      blocks: [
        {
          type: 'p',
          text: '**BlockTaleArena** is a competitive **1v1 Ranked Arena & Duels** plugin engineered for **Paper, Leaf, and Folia `26.2+`**. It combines an RPG Dialog interface (`1.21.6–26.x`) and a Dark-Slate Textured Chest menu (`1.21.4–26.x`) with live full-body player skins, animated 3D `.bbmodel` hero & rank artwork, cinematic Split Blue/Red VS intros, and full YAML customization.',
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
            '**Dual Modless UI System:** Automatically serves the **Modern RPG Dialog Hub** (`1.21.6–26.x`) or the **Classic Textured Chest Menu** (`1.21.4–26.x`), with per-player switching via `/arena mode` or 1-click Hub toggle.',
            '**Live Full-Body Skin Stage:** Displays the #1 Arena Champion dynamically on stage inside the Hub, plus real-time queued search timers (`SEARCHING MM:SS`).',
            '**Animated 3D Hero & Rank Models (`.bbmodel`):** Ships 5 custom class models (`Mender`, `Mage`, `Warrior`, `Ranger`, `Own Gear`) and 8 3D ELO tier crests rendered from `.bbmodel` assets with smooth cyclic animation.',
            '**Cinematic VS Intro & Bossbar HUD:** Transitions fighters via diamond wipe into a Split Blue vs Red matchup screen, FIGHT countdown, and live custom ELO/HP Bossbar.',
            '**100% Buyer-Editable YAML:** Configure all 8 ELO tiers & promotion commands in `ranks.yml`, kits/abilities/descriptions in `classes.yml`, Chest layouts/materials in `menus.yml`, win/loss reward commands in `config.yml`, and any custom `messages-<lang>.yml` locale.',
            '**Enterprise Persistence & Scaling:** Switch between `json`, `sqlite`, and `mysql` (HikariCP) with live migration (`/arena admin migrate`), plus optional Redis multi-server sync, Vault / PlayerPoints, and PlaceholderAPI (`%blocktalearena_*%`).',
            '**Embedded Pack Delivery & Export:** Built-in HTTP pack server handles `26.2` vs `1.21.4 legacy` and `EN` vs `TR` variants automatically, OR run `/arena pack export nexo|itemsadder` for 1-click integration.',
          ],
        },
        {
          type: 'heading',
          id: 'visual-gallery',
          level: 2,
          text: 'Visual Previews & In-Game UI Gallery',
        },
        {
          type: 'gallery',
          items: [
            {
              src: 'screenshots/arena-hub.png',
              title: 'RPG Arena Hub Canvas',
              caption: 'Full-body #1 Champion skin stage, live sort tabs (RATING, WINS, WIN %, STREAK), class filter, paginated leaderboard, and instant queue toggle.',
              badge: 'Modern UI',
              pixelated: true,
            },
            {
              src: 'screenshots/arena-classes.png',
              title: 'Animated Class Showcase',
              caption: 'Selectable 3D class cards with animated hero renders, offense/defense/mobility meters, custom ability details, and per-class mastery ELO.',
              badge: 'classes.yml',
              pixelated: true,
            },
            {
              src: 'screenshots/arena-ranks.png',
              title: 'ELO Ranked Ladder (8 Tiers)',
              caption: '3D Bronze through Grandmaster emblems, division I–III thresholds, coin bonuses, win-streak caps, and unlock progress.',
              badge: 'ranks.yml',
              pixelated: true,
            },
            {
              src: 'screenshots/arena-chest.png',
              title: '1.21.4 Textured Chest Menu',
              caption: 'Dark-slate custom-textured 54-slot chest fallback for 1.21.4–1.21.5 clients or Classic Mode toggle—fully remappable via menus.yml.',
              badge: 'Classic UI',
              pixelated: true,
            },
            {
              src: 'screenshots/arena-vs.png',
              title: 'Split Blue vs Red VS Intro',
              caption: 'Full-screen Split VS overlay with player avatars, selected class kits, ELO ratings, and diamond wipe transition.',
              badge: 'VS Overlay',
              pixelated: true,
            },
            {
              src: 'screenshots/arena-bossbar.png',
              title: 'Custom Match Bossbar HUD',
              caption: 'Real-time ELO tag, fighter head, opponent HP fill meter, and countdown clock displayed cleanly at the top of the screen.',
              badge: 'Match HUD',
              pixelated: true,
            },
            {
              src: 'screenshots/arena-hero-models.png',
              title: '3D Fighter .bbmodel Sprites',
              caption: 'Included custom Blockbench hero models for Mender, Mage, Warrior, Ranger, and Own Gear classes.',
              badge: '.bbmodel',
              pixelated: true,
            },
            {
              src: 'screenshots/arena-rank-models.png',
              title: '3D ELO Emblem .bbmodel Assets',
              caption: 'Custom 3D metallic, gem, and crowned Grandmaster crest models rendered directly inside menus and dialogs.',
              badge: '8 Emblems',
              pixelated: true,
            },
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'BlockTaleArena',
      title: 'Genel Bakış & Özellikler',
      description: 'Modern RPG Dialog & Klasik Sandık arayüzleri, animasyonlu 3D sınıf/lig modelleri, Split VS giriş ekranları ve tam YAML özelleştirmeli 1v1 Dereceli Arena.',
      blocks: [
        {
          type: 'p',
          text: '**BlockTaleArena**, **Paper, Leaf ve Folia `26.2+`** sunucuları için sıfır mod gereksinimiyle geliştirilmiş eksiksiz bir **1v1 Dereceli Arena ve Düello** eklentisidir. `1.21.6–26.x` istemcilere animasyonlu 3D `.bbmodel` modeller ve canlı oyuncu skini içeren **Modern RPG Dialog** ekranı sunarken, `1.21.4–26.x` oyunculara **Klasik Koyu Sandık Menüsü** sağlar; tüm sıralama, lig, kit ve menü düzeni YAML dosyalarından düzenlenir.',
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
            '**Çift Arayüz Motoru (Modsuz):** `1.21.6–26.x` oyunculara Modern RPG Dialog Hub ekranını, `1.21.4–26.x` veya Klasik Mod seçenlere özel texture’lı Sandık Menüsünü açar (`/arena mode` ile anlık geçiş).',
            '**Canlı Oyuncu Skini & Anlık Arama Sayacı:** Arenanın #1 şampiyonu sahnede canlı 3D tam gövde skiniyle görünür; kuyruğa girince arayüzde gerçek zamanlı `SEARCHING` / `ARANIYOR` sayacı işler.',
            '**Animasyonlu 3D Sınıf ve Lig Modelleri (`.bbmodel`):** 5 sınıf (`Mender`, `Mage`, `Warrior`, `Ranger`, `Own Gear`) ve 8 ELO ligi için 4 kareli animasyonlu `.bbmodel` görselleri dahildir.',
            '**Sinematik VS Ekranı & Özel Bossbar:** Eşleşme bulunduğunda elmas geçiş efektiyle Mavi/Kırmızı VS tanıtımı, `DÖVÜŞ` geri sayımı ve canlı ELO + Can Bossbar’ı görünür.',
            '**Müşteri Dostu %100 YAML Düzenleme:** Tüm 8 ELO ligini ve terfi komutlarını `ranks.yml`, sınıfları `classes.yml`, sandık slot/materyallerini `menus.yml`, kazanma/kaybetme komutlarını `config.yml` ve dilediğiniz dil dosyasını `messages-<dil>.yml` üzerinden kod bilmeden düzenleyin.',
            '**SQLite / MySQL & Redis Senkronizasyonu:** JSON ile başlayıp `/arena admin migrate mysql` ile canlı veri aktarın; Vault / PlayerPoints ekonomi köprüsü ve `%blocktalearena_*%` PlaceholderAPI desteği dahildir.',
            '**Otomatik Paket & Nexo/ItemsAdder Dışa Aktarımı:** Dahili HTTP sunucusu `26.2`/`1.21.4` ve `EN`/`TR` paketlerini otomatik gönderir; dilediğinizde `/arena pack export nexo|itemsadder` komutuyla tek tıkta paketinize aktarın.',
          ],
        },
        {
          type: 'heading',
          id: 'visual-gallery',
          level: 2,
          text: 'Oyun İçi Arayüz & Model Galerisi',
        },
        {
          type: 'gallery',
          items: [
            {
              src: 'screenshots/arena-hub.png',
              title: 'RPG Arena Hub Penceresi',
              caption: 'Canlı #1 Şampiyon skini, sıralama sekmeleri (RATING, WINS, WIN %, STREAK), sınıf filtresi, sayfalama ve tek tık kuyruk butonu.',
              badge: 'Modern UI',
              pixelated: true,
            },
            {
              src: 'screenshots/arena-classes.png',
              title: 'Animasyonlu 3D Sınıf Vitrini',
              caption: 'Seçilebilir 3D sınıf kartları, hücum/savunma/hız barları, özel yetenek açıklamaları ve sınıfa özel ELO istatistikleri.',
              badge: 'classes.yml',
              pixelated: true,
            },
            {
              src: 'screenshots/arena-ranks.png',
              title: '8 Kademeli ELO Lig Merdiveni',
              caption: 'Bronz’dan Büyük Usta’ya kadar 3D lig armaları, I–III alt kademeleri, coin bonus yüzdeleri ve seri ödül limitleri.',
              badge: 'ranks.yml',
              pixelated: true,
            },
            {
              src: 'screenshots/arena-chest.png',
              title: '1.21.4 Texture’lı Sandık Menüsü',
              caption: '1.21.4–1.21.5 istemciler veya Klasik Mod seçenler için `menus.yml` üzerinden tamamen düzenlenebilir 54 slotluk arena menüsü.',
              badge: 'Klasik UI',
              pixelated: true,
            },
            {
              src: 'screenshots/arena-vs.png',
              title: 'Mavi / Kırmızı Split VS Girişi',
              caption: 'Düello öncesi elmas silme geçişiyle açılan tam ekran VS kartı: oyuncu yüzleri, seçili sınıf kitleri ve güncel ELO puanları.',
              badge: 'VS Girişi',
              pixelated: true,
            },
            {
              src: 'screenshots/arena-bossbar.png',
              title: 'Özel Maç Bossbar Göstergesi',
              caption: 'Ekranın üstünde rakip kafası, anlık ELO, maç süresi ve dinamik can barı.',
              badge: 'Maç HUD',
              pixelated: true,
            },
            {
              src: 'screenshots/arena-hero-models.png',
              title: '3D Sınıf .bbmodel Modelleri',
              caption: 'Mender, Mage, Warrior, Ranger ve Own Gear için paket içinde hazır gelen Blockbench kahraman modelleri.',
              badge: '.bbmodel',
              pixelated: true,
            },
            {
              src: 'screenshots/arena-rank-models.png',
              title: '3D Lig Arması .bbmodel Modelleri',
              caption: 'Bronz’dan Büyük Usta’ya 8 ligin tümü için özel Blockbench arma dokuları.',
              badge: '8 Arma',
              pixelated: true,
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
          text: 'Edit showcase names/titles (`display-name`, `display-name-tr`, `title`, `title-tr`), descriptions (`description-1` / `-tr`, `description-2` / `-tr`), `armor-label`, `ability-label`, `max-health`, `walk-speed`, enchantments, potions, or custom right-click abilities (`HEALING_PULSE`, `ARCANE_BOLT`, `HEROIC_LEAP`). Built-in hero models each feature unique signature animations & VFX (Paladin blessing pulse, Mage arcane spell rings, Warrior roar & smash shockwave, Ranger bow draw & flying arrow). Add new class keys anytime and reload with `/arena reload`.',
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
          text: '`display-name`, `title`, `description-1`, `description-2`, `armor-label`, `ability-label` alanları ile bunların `-tr` Türkçe karşılıklarını, can (`max-health`), hız (`walk-speed`) ve özel sağ tık yeteneklerini (`HEALING_PULSE`, `ARCANE_BOLT`, `HEROIC_LEAP`) dilediğiniz gibi değiştirin. Yerleşik 3D sınıfların her biri kendine özgü animasyon ve partikül efektlerine sahiptir (Mender şifa dalgası, Mage arkana büyü halkaları, Warrior kükreme & yer sarsıntısı, Ranger yay germe ve uçan ok).',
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
