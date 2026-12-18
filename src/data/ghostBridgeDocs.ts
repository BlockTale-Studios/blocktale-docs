import { DocPage } from './types';

export const GHOST_BRIDGE_DOCS: DocPage[] = [
  {
    slug: 'gb-overview',
    resource: 'ghostbridge',
    groupKey: 'ghostbridge',
    icon: 'network',
    en: {
      eyebrow: 'GhostBridge',
      title: 'Overview & Multi-Server Sync',
      description: 'Mirror players, skins, poses, blocks, doors, chest inventories, mobs, dropped items, and PvP hits across 2 to 6+ Paper / Leaf / Folia servers.',
      blocks: [
        {
          type: 'p',
          text: '**GhostBridge** creates the illusion of one unified world across multiple independent Paper, Leaf, or Folia `26.2+` servers (shards) using native region/entity schedulers. Players running on Server 1, Server 2, Server 3, and Server 6+ see each other move smoothly in real time via lightweight NMS packet entities and Redis Pub/Sub — with **zero local world entity bloat**.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Built for 2, 3, 4, 5, 6+ Servers Simultaneously',
          body: [
            'Yes — GhostBridge natively supports **any number of shard servers** connected to one Redis instance. Every packet carries its origin `server-id`, local clone guards suppress duplicate ghosts during proxy server switches, and quit events are scoped by `server-id` so stale quits never despawn active players on a new shard.',
          ],
        },
        {
          type: 'heading',
          id: 'synced-mechanics',
          level: 2,
          text: 'What Gets Mirrored',
        },
        {
          type: 'table',
          headers: ['System', 'Sync Direction', 'Implementation Details'],
          rows: [
            ['Players & Live Poses', 'All ↔ All', 'Position, yaw/pitch, Mojang skin textures, 6 armor/hand slots (cached delta encoding), sneaking, sprinting, swimming, elytra gliding, and arm swings'],
            ['Last Location Restore', 'Redis Persistent', 'Saves player world/coordinates/yaw/pitch on quit, world change, and movement; restores asynchronously on join across shards (`sync.last-location`)'],
            ['Time & Weather Cycle', 'Authority → Followers', 'Syncs daylight cycle, full/day world time (anti-flicker drift threshold), rain/thunder, storm duration, and game rules (`ADVANCE_TIME` / `ADVANCE_WEATHER`)'],
            ['Cross-Server Combat', 'Any → Owner Server', 'Attacker reach, attack cooldown, crit check, Knockback enchantments, hurt animation & sound verified server-side via `HitData`'],
            ['Blocks & Interactions', 'All ↔ All', 'Place/break updates plus doors, trapdoors, gates, levers, and buttons snapped immediately after interact tick'],
            ['Containers & Lids', 'All ↔ All (Redis Hash)', 'Chests/double chests/barrels sync inventory items + open/close lid animations with timestamped cache protection against duplication'],
            ['Multi-World Auto Discovery', 'Dynamic WorldPolicy', 'Default `worlds.mode: all` automatically mirrors every loaded world (including Multiverse-Core / runtime worlds via `WorldLoadEvent`) while allowing wildcard exclusions (`dungeon_*`)'],
            ['HuskHomes & TP Sync', 'Conflict-Free Yield', 'Detects HuskHomes/EssentialsX cross-server `/tpa`, `/home`, `/warp`, `/tp` on join and yields automatically; also ships `/ghostbridge tp <player>`'],
            ['Performance & Diagnostics', 'Main-Thread Safe', 'Delta-cached entity NBT/equipment encoding (zero GZIP overhead on idle mobs), off-thread JSON serialization, and `/ghostbridge status`'],
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'GhostBridge',
      title: 'Genel Bakış ve Çoklu Sunucu Aynalama',
      description: '2’den 6+ Paper, Leaf veya Folia sunucusuna kadar oyuncuları, skinleri, pozları, blokları, sandıkları, mobları, yerdeki eşyaları ve hasarı anlık senkronize edin.',
      blocks: [
        {
          type: 'p',
          text: '**GhostBridge**, yerleşik region/entity scheduler mimarisiyle bağımsız Paper, Leaf ve Folia `26.2+` sunucularındaki oyuncuları tek dünyadaymış gibi birbirine gösterir. Sunucu-1, Sunucu-2, Sunucu-3… hatta 6 sunucuda birden oynayan kullanıcılar; Redis Pub/Sub ve paket bazlı ghost varlıkları sayesinde birbirini gerçek zamanlı görür, sandıklara erişir ve birbirine vurabilir.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '3, 4, 5, 6+ Sunucuyla Aynı Anda Kullanım',
          body: [
            'Evet — GhostBridge tek bir Redis ağına bağlı **sınırsız sayıda sunucuyu (2, 3, 4, 5, 6+)** destekler. Her mesaj kaynak `server-id` etiketi taşır; proxy üzerinden sunucu değiştiren oyuncular için yerel klon engeli ve sunucu-bazlı çıkış doğrulaması (`serverId|uuid`) devreye girer, eski sunucu gecikmesi aktif oyuncunun ghost’unu silmez.',
          ],
        },
        {
          type: 'heading',
          id: 'synced-mechanics',
          level: 2,
          text: 'Neler Senkronize Edilir?',
        },
        {
          type: 'table',
          headers: ['Sistem', 'Senkron Yönü', 'Teknik Detaylar'],
          rows: [
            ['Oyuncu & Canlı Pozlar', 'Tümü ↔ Tümü', 'Konum, kafa dönüşü, skin dokusu, önbellekli 6 ekipman slotu, eğilme, koşma, yüzme, elytra uçuşu ve el/kol sallama (`SWING`)'],
            ['Son Konum Aktarımı', 'Kalıcı Redis Kaydı', 'Çıkışta, dünya değişiminde ve harekette oyuncunun son dünyasını/koordinatını kaydeder; sunucu değiştirirken otomatik ışınlar (`sync.last-location`)'],
            ['Saat & Hava Durumu', 'Ana Sunucu → Takipçiler', 'Gündüz/gece döngüsü, yağmur/fırtına, süreler ve `ADVANCE_TIME` / `ADVANCE_WEATHER` kurallarını titreme olmadan senkronize eder'],
            ['Sunucular Arası Savaş', 'Saldıran → Hedef Sunucu', 'Erişim mesafesi, saldırı bekleme süresi, kritik vuruş, Savurma büyüsü, hasar animasyonu ve ses paketi'],
            ['Blok & Etkileşimler', 'Tümü ↔ Tümü', 'Blok koyma/kırma yanında kapılar, tuzak kapıları, çit kapıları, şalter ve buton durumları'],
            ['Sandık İçeriği & Kapak', 'Tümü ↔ Tümü (Redis Hash)', 'Tek/çift sandık & varil envanteri + açılma/kapanma kapağı animasyonu; zaman damgalı dupe önleme önbelleği'],
            ['Mob & Düşen Eşyalar', 'Sahip → Diğer Sunucular', 'Normal moblar, bebek durumu, yanma/parlama, özel isim, önbellekli mob ekipmanı ve yerdeki eşyalar (otomatik stale temizliği)'],
            ['Çoklu Dünya Otomatik Algılama', 'Dinamik WorldPolicy', 'Varsayılan `worlds.mode: all` Multiverse dahil yüklenen tüm dünyaları otomatik senkronize eder; özel dünyalar wildcard ile (`dungeon_*`) hariç tutulabilir'],
            ['HuskHomes & TPA/TP Uyumu', 'Akıllı Öncelik', 'Sunucu değişiminde HuskHomes (`/tpa`, `/home`, `/warp`) ışınlanmasını algılayıp geri çekmeyi durdurur; ayrıca `/ghostbridge tp <oyuncu>` komutu içerir'],
            ['Performans & Teşhis', 'Ana Thread Dostu', 'Ekipman/NBT değişim önbelleği, thread dışı JSON serileştirme ve Redis gecikme ölçen `/ghostbridge status` komutu'],
          ],
        },
      ],
    },
  },
  {
    slug: 'gb-install',
    resource: 'ghostbridge',
    groupKey: 'ghostbridge',
    icon: 'server',
    en: {
      eyebrow: 'GhostBridge',
      title: 'Multi-Server Setup (2 to 6+ Nodes)',
      description: 'How to wire Velocity/BungeeCord, Paper shards, shared world seeds, and Redis Pub/Sub safely.',
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: 'Install Redis / Valkey',
              body: 'Run one central Redis server accessible by all Paper nodes on your internal LAN/private network (`127.0.0.1` for local tests or private VPC IP in production). Always configure a strong Redis `requirepass` in production.',
            },
            {
              title: 'Prepare Matching Worlds on Each Server',
              body: 'By default (`worlds.mode: all`), GhostBridge **automatically mirrors every loaded world** (including Overworld, Nether, End, and any custom Multiverse-Core / runtime world loaded via `WorldLoadEvent`). If you want certain private worlds (like `dungeon_*` or `arena_*`) excluded, list them under `worlds.exclude:`.',
            },
            {
              title: 'Deploy GhostBridge.jar With Unique server-id',
              body: 'Put `GhostBridge-1.0.0.jar` in each server’s `plugins/` folder and run `/ghostbridge status` to inspect live Redis latency and discovered worlds.',
              code: {
                lang: 'yaml',
                value: 'server-id: "node-3"\nworlds:\n  mode: all\n  exclude:\n    - dungeon_*\n    - arena_temp\ntick-interval: 2',
              },
            },
          ],
        },
        {
          type: 'heading',
          id: 'huskhomes-tpa',
          level: 2,
          text: 'Using HuskHomes (/tpa, /tp, /home) With GhostBridge',
        },
        {
          type: 'p',
          text: 'GhostBridge ghosts are hidden from the vanilla Tab list (`listed=false`) so proxy/teleport plugins control player discovery cleanly. Follow these two rules for seamless `/tpa` and `/home` teleports across servers:',
        },
        {
          type: 'list',
          items: [
            '**Enable HuskHomes Cross-Server Mode:** Set `cross_server: enabled: true` (with MySQL + Redis/PluginMessage broker) inside HuskHomes on Velocity and all backend Paper shards so `/tpa <player>` reaches players on any shard.',
            '**Keep External Teleport Yield Enabled:** `last-location.respect-external-teleports: true` (default) prevents GhostBridge from pulling players back to their old disconnect spot when HuskHomes handles a cross-server `/tpa`, `/home`, or `/warp`.',
            '**Alternative Built-in Command:** Admins/staff can also teleport directly to any ghost across shards without HuskHomes using `/ghostbridge tp <player>`.',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Do Not Share `server-id` Across Two Servers',
          body: [
            'If two servers use the exact same `server-id`, each ignores the other’s Redis broadcasts (`if (serverId.equals(state.server())) return;`) and ghosts will not appear between those two nodes.',
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'GhostBridge',
      title: 'Kurulum (2, 3, 4, 5, 6+ Sunucu)',
      description: 'Velocity altında birden fazla Paper sunucusunu tek Redis üzerinden güvenli şekilde bağlama adımları.',
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: 'Merkezi Redis Sunucusunu Başlatın',
              body: 'Tüm Paper sunucularının düşük gecikmeyle erişebildiği tek bir Redis (veya Valkey) sunucusu kurun. Prodüksiyon ortamında mutlaka Redis şifresi belirleyin.',
            },
            {
              title: 'Otomatik Dünya Algılama & Özel Dünyalar',
              body: 'Varsayılan `worlds.mode: all` ayarı sayesinde GhostBridge tüm yüklü dünyaları (`world`, Nether, End ve Multiverse-Core ile sonradan açılan özel dünyalar dahil) **ekstra ayar gerektirmeden** otomatik senkronize eder. Sadece izole kalmasını istediğiniz dünyaları (`dungeon_*`, `arena_*`) `worlds.exclude:` listesine yazmanız yeterlidir.',
            },
            {
              title: 'Her Sunucuya Benzersiz server-id Verin',
              body: '`GhostBridge-1.0.0.jar` dosyasını tüm sunucuların `plugins/` klasörüne atın ve `/ghostbridge status` komutuyla Redis ping gecikmesi ile algılanan dünyaları kontrol edin.',
              code: {
                lang: 'yaml',
                value: 'server-id: "sunucu-3"\nworlds:\n  mode: all\n  exclude:\n    - dungeon_*\n    - arena_temp\ntick-interval: 2',
              },
            },
          ],
        },
        {
          type: 'heading',
          id: 'huskhomes-tpa',
          level: 2,
          text: 'HuskHomes (/tpa, /tp, /home) ile Birlikte Kullanım',
        },
        {
          type: 'p',
          text: 'GhostBridge sanal oyuncuları Tab listesinde gizli tutar (`listed=false`), böylece HuskHomes veya proxy eklentileriyle çakışmaz. Sunucular arası `/tpa` ve `/home` işlemlerinin sorunsuz çalışması için şu 3 nokta uygulanmalıdır:',
        },
        {
          type: 'list',
          items: [
            '**HuskHomes Cross-Server Modunu Açın:** HuskHomes `config.yml` içinde `cross_server: enabled: true` (MySQL + Redis/Velocity broker) aktif olduğunda başka sunucudaki oyunculara doğrudan `/tpa`, `/tpahere` ve `/tp` atılır.',
            '**Harici Işınlanma Önceliğini Açık Tutun:** GhostBridge `last-location.respect-external-teleports: true` ayarı varsayılan olarak aktiftir. Bir oyuncu HuskHomes `/tpa` veya `/home` ile sunucu değiştirdiğinde GhostBridge son çıkış konumuna geri ışınlamaz, HuskHomes’a öncelik verir.',
            '**Yerleşik Alternatif Komut:** Yetkililer veya ek eklenti kurmak istemeyenler `/ghostbridge tp <oyuncu>` komutuyla başka sunucudaki herhangi bir hayalet oyuncunun yanına tek komutla ışınlanabilir.',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Aynı server-id Kullanmayın',
          body: [
            'İki sunucu aynı `server-id` değerini paylaşırsa eklenti gelen paketleri kendisinden sanıp yok sayar. Örn: `hub-1`, `hub-2`, `hub-3`, `hub-4`, `hub-5`, `hub-6` şeklinde adlandırın.',
          ],
        },
      ],
    },
  },
  {
    slug: 'gb-config',
    resource: 'ghostbridge',
    groupKey: 'ghostbridge',
    icon: 'sliders',
    en: {
      eyebrow: 'GhostBridge',
      title: 'Configuration (config.yml)',
      description: 'Full YAML reference for tick rates, sync module toggles, and Redis connection settings.',
      blocks: [
        {
          type: 'tabs',
          items: [
            {
              label: 'Server 1 (Primary)',
              filename: 'plugins/GhostBridge/config.yml',
              lang: 'yaml',
              code: `role: authority
server-id: auth-1
worlds:
  mode: all
  include:
    - world
    - world_nether
    - world_the_end
  exclude: []
tick-interval: 2
sync:
  blocks: true
  containers: true
  entities: true
  combat: true
  last-location: true
  time: true
  weather: true
  use-item: true
  block-damage: true
last-location:
  respect-external-teleports: true
environment:
  authority: auto
redis:
  host: 127.0.0.1
  port: 6379
  password: ""`,
            },
            {
              label: 'Server 2 / 3..6',
              filename: 'plugins/GhostBridge/config.yml',
              lang: 'yaml',
              code: `role: showcase
server-id: node-2
worlds:
  mode: all
  include:
    - world
    - world_nether
    - world_the_end
  exclude: []
tick-interval: 2
sync:
  blocks: true
  containers: true
  entities: true
  combat: true
  last-location: true
  time: true
  weather: true
  use-item: true
  block-damage: true
last-location:
  respect-external-teleports: true
environment:
  authority: auto
redis:
  host: 127.0.0.1
  port: 6379
  password: ""`,
            },
          ],
        },
        {
          type: 'table',
          headers: ['Key', 'Default', 'Description'],
          rows: [
            ['`role`', '`authority`', 'Use `authority` on your primary world clock node and `showcase` on secondary shard nodes'],
            ['`server-id`', '`auth-1`', 'Unique identifier for this node across the entire Redis cluster'],
            ['`worlds.mode`', '`all`', '`all` syncs every loaded world automatically (Multiverse/custom worlds included); `whitelist` syncs only `worlds.include` patterns'],
            ['`worlds.include`', '`[world, world_nether, world_the_end]`', 'World names or glob patterns (`mine_*`) mirrored when `worlds.mode: whitelist`'],
            ['`worlds.exclude`', '`[]`', 'World names or glob patterns (`dungeon_*`, `arena_*`) excluded from mirroring in both modes'],
            ['`tick-interval`', '`2`', 'Sync broadcast interval in server ticks (`1` = 20Hz ultra-smooth, `2` = 10Hz balanced)'],
            ['`sync.blocks`', '`true`', 'Toggles mirroring of block place/break, doors, trapdoors, gates, levers, and buttons'],
            ['`sync.containers`', '`true`', 'Toggles chest/barrel inventory state persistence & open/close lid animations'],
            ['`sync.entities`', '`true`', 'Toggles non-player mobs and dropped item stacks across servers'],
            ['`sync.combat`', '`true`', 'Toggles cross-server melee attacks, cooldown/crit verification & knockback'],
            ['`sync.last-location`', '`true`', 'Saves player world/coords in Redis and restores them when switching or rejoining'],
            ['`last-location.respect-external-teleports`', '`true`', 'Yields automatically whenever HuskHomes/EssentialsX `/tpa`, `/home`, `/warp`, `/tp` moves a joining player'],
            ['`sync.time`', '`true`', 'Mirrors full world time & `ADVANCE_TIME` rule from environment authority'],
            ['`sync.weather`', '`true`', 'Mirrors rain, thunder, storm durations & `ADVANCE_WEATHER` rule'],
            ['`sync.use-item`', '`true`', 'Syncs bow pulling, shield blocking, eating/drinking, crossbow, trident & spyglass hand animations (`1.21.4–26.2`)'],
            ['`sync.block-damage`', '`true`', 'Syncs live block-breaking crack stages (`ClientboundBlockDestructionPacket`, `0–9`) across servers'],
            ['`environment.authority`', '`auto`', '`auto` publishes time/weather when `role: authority` and follows when `role: showcase` (`true`/`false` overrides)'],
          ],
        },
        {
          type: 'heading',
          id: 'gb-commands',
          level: 2,
          text: 'Admin Commands (`/ghostbridge`)',
        },
        {
          type: 'table',
          headers: ['Command', 'Permission', 'Description'],
          rows: [
            ['`/ghostbridge status` (`/gb`, `/ghost`)', '`ghostbridge.admin`', 'Measures live Redis latency (`ms`), lists `WorldPolicy` synced worlds, ghost counts, and HuskHomes yield status'],
            ['`/ghostbridge tp <player>`', '`ghostbridge.tp`', 'Teleports you to a player across any synced shard using BungeeCord/Velocity `Connect` + Redis `ghost:pending_tp`'],
            ['`/ghostbridge reload`', '`ghostbridge.admin`', 'Cleanly restarts Redis Pub/Sub & listeners with updated `config.yml` settings without duplicate tasks'],
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'GhostBridge',
      title: 'Yapılandırma (config.yml)',
      description: 'Tik aralığı, senkron modül anahtarları ve Redis bağlantı ayarları referansı.',
      blocks: [
        {
          type: 'tabs',
          items: [
            {
              label: 'Sunucu 1 (Ana Saat/Hava)',
              filename: 'plugins/GhostBridge/config.yml',
              lang: 'yaml',
              code: `role: authority
server-id: auth-1
worlds:
  mode: all
  include:
    - world
    - world_nether
    - world_the_end
  exclude: []
tick-interval: 2
sync:
  blocks: true
  containers: true
  entities: true
  combat: true
  last-location: true
  time: true
  weather: true
  use-item: true
  block-damage: true
last-location:
  respect-external-teleports: true
environment:
  authority: auto
redis:
  host: 127.0.0.1
  port: 6379
  password: ""`,
            },
            {
              label: 'Sunucu 2 / 3..6',
              filename: 'plugins/GhostBridge/config.yml',
              lang: 'yaml',
              code: `role: showcase
server-id: node-2
worlds:
  mode: all
  include:
    - world
    - world_nether
    - world_the_end
  exclude: []
tick-interval: 2
sync:
  blocks: true
  containers: true
  entities: true
  combat: true
  last-location: true
  time: true
  weather: true
  use-item: true
  block-damage: true
last-location:
  respect-external-teleports: true
environment:
  authority: auto
redis:
  host: 127.0.0.1
  port: 6379
  password: ""`,
            },
          ],
        },
        {
          type: 'table',
          headers: ['Anahtar', 'Varsayılan', 'Açıklama'],
          rows: [
            ['`role`', '`authority`', 'Ana saat/hava durumu sunucusuna `authority`, diğer düğümlere `showcase` yazın'],
            ['`server-id`', '`auth-1`', 'Bu sunucuyu ağdaki diğer tüm sunuculardan ayıran benzersiz kimlik'],
            ['`worlds.mode`', '`all`', '`all` tüm yüklü dünyaları otomatik senkronlar (Multiverse dahil); `whitelist` yalnızca `include` listesini alır'],
            ['`worlds.include`', '`[world, world_nether, world_the_end]`', '`whitelist` modunda eşlenecek dünya isimleri veya wildcard desenleri (`maden_*`)'],
            ['`worlds.exclude`', '`[]`', 'İki modda da senkron dışında bırakılacak özel dünyalar veya wildcard (`dungeon_*`, `arena_*`)'],
            ['`tick-interval`', '`2`', 'Konum yayın sıklığı (`1` = saniyede 20 paket, `2` = saniyede 10 paket)'],
            ['`sync.blocks`', '`true`', 'Blok koyma/kırma ve kapı/şalter/buton etkileşim aynalamasını açar'],
            ['`sync.containers`', '`true`', 'Sandık/varil envanteri ve kapak animasyonu senkronunu yönetir'],
            ['`sync.entities`', '`true`', 'Mobların ve yerdeki eşyaların sunucular arası yansımasını yönetir'],
            ['`sync.combat`', '`true`', 'Sunucular arası melee PvP / PvE hasar ve savurma aktarımını yönetir'],
            ['`sync.last-location`', '`true`', 'Oyuncunun son dünya/koordinat bilgisini Redis’te saklar ve girişte oraya ışınlar'],
            ['`last-location.respect-external-teleports`', '`true`', 'HuskHomes/EssentialsX `/tpa`, `/home`, `/warp` ışınlamalarında çakışmayı önleyip dış ışınlanmaya öncelik verir'],
            ['`sync.time`', '`true`', 'Gündüz/gece saatini ve `ADVANCE_TIME` kuralını senkronize eder'],
            ['`sync.weather`', '`true`', 'Yağmur, gök gürültülü fırtına ve sürelerini senkronize eder'],
            ['`sync.use-item`', '`true`', 'Yay germe, kalkan tutma, yemek yeme/iksir içme, üçlü mızrak ve dürbün animasyonlarını eşitler (`1.21.4–26.2`)'],
            ['`sync.block-damage`', '`true`', 'Blok kırma çatlak aşamalarını (`ClientboundBlockDestructionPacket`, `0–9`) karşı sunucuda canlı gösterir'],
            ['`environment.authority`', '`auto`', '`auto` iken sadece `role: authority` saat/hava durumu yayınlar (`true`/`false` zorlanabilir)'],
          ],
        },
        {
          type: 'heading',
          id: 'gb-commands',
          level: 2,
          text: 'Yönetici Komutları (`/ghostbridge`)',
        },
        {
          type: 'table',
          headers: ['Komut', 'Yetki', 'Açıklama'],
          rows: [
            ['`/ghostbridge status` (`/gb`, `/ghost`)', '`ghostbridge.admin`', 'Anlık Redis ping gecikmesini (`ms`), algılanan dünyaları, ghost sayılarını ve HuskHomes uyum durumunu gösterir'],
            ['`/ghostbridge tp <oyuncu>`', '`ghostbridge.tp`', 'Herhangi bir sunucudaki hayalet oyuncunun yanına BungeeCord/Velocity `Connect` + Redis ile ışınlar'],
            ['`/ghostbridge reload`', '`ghostbridge.admin`', '`config.yml` ayarlarını yeniler, eski zamanlayıcıları sızdırmadan Redis köprüsünü tazeler'],
          ],
        },
      ],
    },
  },
  {
    slug: 'gb-api',
    resource: 'ghostbridge',
    groupKey: 'ghostbridge',
    icon: 'webhook',
    en: {
      eyebrow: 'GhostBridge',
      title: 'Ghost REST API',
      description: 'Standalone Java JAR HTTP microservice exposing live cross-server player states with constant-time token verification and IP allowlist.',
      blocks: [
        {
          type: 'p',
          text: '**GhostAPI-1.0.0.jar** is a standalone Java `21+` microservice (zero Node.js required, safe for ProGuard/bytecode obfuscation) that reads the live `ghost:players` hash from Redis and serves authenticated JSON endpoints for web panels, Discord bots, or stores. On first launch it auto-generates `config.properties` with a cryptographically random `api-key`.',
        },
        {
          type: 'heading',
          id: 'api-env',
          level: 2,
          text: 'Configuration & Environment Variables',
        },
        {
          type: 'table',
          headers: ['Env Var / Property', 'Default', 'Description'],
          rows: [
            ['`API_KEY` / `api-key`', '*(Auto-generated)*', 'Secret token verified in constant time via `x-api-key` or `Authorization: Bearer`'],
            ['`BIND_HOST` / `bind-host`', '`0.0.0.0`', 'HTTP network bind interface'],
            ['`PORT` / `port`', '`8080`', 'HTTP listen port'],
            ['`REDIS_HOST` / `redis-host`', '`127.0.0.1`', 'Redis server hostname'],
            ['`REDIS_PORT` / `redis-port`', '`6379`', 'Redis server port (match GhostBridge Redis port e.g. `6380`)'],
            ['`REDIS_PASSWORD` / `redis-password`', '*(empty)*', 'Redis password if enabled'],
            ['`ALLOWED_IPS` / `allowed-ips`', '*(empty)*', 'Optional comma-separated IP allowlist (`403` otherwise)'],
            ['`CORS_ORIGIN` / `cors-origin`', '*(empty)*', 'Optional CORS origin header (e.g. `https://panel.example.com`)'],
          ],
        },
        {
          type: 'heading',
          id: 'api-endpoints',
          level: 2,
          text: 'Endpoints',
        },
        {
          type: 'table',
          headers: ['Method & Path', 'Auth', 'Response'],
          rows: [
            ['`GET /health`', 'Public', '`200 { "ok": true }` when Redis answers `PONG`, else `503`'],
            ['`GET /players`', '`x-api-key` / `Bearer`', '`{ "count": N, "players": [...] }` with all online players across every shard'],
            ['`GET /players/:uuid`', '`x-api-key` / `Bearer`', 'Returns single `PlayerState` JSON object or `404`'],
            ['`GET /players/by-name/:name`', '`x-api-key` / `Bearer`', 'Case-insensitive player lookup across all synced shards'],
          ],
        },
        {
          type: 'code',
          filename: 'Terminal',
          lang: 'bash',
          code: `java -jar GhostAPI-1.0.0.jar
API_KEY="your-secret-key" REDIS_PORT=6380 PORT=8080 java -jar GhostAPI-1.0.0.jar

curl -H "x-api-key: your-secret-key" http://127.0.0.1:8080/players`,
        },
      ],
    },
    tr: {
      eyebrow: 'GhostBridge',
      title: 'Ghost REST API',
      description: 'Obfuscation uyumlu bağımsız Java JAR ile sunucular arası anlık oyuncu verilerini güvenli HTTP JSON uçlarından okuyun.',
      blocks: [
        {
          type: 'p',
          text: '**GhostAPI-1.0.0.jar**, Node.js gerektirmeyen ve Java obfuscator (ProGuard vb.) ile paketlenebilen bağımsız bir Java `21+` servisidir. GhostBridge düğümlerinin Redis `ghost:players` hash’ine yazdığı canlı oyuncu durumlarını web panelleri veya Discord botları için sunar. İlk açılışta rastgele güvenli `api-key` içeren `config.properties` dosyasını otomatik oluşturur.',
        },
        {
          type: 'heading',
          id: 'api-env',
          level: 2,
          text: 'Yapılandırma & Ortam Değişkenleri',
        },
        {
          type: 'table',
          headers: ['Env / Ayar Anahtarı', 'Varsayılan', 'Açıklama'],
          rows: [
            ['`API_KEY` / `api-key`', '*(Otomatik üretilir)*', '`x-api-key` veya `Authorization: Bearer` başlığıyla sabit-zamanlı doğrulanan gizli anahtar'],
            ['`BIND_HOST` / `bind-host`', '`0.0.0.0`', 'HTTP dinleme arayüzü'],
            ['`PORT` / `port`', '`8080`', 'HTTP dinleme portu'],
            ['`REDIS_HOST` / `redis-host`', '`127.0.0.1`', 'Redis sunucu adresi'],
            ['`REDIS_PORT` / `redis-port`', '`6379`', 'Redis portu (GhostBridge ile aynı olmalı, ör. `6380`)'],
            ['`REDIS_PASSWORD` / `redis-password`', '*(boş)*', 'Redis şifresi (varsa)'],
            ['`ALLOWED_IPS` / `allowed-ips`', '*(boş)*', 'Opsiyonel virgülle ayrılmış izinli IP listesi (`403` koruması)'],
            ['`CORS_ORIGIN` / `cors-origin`', '*(boş)*', 'Opsiyonel CORS kaynağı (ör. `https://panel.alanadin.com`)'],
          ],
        },
        {
          type: 'heading',
          id: 'api-endpoints',
          level: 2,
          text: 'API Uç Noktaları',
        },
        {
          type: 'table',
          headers: ['Yöntem & Yol', 'Yetki', 'Yanıt'],
          rows: [
            ['`GET /health`', 'Açık', 'Redis ping başarılıysa `200 { "ok": true }`, aksi halde `503` döner'],
            ['`GET /players`', '`x-api-key` / `Bearer`', 'Tüm sunuculardaki online oyuncuları `{ "count", "players" }` ile listeler'],
            ['`GET /players/:uuid`', '`x-api-key` / `Bearer`', 'Belirli oyuncunun `PlayerState` JSON kaydını veya `404` döner'],
            ['`GET /players/by-name/:name`', '`x-api-key` / `Bearer`', 'Büyük/küçük harf duyarsız kullanıcı adına göre oyuncu arar'],
          ],
        },
        {
          type: 'code',
          filename: 'Başlatma ve Örnek İstek',
          lang: 'bash',
          code: `java -jar GhostAPI-1.0.0.jar
API_KEY="gizli-anahtar" REDIS_PORT=6380 PORT=8080 java -jar GhostAPI-1.0.0.jar

curl -H "x-api-key: gizli-anahtar" http://127.0.0.1:8080/players`,
        },
      ],
    },
  },
];
