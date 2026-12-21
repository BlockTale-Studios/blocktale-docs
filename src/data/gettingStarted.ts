import { DocPage } from './types';

export const GETTING_STARTED_DOCS: DocPage[] = [
  {
    slug: 'welcome',
    resource: 'all',
    groupKey: 'getting-started',
    icon: 'rocket',
    en: {
      eyebrow: 'Getting Started',
      title: 'Welcome to BlockTale Docs',
      description: 'Official documentation, setup guides, configuration references, and API specs for BlockTale Studios plugins.',
      blocks: [
        {
          type: 'p',
          text: 'Welcome to the official BlockTale Studios documentation portal. Every configuration option, YAML layout key, permission node, and cross-server Redis schema for our Paper plugins is documented here.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Notice regarding leaked / nulled builds',
          body: [
            'BlockTale Studios provides support **only to verified license holders**. Requests involving leaked or redistributed JAR files will receive no technical support.',
            'Unofficial builds often inject malicious code into `plugin.yml` hooks or Redis credentials. Always verify SHA-256 hashes from your official store download.',
          ],
        },
        {
          type: 'heading',
          id: 'products',
          level: 2,
          text: 'Plugin Suite',
        },
        {
          type: 'cards',
          items: [
            {
              title: 'BlockTaleArena',
              badge: 'v1.0.0',
              description: 'Ranked 1v1 matchmaking with Modern RPG Dialog & Textured Chest UIs, animated 3D hero & rank sprites, Split VS intros, custom ELO tiers, SQLite/MySQL & Nexo export.',
              targetSlug: 'arena-overview',
              icon: 'swords',
            },
            {
              title: 'MerchantStalls',
              badge: 'v1.0.0',
              description: 'Player-owned market stalls with Skin NPCs, 3D floating showcases, Modern Dialog & Classic Chest GUIs, editable menus.yml, VIP permissions, PlaceholderAPI, Vault/PlayerPoints/Redis sync, and built-in RP server.',
              targetSlug: 'ms-overview',
              icon: 'store',
            },
            {
              title: 'GhostBridge',
              badge: 'v1.0.0',
              description: 'Zero-proxy multi-world entity/block mirroring across 2 to 6+ Paper servers: Overworld/Nether/End worlds, player skins, poses, swings, mobs, containers, weather/time, last location, and PvP hits.',
              targetSlug: 'gb-overview',
              icon: 'network',
            },
            {
              title: 'Menu Editor (menus.yml)',
              badge: 'Customizable',
              description: 'Move chest GUI slots, change materials, add filler glass borders, set custom item models, tooltip styles, and tune Modern Dialog widths entirely from YAML.',
              targetSlug: 'ms-menus',
              icon: 'layout',
            },
            {
              title: 'Ghost REST API',
              badge: 'HTTP + Redis',
              description: 'Lightweight standalone Java REST microservice exposing live cross-server player coordinates, equipment, and world presence over JSON.',
              targetSlug: 'gb-api',
              icon: 'webhook',
            },
          ],
        },
        {
          type: 'heading',
          id: 'requirements',
          level: 2,
          text: 'Server Requirements',
        },
        {
          type: 'table',
          headers: ['Component', 'Requirement', 'Notes'],
          rows: [
            ['Server Software', 'Paper / Leaf / Folia `26.2+`', 'Single hybrid JAR engineered for Paper, Leaf, and multi-threaded Folia regions'],
            ['Java Runtime', 'Java `21` – `25`', 'Compiled with Java 25 toolchain; Paper 26.2 requires Java 21/25'],
            ['Client Support', 'Minecraft `1.21.4` – `26.x`', 'Use ViaVersion + ViaBackwards for mixed client versions'],
            ['Redis', 'Redis `6+` / `7+` / Valkey', 'Required for GhostBridge; optional for MerchantStalls multi-server sync'],
            ['Economy', 'Vault / PlayerPoints (optional)', 'MerchantStalls hooks Vault or PlayerPoints automatically or uses Built-in Redis Coins'],
            ['Placeholders', 'PlaceholderAPI (optional)', 'Exposes `%merchantstalls_*%` variables for scoreboards, tabs, and holograms'],
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'Başlangıç',
      title: 'BlockTale Docs — Hoş Geldiniz',
      description: 'BlockTale Studios eklentileri için resmi kurulum rehberleri, yapılandırma referansları, menü düzenleme ve API dokümantasyonu.',
      blocks: [
        {
          type: 'p',
          text: 'BlockTale Studios resmi dokümantasyon portalına hoş geldiniz. Tüm Paper eklentilerimizin kurulum adımları, YAML ayar anahtarları, menü tasarım düzenleri, yetki düğümleri ve çoklu sunucu Redis şemaları burada yer alır.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Kaçak / Sızdırılmış Eklenti Uyarısı',
          body: [
            'BlockTale Studios **yalnızca lisanslı müşterilere** destek vermektedir. Leak / sızdırılmış dosyalarla ilgili destek talepleri reddedilir.',
            'Resmi mağaza dışından indirilen JAR dosyaları Redis şifrelerinizi veya sunucu verilerinizi çalan zararlı kodlar içerebilir. Yalnızca resmi indirme bağlantısını kullanın.',
          ],
        },
        {
          type: 'heading',
          id: 'products',
          level: 2,
          text: 'Eklenti Ekosistemi',
        },
        {
          type: 'cards',
          items: [
            {
              title: 'BlockTaleArena',
              badge: 'v1.0.0',
              description: 'Dereceli 1v1 eşleştirme, Modern RPG Dialog & Klasik Sandık arayüzü, animasyonlu 3D sınıf/lig modelleri, Split VS giriş ekranı, ELO basamakları, SQLite/MySQL ve Nexo dışa aktarımı.',
              targetSlug: 'arena-overview',
              icon: 'swords',
            },
            {
              title: 'MerchantStalls',
              badge: 'v1.0.0',
              description: 'Skin NPC’ler, 3D dönen teşhirler, Modern & Klasik Sandık arayüzü, menus.yml düzenleme, VIP izinleri, PlaceholderAPI, Vault/PlayerPoints/Redis senkronu ve dahili Resource Pack sunucusu.',
              targetSlug: 'ms-overview',
              icon: 'store',
            },
            {
              title: 'GhostBridge',
              badge: 'v1.0.0',
              description: 'Redis üzerinden 2’den 6+ sunucuya kadar çoklu dünya (Overworld/Nether/End) aynalama: skin, pozlar, sandıklar, moblar, saat/hava, son konum ve cross-server hasar.',
              targetSlug: 'gb-overview',
              icon: 'network',
            },
            {
              title: 'Menü Düzenleyici (menus.yml)',
              badge: 'Özelleştirilebilir',
              description: 'Java’ya dokunmadan chest slotlarını taşıyın, eşya/malzeme/model/tooltip değiştirin, dolgu camlar ekleyin ve Modern Menü genişliklerini ayarlayın.',
              targetSlug: 'ms-menus',
              icon: 'layout',
            },
            {
              title: 'Ghost REST API',
              badge: 'HTTP + Redis',
              description: 'Sunuculardaki tüm çevrimiçi oyuncuların konum, dünya ve durum bilgilerini JSON formatında döndüren bağımsız Java HTTP + Redis servisi.',
              targetSlug: 'gb-api',
              icon: 'webhook',
            },
          ],
        },
        {
          type: 'heading',
          id: 'requirements',
          level: 2,
          text: 'Sistem Gereksinimleri',
        },
        {
          type: 'table',
          headers: ['Bileşen', 'Gereksinim', 'Açıklama'],
          rows: [
            ['Sunucu Yazılımı', 'Paper / Leaf / Folia `26.2+`', 'Paper, Leaf ve çoklu çekirdekli Folia bölgeleriyle tam uyumlu tek hibrit JAR'],
            ['Java Sürümü', 'Java `21` – `25`', 'Paper 26.2 uyumlu çalışma ortamı'],
            ['İstemci Desteği', 'Minecraft `1.21.4` – `26.x`', 'Farklı sürümler için ViaVersion + ViaBackwards uyumludur'],
            ['Redis', 'Redis `6+` / `7+` / Valkey', 'GhostBridge için zorunlu, MerchantStalls cross-server için isteğe bağlıdır'],
            ['Ekonomi', 'Vault / PlayerPoints (isteğe bağlı)', '`economy.provider` ile Vault, PlayerPoints veya dahili Redis Coin seçilir'],
            ['Placeholderlar', 'PlaceholderAPI (isteğe bağlı)', 'Tab/Scoreboard için `%merchantstalls_*%` değişkenlerini sağlar'],
          ],
        },
      ],
    },
  },
  {
    slug: 'faq',
    resource: 'all',
    groupKey: 'getting-started',
    icon: 'help',
    en: {
      eyebrow: 'Getting Started',
      title: 'Frequently Asked Questions',
      description: 'Quick answers about multi-server topologies, UI modes, ViaVersion compatibility, and Vault integration.',
      blocks: [
        {
          type: 'heading',
          id: 'general-faq',
          level: 2,
          text: 'General & Architecture',
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Can GhostBridge link 3, 4, 5, or 6+ servers at the same time?',
              body: 'Yes! Give every Paper instance a unique `server-id` (`server-1`, `server-2`, `server-3`, ..., `server-6`), set identical `mirror-world` names, and connect all of them to the same Redis server. Stale-quit protection ensures proxy server switches never leave duplicate clones behind.',
            },
            {
              title: 'What happens if a player joins from 1.21.4 alongside 1.21.11 / 26.2 players?',
              body: 'ResourcePackServer serves the `legacy` pack (`pack_format 46`, with both `items/` and `models/item/`) to `1.21.4–1.21.8` clients, and the `26.2` pack to `1.21.9+` clients. Meanwhile, `< 1.21.6` players automatically get the textured Classic Chest UI (`StallGui`) so everyone works seamlessly on one server.',
            },
            {
              title: 'Can 1.21.8+ players choose between Modern UI and Classic Chest UI?',
              body: 'Yes. Set `ui.prefer-dialogs` in `config.yml` to pick your server default (`false` = Classic Menu, `true` = Modern Menu), and enable `ui.allow-player-switch: true`. Players can click the switch button right inside any menu or run `/stall mod`, and their choice persists across restarts and Redis servers.',
            },
            {
              title: 'Do I have to use Nexo or ItemsAdder for MerchantStalls textures?',
              body: 'No. MerchantStalls includes an embedded lightweight HTTP resource pack server and automatically exports all 4 packs (EN/TR x Modern/Legacy) into `plugins/MerchantStalls/resource-packs/`. If you already use Nexo, ItemsAdder, or Oraxen, copy the `assets/merchantstalls/` folder from the exported zip and set `resource-pack.enabled: false`.',
            },
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'Başlangıç',
      title: 'Sıkça Sorulan Sorular',
      description: 'Çoklu sunucu bağlantısı, arayüz modları, ViaVersion uyumluluğu ve Vault ekonomisi hakkında en çok sorulan sorular.',
      blocks: [
        {
          type: 'heading',
          id: 'general-faq',
          level: 2,
          text: 'Genel Sorular & Mimari',
        },
        {
          type: 'steps',
          items: [
            {
              title: 'GhostBridge aynı anda 3, 4, 5 veya 6+ sunucuda çalışır mı?',
              body: 'Evet! Her sunucuya benzersiz bir `server-id` (`hub-1`, `hub-2`, ..., `hub-6`) verin, aynı `mirror-world` adını ayarlayın ve tümünü tek Redis sunucusuna bağlayın. Sunucular arası geçişte oluşan stale-quit koruması sayesinde eski sunucunun çıkış sinyali aktif ghost’u silmez ve klon bırakmaz.',
            },
            {
              title: 'Sunucuda hem 1.21.4 hem 1.21.11 / 26.2 oyuncusu aynı anda girebilir mi?',
              body: 'Evet. ResourcePackServer `1.21.4–1.21.8` istemcilere hem `items/` hem `models/item/` tanımlı legacy paketi, `1.21.9+` istemcilere modern `26.2` paketini gönderir. `1.21.6` altı istemcilere otomatik olarak texture’lı Klasik Sandık Menüsü açılır.',
            },
            {
              title: '1.21.8 üstü oyuncular Normal Menü ile Modern Menü arasında geçiş yapabilir mi?',
              body: 'Evet. `config.yml` içindeki `ui.prefer-dialogs` varsayılanı belirler (`false` = Klasik Sandık, `true` = Modern Menü). `ui.allow-player-switch: true` açıkken isteyen oyuncular menüdeki tek tık butonla veya `/stall mod` ile görünümünü değiştirir ve tercihi kalıcı kaydedilir.',
            },
            {
              title: 'Nexo veya ItemsAdder olmadan dokular çalışır mı?',
              body: 'Evet, dahili HTTP sunucusu sıfır ekstra eklentiyle çalışır ve 4 hazır zip dosyasını `plugins/MerchantStalls/resource-packs/` klasörüne çıkarır. Dilerseniz zip içindeki `assets/merchantstalls/` klasörünü Nexo/ItemsAdder’a birleştirip `resource-pack.enabled: false` yapabilirsiniz.',
            },
          ],
        },
      ],
    },
  },
];
