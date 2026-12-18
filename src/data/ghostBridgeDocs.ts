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
      description: 'Mirror players, skins, poses, blocks, doors, chest inventories, mobs, dropped items, and PvP hits across 2 to 6+ Paper servers.',
      blocks: [
        {
          type: 'p',
          text: '**GhostBridge** creates the illusion of one unified world across multiple independent Paper `26.2` servers (shards). Players running on Server 1, Server 2, Server 3, and Server 6+ see each other move smoothly in real time via lightweight NMS packet entities and Redis Pub/Sub — with **zero local world entity bloat**.',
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
            ['Multi-World Isolation', 'Per-World Viewers', 'Mirrors `mirror-worlds` (`world`, `world_nether`, `world_the_end`…); automatically despawns old-world ghosts when crossing portals'],
            ['Performance & Diagnostics', 'Main-Thread Safe', 'Delta-cached entity NBT/equipment encoding (zero GZIP overhead on idle mobs), off-thread JSON serialization, and `/ghostbridge status`'],
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'GhostBridge',
      title: 'Genel Bakış ve Çoklu Sunucu Aynalama',
      description: '2’den 6+ Paper sunucusuna kadar oyuncuları, skinleri, pozları, blokları, sandıkları, mobları, yerdeki eşyaları ve hasarı anlık senkronize edin.',
      blocks: [
        {
          type: 'p',
          text: '**GhostBridge**, bağımsız Paper `26.2` sunucularındaki oyuncuları tek dünyadaymış gibi birbirine gösterir. Sunucu-1, Sunucu-2, Sunucu-3… hatta 6 sunucuda birden oynayan kullanıcılar; Redis Pub/Sub ve paket bazlı ghost varlıkları sayesinde birbirini gerçek zamanlı görür, sandıklara erişir ve birbirine vurabilir.',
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
            ['Çoklu Dünya & Portal İzolasyonu', 'Dünya Bazlı Görünürlük', '`mirror-worlds` (`world`, `world_nether`, `world_the_end`) listesini aynı anda aynalar; portal geçişlerinde eski dünya ghostlarını temizler'],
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
              body: 'Give each Paper server (`shard-1` .. `shard-6`) matching world folder names (`world`, `world_nether`, `world_the_end`) so coordinates align 1-to-1 across dimensions.',
            },
            {
              title: 'Deploy GhostBridge.jar With Unique server-id',
              body: 'Put `GhostBridge-1.0.0.jar` in each server’s `plugins/` folder, list all dimensions under `mirror-worlds:`, and run `/ghostbridge status` to verify Redis latency and synced world counts.',
              code: {
                lang: 'yaml',
                value: 'server-id: "node-3"\nmirror-worlds:\n  - world\n  - world_nether\n  - world_the_end\ntick-interval: 2',
              },
            },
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
              title: 'Eşleşen Dünya Haritalarını Koyun',
              body: 'Tüm sunucularda (`node-1` … `node-6`) aynı dünya klasör adlarını (`world`, `world_nether`, `world_the_end`) ve aynı başlangıç haritasını kullanın.',
            },
            {
              title: 'Her Sunucuya Benzersiz server-id Verin',
              body: '`GhostBridge-1.0.0.jar` dosyasını tüm sunucuların `plugins/` klasörüne atın, `mirror-worlds:` listesini tanımlayın ve `/ghostbridge status` ile Redis gecikmesini test edin.',
              code: {
                lang: 'yaml',
                value: 'server-id: "sunucu-3"\nmirror-worlds:\n  - world\n  - world_nether\n  - world_the_end\ntick-interval: 2',
              },
            },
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
mirror-worlds:
  - world
  - world_nether
  - world_the_end
tick-interval: 2
sync:
  blocks: true
  containers: true
  entities: true
  combat: true
  last-location: true
  time: true
  weather: true
environment:
  authority: auto
redis:
  host: 127.0.0.1
  port: 6380
  password: ""`,
            },
            {
              label: 'Server 2 / 3..6',
              filename: 'plugins/GhostBridge/config.yml',
              lang: 'yaml',
              code: `role: showcase
server-id: node-2
mirror-worlds:
  - world
  - world_nether
  - world_the_end
tick-interval: 2
sync:
  blocks: true
  containers: true
  entities: true
  combat: true
  last-location: true
  time: true
  weather: true
environment:
  authority: auto
redis:
  host: 127.0.0.1
  port: 6380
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
            ['`mirror-worlds`', '`[world, world_nether, world_the_end]`', 'List of Bukkit world names mirrored simultaneously (legacy single `mirror-world` fallback also supported)'],
            ['`tick-interval`', '`2`', 'Sync broadcast interval in server ticks (`1` = 20Hz ultra-smooth, `2` = 10Hz balanced)'],
            ['`sync.blocks`', '`true`', 'Toggles mirroring of block place/break, doors, trapdoors, gates, levers, and buttons'],
            ['`sync.containers`', '`true`', 'Toggles chest/barrel inventory state persistence & open/close lid animations'],
            ['`sync.entities`', '`true`', 'Toggles non-player mobs and dropped item stacks across servers'],
            ['`sync.combat`', '`true`', 'Toggles cross-server melee attacks, cooldown/crit verification & knockback'],
            ['`sync.last-location`', '`true`', 'Saves player world/coords in Redis and restores them when switching or rejoining'],
            ['`sync.time`', '`true`', 'Mirrors full world time & `ADVANCE_TIME` rule from environment authority'],
            ['`sync.weather`', '`true`', 'Mirrors rain, thunder, storm durations & `ADVANCE_WEATHER` rule'],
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
            ['`/ghostbridge status` (`/gb`, `/ghost`)', '`ghostbridge.admin`', 'Measures live Redis latency (`ms`), lists `mirror-worlds`, ghost player/entity counts, and Environment role'],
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
mirror-worlds:
  - world
  - world_nether
  - world_the_end
tick-interval: 2
sync:
  blocks: true
  containers: true
  entities: true
  combat: true
  last-location: true
  time: true
  weather: true
environment:
  authority: auto
redis:
  host: 127.0.0.1
  port: 6380
  password: ""`,
            },
            {
              label: 'Sunucu 2 / 3..6',
              filename: 'plugins/GhostBridge/config.yml',
              lang: 'yaml',
              code: `role: showcase
server-id: node-2
mirror-worlds:
  - world
  - world_nether
  - world_the_end
tick-interval: 2
sync:
  blocks: true
  containers: true
  entities: true
  combat: true
  last-location: true
  time: true
  weather: true
environment:
  authority: auto
redis:
  host: 127.0.0.1
  port: 6380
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
            ['`mirror-worlds`', '`[world, world_nether, world_the_end]`', 'Aynı anda senkronize edilecek dünyalar listesi (tekli eski `mirror-world` anahtarını da geriye dönük destekler)'],
            ['`tick-interval`', '`2`', 'Konum yayın sıklığı (`1` = saniyede 20 paket, `2` = saniyede 10 paket)'],
            ['`sync.blocks`', '`true`', 'Blok koyma/kırma ve kapı/şalter/buton etkileşim aynalamasını açar'],
            ['`sync.containers`', '`true`', 'Sandık/varil envanteri ve kapak animasyonu senkronunu yönetir'],
            ['`sync.entities`', '`true`', 'Mobların ve yerdeki eşyaların sunucular arası yansımasını yönetir'],
            ['`sync.combat`', '`true`', 'Sunucular arası melee PvP / PvE hasar ve savurma aktarımını yönetir'],
            ['`sync.last-location`', '`true`', 'Oyuncunun son dünya/koordinat bilgisini Redis’te saklar ve girişte oraya ışınlar'],
            ['`sync.time`', '`true`', 'Gündüz/gece saatini ve `ADVANCE_TIME` kuralını senkronize eder'],
            ['`sync.weather`', '`true`', 'Yağmur, gök gürültülü fırtına ve sürelerini senkronize eder'],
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
            ['`/ghostbridge status` (`/gb`, `/ghost`)', '`ghostbridge.admin`', 'Anlık Redis ping gecikmesini (`ms`), aktif dünyaları (`mirror-worlds`), ghost sayılarını ve saat/hava rolünü gösterir'],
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
      description: 'Expose live cross-server player states, equipment, world, and server location over authenticated HTTP JSON.',
      blocks: [
        {
          type: 'p',
          text: 'The optional `ghost-api` Node.js microservice (`Express` + `ioredis`) reads the live `ghost:players` hash populated by GhostBridge nodes and serves real-time JSON endpoints for web dashboards, Discord bots, or external store frontends.',
        },
        {
          type: 'heading',
          id: 'api-env',
          level: 2,
          text: 'Environment Variables',
        },
        {
          type: 'table',
          headers: ['Variable', 'Default', 'Description'],
          rows: [
            ['`API_KEY`', '*(Required)*', 'Secret header token verified via `x-api-key`'],
            ['`PORT`', '`8080`', 'HTTP listen port'],
            ['`REDIS_HOST`', '`127.0.0.1`', 'Redis server hostname'],
            ['`REDIS_PORT`', '`6379`', 'Redis server port (match GhostBridge Redis port e.g. `6380`)'],
            ['`REDIS_PASSWORD`', '*(empty)*', 'Redis password if enabled'],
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
            ['`GET /health`', 'Public', '`{ "ok": true }` when Redis responds to `PING`'],
            ['`GET /players`', '`x-api-key`', '`{ "count": N, "players": [...] }` with all online players across every shard'],
            ['`GET /players/:uuid`', '`x-api-key`', 'Returns single `PlayerState` JSON object or `404`'],
            ['`GET /players/by-name/:name`', '`x-api-key`', 'Case-insensitive player lookup across all synced shards'],
          ],
        },
        {
          type: 'code',
          filename: 'Terminal',
          lang: 'bash',
          code: `API_KEY="your-secret-key" REDIS_PORT=6380 PORT=8080 node server.js

curl -H "x-api-key: your-secret-key" http://127.0.0.1:8080/players`,
        },
      ],
    },
    tr: {
      eyebrow: 'GhostBridge',
      title: 'Ghost REST API',
      description: 'Tüm sunuculardaki anlık oyuncu verilerini x-api-key korumalı JSON REST uçlarından okuyun.',
      blocks: [
        {
          type: 'p',
          text: '`ghost-api` (Node.js + `Express` + `ioredis`), GhostBridge’in Redis’teki `ghost:players` hash’ine yazdığı güncel oyuncu verilerini HTTP JSON servisi olarak sunar; web paneli veya Discord botları için idealdir.',
        },
        {
          type: 'heading',
          id: 'api-env',
          level: 2,
          text: 'Ortam Değişkenleri',
        },
        {
          type: 'table',
          headers: ['Değişken', 'Varsayılan', 'Açıklama'],
          rows: [
            ['`API_KEY`', '*(Zorunlu)*', '`x-api-key` başlığıyla doğrulanan gizli erişim anahtarı'],
            ['`PORT`', '`8080`', 'HTTP dinleme portu'],
            ['`REDIS_HOST`', '`127.0.0.1`', 'Redis sunucu adresi'],
            ['`REDIS_PORT`', '`6379`', 'Redis portu (GhostBridge ile aynı olmalı, ör. `6380`)'],
            ['`REDIS_PASSWORD`', '*(boş)*', 'Redis şifresi (varsa)'],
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
            ['`GET /health`', 'Açık', 'Redis ping başarılıysa `{ "ok": true }` döndürür'],
            ['`GET /players`', '`x-api-key`', 'Tüm sunuculardaki online oyuncuları `{ "count", "players" }` ile listeler'],
            ['`GET /players/:uuid`', '`x-api-key`', 'Belirli oyuncunun `PlayerState` JSON kaydını veya `404` döner'],
            ['`GET /players/by-name/:name`', '`x-api-key`', 'Büyük/küçük harf duyarsız kullanıcı adına göre oyuncu arar'],
          ],
        },
        {
          type: 'code',
          filename: 'Başlatma ve Örnek İstek',
          lang: 'bash',
          code: `API_KEY="gizli-anahtar" REDIS_PORT=6380 PORT=8080 node server.js

curl -H "x-api-key: gizli-anahtar" http://127.0.0.1:8080/players`,
        },
      ],
    },
  },
];
