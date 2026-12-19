import { DocPage } from './types';

export const MERCHANT_STALLS_DOCS: DocPage[] = [
  {
    slug: 'ms-overview',
    resource: 'merchantstalls',
    groupKey: 'merchantstalls',
    icon: 'store',
    en: {
      eyebrow: 'MerchantStalls',
      title: 'Overview & Features',
      description: 'Player-owned market stalls with Skin NPCs, 3D showcases, Modern & Classic UIs, global search, upgrades, and cross-server sync.',
      blocks: [
        {
          type: 'p',
          text: '**MerchantStalls** is a complete marketplace ecosystem built for Paper, Leaf, and multi-threaded Folia `26.2+` servers. Players claim market stalls directly in the world, customize their shop name, list wares with live 3D floating showcases, compete in weekly stall renewals, and trade seamlessly across single servers or multi-server Redis clusters.',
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
            '**Packet Skin NPCs & Holograms:** Every claimed stall displays the owner’s skin as an interactive merchant NPC that looks at nearby players and waves automatically.',
            '**Dual Modless UI System:** Supports both **Classic Textured Chest Menus** (`1.21.4 – 26.x`) and **Modern Wide Dialog UI** (`1.21.6 – 26.x`) with built-in per-player switching (`/stall mod` or 1-click button).',
            '**Fully Editable Layout (`menus.yml`):** Customize inventory sizes, button slots, materials, custom `item_model` values, `tooltip_style` keys, filler glass panes, and Dialog dimensions.',
            '**3D Floating Item Displays:** Up to 3 rotating `ItemDisplay` entities hover above each stall so shoppers preview wares before opening the menu.',
            '**Global Search, Sorting & Partial Buy:** Search items across all stalls with sorting (`Cheapest`, `Newest`, `Priciest`, `A-Z`) and buy exact quantities (`1`, `8`, `16`, Half, Max, or slider).',
            '**Stall Tiers & Weekly Bidding:** 3 upgradeable stall tiers (expanding shelf slots `12 -> 18 -> 24` and lowering commission `10% -> 7% -> 4%`), plus weekly ownership auctions.',
            '**Vault, PlayerPoints or Cross-Server Coins:** Choose `internal`, `vault`, or `playerpoints` via `economy.provider` (`config.yml`), plus Redis mailbox & sale alerts.',
            '**VIP Perks & PlaceholderAPI:** Dynamic `merchantstalls.limit.<slots>` and `merchantstalls.tax.<percent>` permissions plus `%merchantstalls_*%` placeholders for scoreboards & HUDs.',
            '**Admin Inspect & Freeze GUI:** Inspect any player’s stall with `/stall admin inspect <player>`, freeze suspicious shops, confiscate items, or return listings to seller mail.',
          ],
        },
        {
          type: 'heading',
          id: 'visual-showcase',
          level: 2,
          text: 'Visual Showcase & UI Modes',
        },
        {
          type: 'showcase',
        },
        {
          type: 'heading',
          id: 'ui-modes',
          level: 2,
          text: 'Classic UI vs Modern UI',
        },
        {
          type: 'table',
          headers: ['Feature', 'Classic Chest Menu (`StallGui`)', 'Modern Dialog Menu (`StallDialogs`)'],
          rows: [
            ['Client Version', 'Minecraft `1.21.4` – `26.x`', 'Minecraft `1.21.6` – `26.x` (`1.21.9+` animated sprites)'],
            ['Visual Frame', 'Dark slate custom Resource Pack textures (`Normal Menu`)', 'Unified `450px` RPG PNG canvas with live animated icons'],
            ['Custom Slots & Fillers', 'Full slot/material/filler control via `menus.yml`', 'Customizable widths, presets & PNG modes via `menus.yml`'],
            ['HUD Visibility', 'Keeps hotbar/inventory visible below menu', 'Clean centered modal window (`0px` seamless frame)'],
            ['Switching', '1-click button (`slot 53`) or `/stall mod`', '1-click `Normal Menu` card/button or `/stall mod`'],
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'MerchantStalls',
      title: 'Genel Bakış ve Özellikler',
      description: 'Skin NPC’ler, 3D dönen teşhirler, Modern & Klasik menüler, global arama, yükseltmeler ve cross-server senkronlu oyuncu pazar eklentisi.',
      blocks: [
        {
          type: 'p',
          text: '**MerchantStalls**, Paper, Leaf ve çoklu bölge mimarili Folia `26.2+` sunucuları için geliştirilmiş eksiksiz bir oyuncu pazarı sistemidir. Oyuncular dünyadaki tezgahları sahiplenir, dükkanlarına isim verir, eşyalarını 3D dönen vitrinde sergiler, haftalık yenileme için teklif yarışına girer ve ister tek sunucuda ister Redis bağlı çoklu sunucu ağında güvenle ticaret yapar.',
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
            '**Paket Tabanlı Skin NPC & Hologram:** Sahiplenilen her tezgahta sahibinin skinini taşıyan, yaklaşan oyunculara kafa çeviren ve el sallayan canlı tüccar NPC’si oluşur.',
            '**Modsuz Çift Arayüz:** Hem `1.21.4–26.x` uyumlu **Özel Dokulu Klasik Sandık Menüsü**, hem `1.21.6+` **Modern Geniş Menü** desteği içerir; oyuncular menüden tek tıkla veya `/stall mod` ile mod değiştirebilir.',
            '**Tam Özelleştirilebilir `menus.yml`:** Menü boyutları, tüm buton slotları, materyaller, `item-model`, `tooltip-style`, dolgu (filler) eşyalar ve Modern Menü ölçüleri YAML üzerinden düzenlenir.',
            '**3D Yüzen Teşhir (`ItemDisplay`):** Raftaki ilk 3 ürün tezgah üzerinde dönerek sergilenir; oyuncular menüyü açmadan satılan ürünleri görebilir.',
            '**Global Arama, Sıralama & Adetli Satın Alma:** Tüm pazarlarda ada göre arama (`En Ucuz`, `En Yeni`, `En Pahalı`, `A-Z`) ve miktar seçerek alma (`1 / 8 / 16 / Yarım / Tümü` veya kaydırıcı).',
            '**Tezgah Seviyeleri & Haftalık İhale:** `12 -> 18 -> 24` slot ve `%10 -> %7 -> %4` komisyon indirimi sunan 3 seviye + haftalık tezgah koruma teklifi.',
            '**Vault, PlayerPoints veya Cross-Server Coin:** `config.yml` içinde `economy.provider` ile `internal`, `vault` veya `playerpoints` seçin; Redis destekli posta ve bildirimlerle uyumlu çalışır.',
            '**VIP Yetkileri & PlaceholderAPI:** Rütbe bazlı `merchantstalls.limit.<slot>` / `merchantstalls.tax.<yuzde>` izinleri ve scoreboard/tab için `%merchantstalls_*%` değişkenleri.',
            '**Yönetici Teftiş & Dondurma (`/stall admin`):** Herhangi bir oyuncunun tezgahını canlı inceleyin, şüpheli dükkanları dondurun, eşyalara el koyun veya satıcı postasına iade edin.',
          ],
        },
        {
          type: 'heading',
          id: 'visual-showcase',
          level: 2,
          text: 'Görsel Önizleme ve Arayüz Modları',
        },
        {
          type: 'showcase',
        },
        {
          type: 'heading',
          id: 'ui-modes',
          level: 2,
          text: 'Klasik Menü ve Modern Menü Karşılaştırması',
        },
        {
          type: 'table',
          headers: ['Özellik', 'Klasik Sandık Menüsü', 'Modern Geniş Menü'],
          rows: [
            ['Sürüm Desteği', 'Minecraft `1.21.4` – `26.x`', 'Minecraft `1.21.6` – `26.x` (`1.21.9+` canlı sprite animasyonları)'],
            ['Görsel Tasarım', 'Özel koyu tema Resource Pack (`Normal Menü`)', 'Boşluksuz tek çerçeveli `450px` PNG RPG penceresi + akıcı ikonlar'],
            ['Menü Düzenleme', '`menus.yml` ile slot, malzeme, dolgu cam tam kontrolü', '`menus.yml` ile genişlik, adet preset ve PNG modu kontrolü'],
            ['HUD Durumu', 'Altta oyuncu çantası ve hotbar görünür kalır', 'Arka planı net odaklı birleşik pencere (`0px` boşluksuz)'],
            ['Geçiş', 'Sağ alt tek tık buton (`slot 53`) veya `/stall mod`', 'Kart/buton içi `Normal Menü` geçişi veya `/stall mod`'],
          ],
        },
      ],
    },
  },
  {
    slug: 'ms-install',
    resource: 'merchantstalls',
    groupKey: 'merchantstalls',
    icon: 'download',
    en: {
      eyebrow: 'MerchantStalls',
      title: 'Installation & Setup',
      description: 'Step-by-step installation guide for single servers, public VPS resource pack hosting, Vault, and multi-server Redis clusters.',
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: 'Install MerchantStalls JAR',
              body: 'Drop `MerchantStalls-1.0.0.jar` into your Paper `26.2+` server’s `plugins/` folder and start the server once to generate `config.yml`, `menus.yml`, `messages-en.yml`, `messages-tr.yml`, and the `resource-packs/` folder.',
            },
            {
              title: 'Configure Language & Default UI',
              body: 'Open `plugins/MerchantStalls/config.yml`, set `language: en` (or `tr`), choose whether `ui.prefer-dialogs` defaults to Classic (`false`) or Modern (`true`), and adjust stall pricing/levels.',
              code: {
                lang: 'yaml',
                value: 'language: en\nui:\n  prefer-dialogs: false\n  allow-player-switch: true',
              },
            },
            {
              title: 'Set Your Public Resource Pack Host (VPS / Dedicated)',
              body: 'If running on a public server, set `resource-pack.host` to your server’s public IPv4 or domain, open the `resource-pack.port` (default `8085`) in TCP firewall rules, and run `/stall reload`. Local single-PC tests can keep `127.0.0.1`.',
              code: {
                lang: 'yaml',
                value: 'resource-pack:\n  enabled: true\n  host: "play.example.com"\n  port: 8085\n  required: false\n  send-on-join: true',
              },
            },
            {
              title: 'Create Stalls In-Game',
              body: 'Stand at each physical shop lectern / booth location facing the walkway and run `/stall create` (or `/stall create market-1`). Claimed/free stalls immediately spawn their hologram and interaction hitbox.',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Multi-Server Setup Tip',
          body: [
            'To sync stalls, balances, mailboxes, and sale alerts across multiple Paper nodes behind Velocity/BungeeCord, enable `redis.enabled: true` with a unique `server-id` on each node and **unique** `resource-pack.port` values if hosted on the same machine (`1515` on node 1, `8086` on node 2).',
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'MerchantStalls',
      title: 'Kurulum Rehberi',
      description: 'Tek sunucu, VPS kaynak paketi port ayarı, Vault ve çoklu sunucu Redis ağı için adım adım kurulum.',
      blocks: [
        {
          type: 'steps',
          items: [
            {
              title: 'Eklentiyi Yükleyin',
              body: '`MerchantStalls-1.0.0.jar` dosyasını Paper `26.2+` sunucunuzun `plugins/` klasörüne atın ve sunucuyu başlatın. İlk açılışta `config.yml`, `menus.yml`, `messages-tr.yml`, `messages-en.yml` ve `resource-packs/` klasörü otomatik oluşur.',
            },
            {
              title: 'Dil ve Varsayılan Menü Modunu Seçin',
              body: '`plugins/MerchantStalls/config.yml` içinde `language: tr` (veya `en`) seçin. `ui.prefer-dialogs` ile varsayılan arayüzü belirleyin (`false` = Klasik Sandık, `true` = Modern Geniş Menü).',
              code: {
                lang: 'yaml',
                value: 'language: tr\nui:\n  prefer-dialogs: false\n  allow-player-switch: true',
              },
            },
            {
              title: 'VDS / Sunucu Resource Pack Adresini Ayarlayın',
              body: 'Sunucunuz dışarıya açıksa `resource-pack.host` alanına VDS genel IP adresinizi veya alan adınızı yazın, güvenlik duvarından `resource-pack.port` (varsayılan `8085`) TCP portuna izin verin ve `/stall reload` atın.',
              code: {
                lang: 'yaml',
                value: 'resource-pack:\n  enabled: true\n  host: "oyna.sunucun.com"\n  port: 8085\n  required: false\n  send-on-join: true',
              },
            },
            {
              title: 'Oyun İçinden Tezgah Oluşturun',
              body: 'Kurmak istediğiniz fiziksel tezgah/kürsü noktasına gidip oyuncuya bakacak yönde durun ve `/stall create` (veya `/stall create pazar-1`) komutunu çalıştırın. Hologram, NPC ve tıklama alanı anında oluşur.',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Çoklu Sunucu İpucu',
          body: [
            'Velocity altında birden fazla Paper sunucuyu bağlayacaksanız her sunucuda `redis.enabled: true` ve farklı `server-id` değerleri (`auth-1`, `show-1` gibi) tanımlayın. Aynı makinede çalışıyorlarsa `resource-pack.port` değerlerini farklı verin (ör. `1515` ve `8086`).',
          ],
        },
      ],
    },
  },
  {
    slug: 'ms-commands',
    resource: 'merchantstalls',
    groupKey: 'merchantstalls',
    icon: 'terminal',
    en: {
      eyebrow: 'MerchantStalls',
      title: 'Commands & Permissions',
      description: 'Complete list of /stall and /coin commands, aliases, tab completion, and permission nodes.',
      blocks: [
        {
          type: 'heading',
          id: 'stall-commands',
          level: 2,
          text: 'Stall Commands (`/stall`)',
        },
        {
          type: 'p',
          text: 'Main aliases: `/stall`, `/stalls`, `/tezgah`, `/pazar`. All user subcommands require `merchantstalls.use`.',
        },
        {
          type: 'table',
          headers: ['Command', 'Permission', 'Description'],
          rows: [
            ['`/stall` or `/stall menu`', '`merchantstalls.use`', 'Opens the Stall Hub (Modern UI) or Browse Menu (Classic UI)'],
            ['`/stall mine`', '`merchantstalls.use`', 'Opens your claimed stall shelf directly'],
            ['`/stall browse`', '`merchantstalls.use`', 'Lists all claimed and unclaimed market stalls'],
            ['`/stall search [keyword]`', '`merchantstalls.use`', 'Opens Global Search filtered by keyword and sort order'],
            ['`/stall upgrade`', '`merchantstalls.use`', 'Opens the Stall Tier Upgrade menu (Level 1–3)'],
            ['`/stall mail`', '`merchantstalls.use`', 'Opens your Stall Mailbox to claim coins and returned items'],
            ['`/stall mod [dialog|normal]`', '`merchantstalls.use`', 'Switches between Modern Wide UI and Classic Chest UI (`1.21.6+`)'],
            ['`/stall lock`', '`merchantstalls.use`', 'Locks/unlocks held item so it cannot be listed for sale'],
            ['`/stall pack`', '`merchantstalls.use`', 'Manually re-sends the custom resource pack to you'],
            ['`/stall pack export <nexo|itemsadder>`', '`merchantstalls.admin`', 'Exports ready-to-drop Nexo or ItemsAdder pack folders + YAML definitions to `exports/`'],
            ['`/stall list`', '`merchantstalls.use`', 'Prints all registered stalls and their owners in chat'],
            ['`/stall tp <id>`', '`merchantstalls.tp`', 'Teleports directly to a stall location'],
            ['`/stall create [id]`', '`merchantstalls.admin`', 'Creates a new stall at your current position'],
            ['`/stall remove <id>`', '`merchantstalls.admin`', 'Removes an existing stall and its world visuals'],
            ['`/stall admin inspect <player>`', '`merchantstalls.admin`', 'Opens the Admin Inspect menu for that player’s stall'],
            ['`/stall admin freeze|unfreeze <player>`', '`merchantstalls.admin`', 'Freezes or unfreezes a stall across Redis (blocks buying & owner edits)'],
            ['`/stall admin remove <player> <slot> [refund]`', '`merchantstalls.admin`', 'Confiscates a single listing or returns it to seller mail when `refund` is passed'],
            ['`/stall admin clear <player> [refund]`', '`merchantstalls.admin`', 'Clears all listed items from a stall (permanently or returned to seller mail)'],
            ['`/stall admin migrate <json|sqlite|mysql>`', '`merchantstalls.admin`', 'Live-migrates all stalls, balances, mail & sales and switches `storage.type` automatically'],
            ['`/stall reload`', '`merchantstalls.admin`', 'Reloads `config.yml`, `menus.yml`, messages, Economy provider & resource packs'],
          ],
        },
        {
          type: 'heading',
          id: 'vip-permissions',
          level: 2,
          text: 'Rank Permissions (VIP Shelf Capacity & Tax Discounts)',
        },
        {
          type: 'p',
          text: 'Grant dynamic numeric permissions via LuckPerms to boost shelf limits or reduce sales commission for VIP groups. Values are cached into the stall on login and listing creation so VIP sellers keep their perks even when offline.',
        },
        {
          type: 'table',
          headers: ['Permission Node', 'Range', 'Behavior'],
          rows: [
            ['`merchantstalls.limit.<amount>`', '`1` – `54`', 'Uses the highest granted value (`Math.max(tierSlots, permLimit)`). Multi-page Chest & Modern menus adapt automatically.'],
            ['`merchantstalls.tax.<percent>`', '`0` – `100` (decimals e.g. `2.5`)', 'Applies the lowest granted commission rate (`Math.min(tierFee, permTax)`). Use `merchantstalls.tax.0` for tax-free ranks.'],
          ],
        },
        {
          type: 'heading',
          id: 'papi-placeholders',
          level: 2,
          text: 'PlaceholderAPI Variables',
        },
        {
          type: 'p',
          text: 'Automatically registered under the `merchantstalls` identifier when **PlaceholderAPI** is installed:',
        },
        {
          type: 'table',
          headers: ['Placeholder', 'Output Example', 'Description'],
          rows: [
            ['`%merchantstalls_coins%`', '`2,669`', 'Formatted balance from active economy provider (`Coins` / `Vault` / `PlayerPoints`)'],
            ['`%merchantstalls_coins_raw%`', '`2669`', 'Unformatted numeric balance'],
            ['`%merchantstalls_listings%`', '`9`', 'Count of items currently listed on player’s stall shelf'],
            ['`%merchantstalls_max_listings%`', '`24`', 'Effective shelf slot capacity (including tier + `merchantstalls.limit.*`)'],
            ['`%merchantstalls_tax%`', '`4` / `2.5`', 'Effective seller tax percentage (including tier + `merchantstalls.tax.*`)'],
            ['`%merchantstalls_sales%`', '`42`', 'Total completed sales count'],
            ['`%merchantstalls_revenue%`', '`18,450`', 'Formatted net lifetime sales revenue'],
            ['`%merchantstalls_revenue_raw%`', '`18450`', 'Unformatted net lifetime sales revenue'],
            ['`%merchantstalls_level%`', '`3`', 'Owned stall level (`0` if unowned)'],
            ['`%merchantstalls_stall_name%`', '`My Shop`', 'Effective stall name (`-` if unowned)'],
            ['`%merchantstalls_frozen%`', '`false`', '`true` if stall is frozen by an administrator'],
            ['`%merchantstalls_ui_mode%`', '`modern` / `classic`', 'Player’s active interface preference'],
          ],
        },
        {
          type: 'heading',
          id: 'coin-commands',
          level: 2,
          text: 'Economy Commands (`/coin`)',
        },
        {
          type: 'p',
          text: 'Aliases: `/coin`, `/coins`, `/para`. Works seamlessly whether backed by Vault or Built-in Redis Coins (supports cached offline players).',
        },
        {
          type: 'table',
          headers: ['Command', 'Permission', 'Description'],
          rows: [
            ['`/coin` or `/coin balance`', '`merchantstalls.use`', 'Displays your current coin balance'],
            ['`/coin give <player> <amount>`', '`merchantstalls.admin`', 'Adds coins to a player'],
            ['`/coin take <player> <amount>`', '`merchantstalls.admin`', 'Removes coins from a player (checks sufficient balance)'],
            ['`/coin set <player> <amount>`', '`merchantstalls.admin`', 'Sets exact balance for a player'],
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'MerchantStalls',
      title: 'Komutlar ve Yetkiler',
      description: 'Tüm /stall ve /coin komutları, Türkçe takma adlar (aliases) ve izin düğümleri referansı.',
      blocks: [
        {
          type: 'heading',
          id: 'stall-commands',
          level: 2,
          text: 'Tezgah Komutları (`/stall`)',
        },
        {
          type: 'p',
          text: 'Kullanılabilir alternatifler: `/stall`, `/stalls`, `/tezgah`, `/pazar`. Oyuncu komutları `merchantstalls.use` yetkisi ister (varsayılan açık).',
        },
        {
          type: 'table',
          headers: ['Komut', 'Yetki (Permission)', 'Açıklama'],
          rows: [
            ['`/stall` veya `/stall menu`', '`merchantstalls.use`', 'Pazar Merkezi (Modern) veya Tezgah Listesi (Klasik) menüsünü açar'],
            ['`/stall mine`', '`merchantstalls.use`', 'Kendi tezgah rafını doğrudan açar'],
            ['`/stall browse`', '`merchantstalls.use`', 'Sahipli ve boş tüm tezgahları listeler'],
            ['`/stall search [kelime]`', '`merchantstalls.use`', 'Tüm tezgahlarda global ürün araması açar (`ara`, `find`)'],
            ['`/stall upgrade`', '`merchantstalls.use`', 'Tezgah seviye yükseltme ekranını açar (`yukselt`)'],
            ['`/stall mail`', '`merchantstalls.use`', 'Satış gelirleri ve iadeler için posta kutusunu açar (`posta`)'],
            ['`/stall mod [dialog|normal]`', '`merchantstalls.use`', 'Klasik Sandık ve Modern Geniş Menü arasında geçiş yapar (`1.21.6+`)'],
            ['`/stall lock`', '`merchantstalls.use`', 'Eldeki eşyayı satılamaz olarak kilitler (`kilitle`)'],
            ['`/stall pack`', '`merchantstalls.use`', 'Kaynak paketini oyuncuya yeniden gönderir'],
            ['`/stall pack export <nexo|itemsadder>`', '`merchantstalls.admin`', '`exports/` klasörüne hazır Nexo veya ItemsAdder dokularını ve YAML ayarını üretir'],
            ['`/stall list`', '`merchantstalls.use`', 'Kayıtlı tüm tezgahları ve durumlarını sohbete yazar'],
            ['`/stall tp <id>`', '`merchantstalls.tp`', 'Belirtilen tezgahın konumuna ışınlar'],
            ['`/stall create [id]`', '`merchantstalls.admin`', 'Bulunduğunuz noktada yeni pazar tezgahı oluşturur'],
            ['`/stall remove <id>`', '`merchantstalls.admin`', 'Belirtilen tezgahı ve dünyadaki görsellerini siler'],
            ['`/stall admin inspect <oyuncu>`', '`merchantstalls.admin`', 'Oyuncunun tezgahını Admin Teftiş menüsünde açar'],
            ['`/stall admin freeze|unfreeze <oyuncu>`', '`merchantstalls.admin`', 'Tezgahı Redis çapında dondurur veya kilidini açar (satış/düzenleme kapanır)'],
            ['`/stall admin remove <oyuncu> <slot> [refund]`', '`merchantstalls.admin`', 'Tek ilanı siler (`refund` yazılırsa eşyayı satıcı postasına iade eder)'],
            ['`/stall admin clear <oyuncu> [refund]`', '`merchantstalls.admin`', 'Tezgahtaki tüm ürünleri temizler (`refund` ile postaya iade edilebilir)'],
            ['`/stall admin migrate <json|sqlite|mysql>`', '`merchantstalls.admin`', 'Tüm verileri anlık hedef veritabanına taşır ve `storage.type` ayarını günceller'],
            ['`/stall reload`', '`merchantstalls.admin`', '`config.yml`, `menus.yml`, mesajlar, Ekonomi sağlayıcısı ve paket sunucusunu yeniler'],
          ],
        },
        {
          type: 'heading',
          id: 'vip-permissions',
          level: 2,
          text: 'Rütbe İzinleri (VIP Raf Limiti ve Vergi İndirimi)',
        },
        {
          type: 'p',
          text: 'LuckPerms ile rütbelere özel sayısal yetkiler vererek ekstra raf slotu veya düşük komisyon tanımlayabilirsiniz. İzinler oyuncu giriş yaptığında/eşya eklediğinde tezgahta saklandığı için VIP satıcı çevrimdışıyken de indirimleri geçerli kalır.',
        },
        {
          type: 'table',
          headers: ['Yetki Düğümü', 'Aralık', 'Davranış'],
          rows: [
            ['`merchantstalls.limit.<adet>`', '`1` – `54`', 'Tanımlı en yüksek limiti kullanır (`Math.max(seviyeSlot, izinLimit)`). Menüler sayfalama yapısına otomatik uyum sağlar.'],
            ['`merchantstalls.tax.<yuzde>`', '`0` – `100` (ondalık destekli, ör. `2.5`)', 'En düşük komisyon oranını uygular (`Math.min(seviyeVergi, izinVergi)`). Vergisiz satış için `merchantstalls.tax.0` verin.'],
          ],
        },
        {
          type: 'heading',
          id: 'papi-placeholders',
          level: 2,
          text: 'PlaceholderAPI Değişkenleri',
        },
        {
          type: 'p',
          text: 'Sunucuda **PlaceholderAPI** kuruluysa `merchantstalls` ön ekiyle otomatik kayıt olur:',
        },
        {
          type: 'table',
          headers: ['Placeholder', 'Örnek Çıktı', 'Açıklama'],
          rows: [
            ['`%merchantstalls_coins%`', '`2,669`', 'Aktif ekonomi sağlayıcısındaki (`internal` / `vault` / `playerpoints`) formatlı bakiye'],
            ['`%merchantstalls_coins_raw%`', '`2669`', 'Ham sayısal bakiye'],
            ['`%merchantstalls_listings%`', '`9`', 'Tezgah rafındaki aktif ilan sayısı'],
            ['`%merchantstalls_max_listings%`', '`24`', 'Seviye + `merchantstalls.limit.*` dahil maksimum raf kapasitesi'],
            ['`%merchantstalls_tax%`', '`4` / `2.5`', 'Geçerli komisyon yüzdesi (seviye + `merchantstalls.tax.*` dahil)'],
            ['`%merchantstalls_sales%`', '`42`', 'Toplam tamamlanan satış adedi'],
            ['`%merchantstalls_revenue%`', '`18,450`', 'Komisyon sonrası toplam net satış geliri (formatlı)'],
            ['`%merchantstalls_revenue_raw%`', '`18450`', 'Ham toplam net satış geliri'],
            ['`%merchantstalls_level%`', '`3`', 'Tezgah seviyesi (tezgah yoksa `0`)'],
            ['`%merchantstalls_stall_name%`', '`Dükkanım`', 'Tezgahın adı (yoksa `-`)'],
            ['`%merchantstalls_frozen%`', '`false`', 'Tezgah yönetici tarafından dondurulmuşsa `true`'],
            ['`%merchantstalls_ui_mode%`', '`modern` / `classic`', 'Oyuncunun aktif arayüz tercihi'],
          ],
        },
        {
          type: 'heading',
          id: 'coin-commands',
          level: 2,
          text: 'Ekonomi Komutları (`/coin`)',
        },
        {
          type: 'p',
          text: 'Alternatifler: `/coin`, `/coins`, `/para`. Vault bağlıyken de, dahili Redis Coin aktifken de çevrimiçi ve önceden girmiş çevrimdışı oyuncularda çalışır.',
        },
        {
          type: 'table',
          headers: ['Komut', 'Yetki (Permission)', 'Açıklama'],
          rows: [
            ['`/coin` veya `/coin balance`', '`merchantstalls.use`', 'Güncel coin bakiyeni gösterir'],
            ['`/coin give <oyuncu> <miktar>`', '`merchantstalls.admin`', 'Oyuncuya coin ekler'],
            ['`/coin take <oyuncu> <miktar>`', '`merchantstalls.admin`', 'Oyuncudan coin düşer (bakiye kontrolü yapar)'],
            ['`/coin set <oyuncu> <miktar>`', '`merchantstalls.admin`', 'Oyuncunun bakiyesini sabit miktara ayarlar'],
          ],
        },
      ],
    },
  },
  {
    slug: 'ms-config',
    resource: 'merchantstalls',
    groupKey: 'merchantstalls',
    icon: 'settings',
    en: {
      eyebrow: 'MerchantStalls',
      title: 'Configuration (config.yml)',
      description: 'Complete reference for economy, stall levels, weekly auction bidding, 3D showcases, UI mode defaults, HTTP resource packs, and Redis.',
      blocks: [
        {
          type: 'code',
          filename: 'plugins/MerchantStalls/config.yml',
          lang: 'yaml',
          code: `language: en

storage:
  type: json
  migrate-from-json: true
  sqlite:
    file: "merchantstalls.db"
  mysql:
    host: "127.0.0.1"
    port: 3306
    database: "merchantstalls"
    username: "root"
    password: ""
    use-ssl: false
    pool-size: 10

ui:
  prefer-dialogs: false
  allow-player-switch: true

economy:
  provider: internal
  starting-balance: 1000
  currency-name: "Coins"
  currency-symbol: ""

stalls:
  claim-fee: 500
  max-listings: 12
  sales-fee-percent: 10
  max-name-length: 28
  max-stalls-per-player: 1
  week-duration-hours: 168
  min-bid: 500
  bid-increment: 100
  npc-wave-distance: 5.5
  npc-wave-cooldown-seconds: 12
  levels:
    1:
      slots: 12
      fee-percent: 10
      upgrade-cost: 0
    2:
      slots: 18
      fee-percent: 7
      upgrade-cost: 1500
    3:
      slots: 24
      fee-percent: 4
      upgrade-cost: 4000
  floating-display:
    enabled: true
    max-items: 3
    spin-speed-degrees: 8.0
  blocked-lore-keywords:
    - "soulbound"
    - "quest item"
    - "locked"
    - "untradeable"

resource-pack:
  enabled: true
  assume-external-pack: false
  host: "127.0.0.1"
  port: 8085
  required: false
  send-on-join: true
  export-to-folder: true
  prefer-external-files: true

redis:
  enabled: false
  server-id: "auth-1"
  host: "127.0.0.1"
  port: 6379
  password: ""
  channel: "merchantstalls:events"`,
        },
        {
          type: 'heading',
          id: 'key-reference',
          level: 2,
          text: 'Key Reference',
        },
        {
          type: 'table',
          headers: ['Path', 'Default', 'Description'],
          rows: [
            ['`storage.type`', '`json`', 'Storage backend: `json` (`data.json`), `sqlite` (HikariCP WAL), or `mysql` (HikariCP pool)'],
            ['`storage.migrate-from-json`', '`true`', 'Automatically migrates existing `data.json` records when switching to `sqlite` or `mysql` cleanly'],
            ['`economy.provider`', '`internal`', 'Economy backend: `internal` (Redis Coins), `vault` (EssentialsX/CMI via Vault), or `playerpoints`'],
            ['`ui.prefer-dialogs`', '`false`', '`false` opens Classic Chest UI by default for everyone; `true` defaults `1.21.6+` to Modern UI'],
            ['`ui.allow-player-switch`', '`true`', 'Allows `1.21.6+` players to toggle Modern vs Classic UI via `/stall mod` or menu button'],
            ['`stalls.week-duration-hours`', '`168`', 'Weekly auction countdown length (168h = 7 days); highest bidder claims the stall on rotation'],
            ['`stalls.levels.1..3`', '`12 / 18 / 24`', 'Shelf capacity, commission rate %, and upgrade cost per stall tier'],
            ['`stalls.floating-display.max-items`', '`3`', 'Maximum 3D rotating showcase items rendered above each stall (`1` – `3`)'],
            ['`resource-pack.prefer-external-files`', '`true`', 'Serves modified ZIPs from `plugins/MerchantStalls/resource-packs/` when present'],
            ['`resource-pack.assume-external-pack`', '`false`', 'Enable (`true`) when Nexo/ItemsAdder handles pack delivery (`resource-pack.enabled: false`) so PNG UI renders automatically'],
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'MerchantStalls',
      title: 'Yapılandırma (config.yml)',
      description: 'Ekonomi, tezgah seviyeleri, haftalık ihale, 3D vitrin, arayüz modu, dahili kaynak paketi sunucusu ve Redis ayarları.',
      blocks: [
        {
          type: 'code',
          filename: 'plugins/MerchantStalls/config.yml',
          lang: 'yaml',
          code: `language: tr

storage:
  type: json
  migrate-from-json: true
  sqlite:
    file: "merchantstalls.db"
  mysql:
    host: "127.0.0.1"
    port: 3306
    database: "merchantstalls"
    username: "root"
    password: ""
    use-ssl: false
    pool-size: 10

ui:
  prefer-dialogs: false
  allow-player-switch: true

economy:
  provider: internal
  starting-balance: 1000
  currency-name: "Coins"
  currency-symbol: ""

stalls:
  claim-fee: 500
  max-listings: 12
  sales-fee-percent: 10
  max-name-length: 28
  max-stalls-per-player: 1
  week-duration-hours: 168
  min-bid: 500
  bid-increment: 100
  npc-wave-distance: 5.5
  npc-wave-cooldown-seconds: 12
  levels:
    1:
      slots: 12
      fee-percent: 10
      upgrade-cost: 0
    2:
      slots: 18
      fee-percent: 7
      upgrade-cost: 1500
    3:
      slots: 24
      fee-percent: 4
      upgrade-cost: 4000
  floating-display:
    enabled: true
    max-items: 3
    spin-speed-degrees: 8.0
  blocked-lore-keywords:
    - "soulbound"
    - "quest item"
    - "locked"
    - "untradeable"
    - "ruhbagi"
    - "kilitli"

resource-pack:
  enabled: true
  assume-external-pack: false
  host: "127.0.0.1"
  port: 8085
  required: false
  send-on-join: true
  export-to-folder: true
  prefer-external-files: true

redis:
  enabled: false
  server-id: "auth-1"
  host: "127.0.0.1"
  port: 6379
  password: ""
  channel: "merchantstalls:events"`,
        },
        {
          type: 'heading',
          id: 'key-reference',
          level: 2,
          text: 'Önemli Ayar Açıklamaları',
        },
        {
          type: 'table',
          headers: ['Ayar Yolu', 'Varsayılan', 'Açıklama'],
          rows: [
            ['`storage.type`', '`json`', 'Veritabanı motoru: `json` (`data.json`), `sqlite` (HikariCP WAL) veya `mysql` (HikariCP havuzlu)'],
            ['`storage.migrate-from-json`', '`true`', 'SQLite veya MySQL’e geçerken mevcut `data.json` verilerini otomatik aktarır'],
            ['`economy.provider`', '`internal`', 'Ekonomi altyapısı: `internal` (Redis Coin), `vault` (EssentialsX/CMI) veya `playerpoints`'],
            ['`ui.prefer-dialogs`', '`false`', '`false` iken `1.21.8+` dahil herkese varsayılan Klasik Sandık açılır; `true` iken Modern Menü varsayılan olur'],
            ['`ui.allow-player-switch`', '`true`', 'İsteyen oyuncuların menü butonu veya `/stall mod` ile görünüm değiştirmesine izin verir'],
            ['`stalls.week-duration-hours`', '`168`', 'Haftalık tezgah süresi (`168` saat = 7 gün). Süre sonunda en yüksek teklifi veren devralır'],
            ['`stalls.levels.1..3`', '`12 / 18 / 24`', 'Her tezgah seviyesinin raf slot sayısı, satış kesintisi (%) ve yükseltme bedeli'],
            ['`stalls.floating-display.max-items`', '`3`', 'Tezgahın üzerinde dönerek gösterilecek en fazla 3D eşya sayısı (`1–3`)'],
            ['`resource-pack.prefer-external-files`', '`true`', '`plugins/MerchantStalls/resource-packs/` içindeki düzenlenmiş zip dosyalarına öncelik verir'],
            ['`resource-pack.assume-external-pack`', '`false`', 'Paketi Nexo/ItemsAdder gönderiyorsa (`resource-pack.enabled: false`) PNG Dialog ve ikonların aktif olması için `true` yapın'],
          ],
        },
      ],
    },
  },
  {
    slug: 'ms-menus',
    resource: 'merchantstalls',
    groupKey: 'merchantstalls',
    icon: 'layout',
    en: {
      eyebrow: 'MerchantStalls',
      title: 'Menu Editor (menus.yml)',
      description: 'Customize every chest slot, button material, filler item, quantity preset, and Modern UI layout via plugins/MerchantStalls/menus.yml.',
      blocks: [
        {
          type: 'p',
          text: '**MerchantStalls** separates all visual layouts into `plugins/MerchantStalls/menus.yml`. You can move buttons to different slots, adjust inventory sizes, customize materials, add decorative border fillers (including custom `item-model` and `tooltip-style` values), change Buy Qty presets, and resize Modern Dialog panels — then apply changes live with `/stall reload`.',
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'Slot Coordinates & Resource Pack Alignment',
          body: [
            'Default slot coordinates (`0–53` for a `54`-slot chest GUI) align directly with the bundled custom dark Resource Pack PNGs. If you disable the resource pack (`resource-pack.enabled: false`) or use a custom pack, you can freely rearrange every button slot and add decorative panes using `fillers:`.',
          ],
        },
        {
          type: 'heading',
          id: 'menus-yml-full',
          level: 2,
          text: 'Complete menus.yml Structure',
        },
        {
          type: 'tabs',
          items: [
            {
              label: 'Full menus.yml',
              filename: 'plugins/MerchantStalls/menus.yml',
              lang: 'yaml',
              code: `dialogs:
  panel-width: 474
  desc-width: 344
  col2-button-width: 178
  col3-button-width: 122
  items-per-page: 4
  browse-per-page: 8
  show-player-heads: true
  png-mode: auto
  show-title-logo: false
  title-left-pad: 0
  buy-presets: [1, 8, 16]

chest:
  defaults:
    size: 54
    card-icon-slots: [10, 11, 12, 13, 14, 15, 28, 29, 30, 31, 32, 33]
    card-price-slots: [19, 20, 21, 22, 23, 24, 37, 38, 39, 40, 41, 42]
    tabs:
      shelf:
        slots: [0, 1]
        active-material: LIME_STAINED_GLASS_PANE
        inactive-material: GRAY_STAINED_GLASS_PANE
      manage:
        slots: [2, 3]
        active-material: LIME_STAINED_GLASS_PANE
        inactive-material: GRAY_STAINED_GLASS_PANE
      sales:
        slots: [4, 5]
        active-material: LIME_STAINED_GLASS_PANE
        inactive-material: GRAY_STAINED_GLASS_PANE
    close-button:
      slots: [8]
      material: BARRIER
    switch-button:
      slots: [53]
      material: WRITABLE_BOOK
    page-prev:
      slots: [25]
      material: ARROW
    page-next:
      slots: [26]
      material: ARROW

  menus:
    manage:
      size: 54
      week-slots: [18, 19, 20, 21, 22]
      week-material: CLOCK
      rename-slots: [23, 24]
      rename-material: NAME_TAG
      upgrade-slots: [25, 26]
      upgrade-material: NETHER_STAR
      bid-slots: [32, 33, 34, 35]
      bid-material: GOLD_BLOCK
      giveup-slots: [41, 42, 43, 44]
      giveup-material: RED_CONCRETE
      fillers: []`,
            },
            {
              label: 'Custom Border Fillers Example',
              filename: 'plugins/MerchantStalls/menus.yml',
              lang: 'yaml',
              code: `chest:
  menus:
    browse:
      size: 54
      title: "&8» Market Directory"
      start-slot: 9
      end-slot: 44
      claimed-material: PLAYER_HEAD
      free-material: LECTERN
      fillers:
        - slots: [45, 46, 47, 48, 49, 50, 51, 52]
          material: BLACK_STAINED_GLASS_PANE
          name: " "
          invisible: false
        - slots: [49]
          material: NETHER_STAR
          name: "&eWelcome to the Market"
          lore:
            - "&7Click any stall above to enter!"
          tooltip-style: "merchantstalls:stall_gold"`,
            },
          ],
        },
        {
          type: 'heading',
          id: 'menus-options',
          level: 2,
          text: 'Available Options Per Menu',
        },
        {
          type: 'table',
          headers: ['Menu Key', 'Configurable Keys', 'Special Notes'],
          rows: [
            ['`chest.defaults`', '`card-icon-slots`, `card-price-slots`, `tabs.*`, `browse-tabs.*`, `back-button`, `coin-display`, `close-button`, `switch-button`, `page-prev`, `page-next`', 'Moving any slot automatically updates both rendering and click listeners!'],
            ['`shelf` / `buyer-shop`', '`size`, `title`, `empty-slot`, `empty-material`, `mail-slots`, `mail-material`, `fillers`', 'Supports multi-page pagination automatically based on `card-icon-slots.length`'],
            ['`manage`', '`week-slots`, `top-bid-slots`, `your-bid-slots`, `rename-slots`, `upgrade-slots`, `bid-slots`, `giveup-slots`, `*-material`, `fillers`', 'Any list of slots becomes clickable as one multi-slot button'],
            ['`upgrade`', '`tiers.1..3.{material, center-slot, hit-slots}`, `fillers`', '`hit-slots` fill invisible clickable hitboxes around each card icon'],
            ['`buy-qty`', '`preview-slot`, `preset-slots`, `preset-values`, `back-slots`, `minus-slots`, `plus-slots`, `confirm-slots`, `fillers`', '`preset-values`: `-2` resolves to half stock, `-1` resolves to full stock'],
            ['`search`', '`clear-slots`, `sort-slots`, `find-slots`, `*-material`, `fillers`', 'Right-hand control panel for clearing, sorting, and typing keywords'],
            ['`dialogs`', '`panel-width`, `desc-width`, `col2-button-width`, `col3-button-width`, `items-per-page`, `browse-per-page`, `show-player-heads`, `png-mode`, `show-title-logo`, `title-left-pad`, `buy-presets`', 'Controls PNG canvas Dialog mode (`auto` | `always` | `never`), title logo badge, pagination density, and skin heads in Modern UI'],
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'MerchantStalls',
      title: 'Menü Düzenleme (menus.yml)',
      description: 'Klasik menü slotlarını, materyalleri, dolgu eşyalarını (fillers), adet presetlerini ve Modern Menü ölçülerini YAML’dan özelleştirin.',
      blocks: [
        {
          type: 'p',
          text: '**MerchantStalls**, tüm menü konumlarını ve görsel yerleşimini `plugins/MerchantStalls/menus.yml` dosyasında tutar. Slot numaralarını kaydırabilir, menü başlıklarını ve boyutlarını değiştirebilir, çerçeve için cam/dekoratif eşya ekleyebilir (`item-model` ve `tooltip-style` dahil), adet butonlarını (`1, 8, 16, Yarım, Tümü`) düzenleyebilir ve `/stall reload` ile anında uygulayabilirsiniz.',
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'Slot Hizalaması ve Paket Uyumu',
          body: [
            'Varsayılan `54` slotlu koordinatlar dahili koyu tema Resource Pack görselleriyle birebir hizalıdır. Kendi tasarımınızı yapmak veya paketsiz görünümü süslemek isterseniz herhangi bir menünün `slots:` ve `fillers:` bölümlerini dilediğiniz gibi değiştirebilirsiniz; tıklama algılama da yeni slotlara otomatik taşınır.',
          ],
        },
        {
          type: 'heading',
          id: 'menus-yml-full',
          level: 2,
          text: 'menus.yml Örnek Yapısı',
        },
        {
          type: 'tabs',
          items: [
            {
              label: 'Temel menus.yml',
              filename: 'plugins/MerchantStalls/menus.yml',
              lang: 'yaml',
              code: `dialogs:
  panel-width: 474
  desc-width: 344
  col2-button-width: 178
  col3-button-width: 122
  items-per-page: 4
  browse-per-page: 8
  show-player-heads: true
  png-mode: auto
  show-title-logo: false
  title-left-pad: 0
  buy-presets: [1, 8, 16]

chest:
  defaults:
    size: 54
    card-icon-slots: [10, 11, 12, 13, 14, 15, 28, 29, 30, 31, 32, 33]
    card-price-slots: [19, 20, 21, 22, 23, 24, 37, 38, 39, 40, 41, 42]
    close-button:
      slots: [8]
      material: BARRIER
    switch-button:
      slots: [53]
      material: WRITABLE_BOOK
    page-prev:
      slots: [25]
      material: ARROW
    page-next:
      slots: [26]
      material: ARROW

  menus:
    manage:
      size: 54
      week-slots: [18, 19, 20, 21, 22]
      week-material: CLOCK
      rename-slots: [23, 24]
      rename-material: NAME_TAG
      upgrade-slots: [25, 26]
      upgrade-material: NETHER_STAR
      bid-slots: [32, 33, 34, 35]
      bid-material: GOLD_BLOCK
      giveup-slots: [41, 42, 43, 44]
      giveup-material: RED_CONCRETE
      fillers: []`,
            },
            {
              label: 'Dolgu (Filler) Ekleme Örneği',
              filename: 'plugins/MerchantStalls/menus.yml',
              lang: 'yaml',
              code: `chest:
  menus:
    browse:
      size: 54
      title: "&8» Pazar Tezgahları"
      start-slot: 9
      end-slot: 44
      claimed-material: OAK_SIGN
      free-material: LECTERN
      fillers:
        - slots: [45, 46, 47, 48, 49, 50, 51, 52]
          material: BLACK_STAINED_GLASS_PANE
          name: " "
          invisible: false
        - slots: [49]
          material: NETHER_STAR
          name: "&ePazara Hoş Geldin"
          lore:
            - "&7Alışveriş için tezgahlara tıkla!"
          tooltip-style: "merchantstalls:stall_gold"`,
            },
          ],
        },
        {
          type: 'heading',
          id: 'menus-options',
          level: 2,
          text: 'Menü Bazlı Ayar Alanları',
        },
        {
          type: 'table',
          headers: ['Menü Anahtarı', 'Düzenlenebilir Alanlar', 'Notlar'],
          rows: [
            ['`chest.defaults`', '`card-icon-slots`, `card-price-slots`, `tabs.*`, `browse-tabs.*`, `back-button`, `coin-display`, `close-button`, `switch-button`, `page-prev`, `page-next`', 'Hangi slotu değiştirirseniz tıklama olayı da otomatik o slota geçer'],
            ['`shelf` / `buyer-shop`', '`size`, `title`, `empty-slot`, `empty-material`, `mail-slots`, `mail-material`, `fillers`', '`card-icon-slots` uzunluğuna göre sayfalama otomatik hesaplanır'],
            ['`manage`', '`week-slots`, `top-bid-slots`, `your-bid-slots`, `rename-slots`, `upgrade-slots`, `bid-slots`, `giveup-slots`, `*-material`, `fillers`', 'Çoklu slot listesi tek geniş buton gibi çalışır'],
            ['`upgrade`', '`tiers.1..3.{material, center-slot, hit-slots}`, `fillers`', '`hit-slots` seviye kartının etrafındaki tıklanabilir görünmez alanlardır'],
            ['`buy-qty`', '`preview-slot`, `preset-slots`, `preset-values`, `back-slots`, `minus-slots`, `plus-slots`, `confirm-slots`, `fillers`', '`preset-values` içinde `-2` yarı stok, `-1` tam stok anlamına gelir'],
            ['`search`', '`clear-slots`, `sort-slots`, `find-slots`, `*-material`, `fillers`', 'Temizleme, sıralama ve kelime arama sağ kontrol butonları'],
            ['`dialogs`', '`panel-width`, `desc-width`, `col2-button-width`, `col3-button-width`, `items-per-page`, `browse-per-page`, `show-player-heads`, `png-mode`, `show-title-logo`, `title-left-pad`, `buy-presets`', 'PNG Canvas Dialog modunu (`auto` | `always` | `never`), başlık logosunu, piksel genişliklerini, sayfa yoğunluğunu ve oyuncu kafalarını yönetir'],
          ],
        },
      ],
    },
  },
  {
    slug: 'ms-resource-pack',
    resource: 'merchantstalls',
    groupKey: 'merchantstalls',
    icon: 'package',
    en: {
      eyebrow: 'MerchantStalls',
      title: 'Resource Pack & Nexo Integration',
      description: 'Automatic dual-version HTTP resource pack hosting (1.21.4–26.x) plus step-by-step Nexo, ItemsAdder & Oraxen merging.',
      blocks: [
        {
          type: 'p',
          text: 'MerchantStalls ships with four pre-built resource packs isolated cleanly under the `merchantstalls:` namespace so nothing collides with vanilla textures or your existing server pack:',
        },
        {
          type: 'table',
          headers: ['Exported File', 'Target Versions', 'HTTP Endpoint'],
          rows: [
            ['`MerchantStalls-pack-26.2.zip`', '`1.21.9+` / `26.2` (EN)', '`/pack-modern.zip` (`language: en`)'],
            ['`MerchantStalls-pack-26.2-tr.zip`', '`1.21.9+` / `26.2` (TR)', '`/pack-modern.zip` (`language: tr`)'],
            ['`MerchantStalls-pack-legacy.zip`', '`1.21.4` – `1.21.8` (EN)', '`/pack-legacy.zip` (`language: en`)'],
            ['`MerchantStalls-pack-legacy-tr.zip`', '`1.21.4` – `1.21.8` (TR)', '`/pack-legacy.zip` (`language: tr`)'],
          ],
        },
        {
          type: 'heading',
          id: 'nexo-merge',
          level: 2,
          text: 'Merging Into Nexo / ItemsAdder / Oraxen',
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Disable Built-in HTTP Pack Delivery',
              body: 'Prevent two separate packs from overwriting each other on join by setting `resource-pack.enabled: false` in `config.yml` (keep `export-to-folder: true` on first run so the ZIP files are extracted).',
            },
            {
              title: 'Run the One-Click Exporter or Copy Manually',
              body: 'Run `/stall pack export nexo` (or `/stall pack export itemsadder`) in-game or via console to generate ready-to-drop assets + YAML items inside `plugins/MerchantStalls/exports/`, then copy `pack/assets/` into `plugins/Nexo/pack/assets/` or `contents/merchantstalls/` into `plugins/ItemsAdder/contents/`.',
            },
            {
              title: 'Keep Client UI Styling Consistent',
              body: 'Once merged into your primary pack, set `resource-pack.assume-external-pack: true` in `config.yml` (or `dialogs.png-mode: always` in `menus.yml`), rebuild your Nexo/ItemsAdder pack, and reload. MerchantStalls references `merchantstalls:*` fonts, PNG Dialog banners, models, and tooltips automatically.',
            },
          ],
        },
        {
          type: 'heading',
          id: 'pack-gallery',
          level: 2,
          text: 'Bundled Resource Pack Gallery',
        },
        {
          type: 'gallery',
          items: [
            {
              src: './screenshots/modern-dialog-animated.gif',
              title: 'Unified 450px RPG Dialog Canvas',
              badge: 'Live Animation',
              pixelated: true,
              caption: 'Seamless obsidian & burnished gold 450px RPG frame featuring inline animated stall/coin/mail sprites and zero sky gaps.',
            },
            {
              src: './screenshots/ingame-manage-tr.png',
              title: 'In-Game Capture — Manage Menu',
              badge: 'Normal Menu + Pack',
              caption: 'Classic textured chest UI with custom buttons, auction countdown, and instant bag click listing.',
            },
            {
              src: './screenshots/tex-en-upgrade.png',
              title: 'Tier Upgrades Sheet (`upgrade.png`)',
              badge: 'Pixel UI',
              pixelated: true,
              caption: '3-tier progression layout showing 12 → 18 → 24 slots and decreasing tax rates.',
            },
            {
              src: './screenshots/tex-en-buy.png',
              title: 'Quantity Selector Sheet (`buy.png`)',
              badge: 'Pixel UI',
              pixelated: true,
              caption: 'Preset amounts (1 / 8 / 16 / Half / Max) plus -1/+1 buttons and stack preview.',
            },
            {
              src: './screenshots/tex-en-search.png',
              title: 'Global Search Sheet (`search.png`)',
              badge: 'Pixel UI',
              pixelated: true,
              caption: 'Marketplace item search screen with Clear Filter, Sort Order, and Find controls.',
            },
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'MerchantStalls',
      title: 'Kaynak Paketi ve Nexo Entegrasyonu',
      description: '1.21.4–26.x çift sürüm uyumlu dahili HTTP paket sunucusu ve Nexo / ItemsAdder / Oraxen birleştirme rehberi.',
      blocks: [
        {
          type: 'p',
          text: 'MerchantStalls, tüm fontları, koyu menü görsellerini, `invisible` / `coin` item modellerini ve tooltip çerçevelerini tamamen izole `merchantstalls:` namespace’i altında sunar; kendi sunucu paketinizle çakışmaz.',
        },
        {
          type: 'table',
          headers: ['Dışa Aktarılan Dosya', 'Hedef Sürümler', 'HTTP Adresi'],
          rows: [
            ['`MerchantStalls-pack-26.2.zip`', '`1.21.9+` / `26.2` (EN)', '`/pack-modern.zip` (`language: en`)'],
            ['`MerchantStalls-pack-26.2-tr.zip`', '`1.21.9+` / `26.2` (TR)', '`/pack-modern.zip` (`language: tr`)'],
            ['`MerchantStalls-pack-legacy.zip`', '`1.21.4` – `1.21.8` (EN)', '`/pack-legacy.zip` (`language: en`)'],
            ['`MerchantStalls-pack-legacy-tr.zip`', '`1.21.4` – `1.21.8` (TR)', '`/pack-legacy.zip` (`language: tr`)'],
          ],
        },
        {
          type: 'heading',
          id: 'nexo-merge',
          level: 2,
          text: 'Nexo / ItemsAdder / Oraxen ile Birleştirme',
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Dahili HTTP Gönderimini Kapatın',
              body: '`config.yml` içinden `resource-pack.enabled: false` yapın ki girişte iki ayrı paket çakışmasın. `plugins/MerchantStalls/resource-packs/` klasöründe 4 zip dosyası hazır bekler.',
            },
            {
              title: 'Tek Tuşla Export Komutunu Çalıştırın',
              body: 'Oyun içi veya konsoldan `/stall pack export nexo` (ya da `/stall pack export itemsadder`) çalıştırın; `plugins/MerchantStalls/exports/` altına hazır doku klasörü + YAML tanımı üretilir. Çıkan klasörü doğrudan `plugins/Nexo/` veya `plugins/ItemsAdder/contents/` içine atın.',
            },
            {
              title: 'Ana Paketi Yeniden Derleyin',
              body: 'Nexo/ItemsAdder paketinizi reload edin. Eklenti `merchantstalls:*` font ve dokularını otomatik okuyacaktır.',
            },
          ],
        },
        {
          type: 'heading',
          id: 'pack-gallery',
          level: 2,
          text: 'Paket Görselleri ve Ekran Görüntüsü',
        },
        {
          type: 'gallery',
          items: [
            {
              src: './screenshots/modern-dialog-animated.gif',
              title: 'Birleşik 450px RPG PNG Dialog Arayüzü',
              badge: 'Canlı Animasyon',
              pixelated: true,
              caption: 'Üst sekmeler, coin kasası, ikili kartlar ve posta görünümünü 0px boşluksuz tek çerçevede birleştiren hareketli PNG Canvas sistemi.',
            },
            {
              src: './screenshots/ingame-manage-tr.png',
              title: 'Oyun İçi Görünüm — Normal Menü',
              badge: 'Normal Menü + Pack',
              caption: 'Özel dokulu Yönetim menüsü, haftalık ihale sayacı ve alt envanterden tek tıkla eşya ekleme.',
            },
            {
              src: './screenshots/tex-en-upgrade.png',
              title: 'Seviye Yükseltme Şablonu (`upgrade.png`)',
              badge: 'Piksel UI',
              pixelated: true,
              caption: '12 → 18 → 24 raf kapasitesi ve komisyon indirimlerini gösteren yükseltme arayüzü.',
            },
            {
              src: './screenshots/tex-en-buy.png',
              title: 'Adet Seçim Şablonu (`buy.png`)',
              badge: 'Piksel UI',
              pixelated: true,
              caption: 'Hızlı presetler (1 / 8 / 16 / Yarım / Tümü), -1/+1 ve Satın Al onay alanı.',
            },
            {
              src: './screenshots/tex-en-search.png',
              title: 'Global Arama Şablonu (`search.png`)',
              badge: 'Piksel UI',
              pixelated: true,
              caption: 'Filtre temizleme, sıralama döngüsü ve kelime arama butonlu pazar arama paneli.',
            },
          ],
        },
      ],
    },
  },
  {
    slug: 'ms-messages',
    resource: 'merchantstalls',
    groupKey: 'merchantstalls',
    icon: 'languages',
    en: {
      eyebrow: 'MerchantStalls',
      title: 'Messages & Translations',
      description: 'Editing messages-en.yml / messages-tr.yml, legacy color codes, and placeholders.',
      blocks: [
        {
          type: 'p',
          text: 'All player-facing chat messages, holograms, GUI titles/lores, and Modern UI headers live in `messages-en.yml` (when `language: en`) and `messages-tr.yml` (when `language: tr`). Missing keys from plugin updates are automatically merged cleanly on startup and `/stall reload`.',
        },
        {
          type: 'table',
          headers: ['Placeholder', 'Context', 'Value'],
          rows: [
            ['`{balance}`', 'Hub, Mail, Shop, Coins', 'Formatted player balance (e.g. `2,669`)'],
            ['`{name}`', 'Hologram, Manage, Renamed', 'Effective stall name'],
            ['`{owner}`', 'Hologram, Browse, Shop', 'Stall owner username'],
            ['`{fee}` / `{net}`', 'Sales, Sold Notify', 'Commission % or fee coins & net payout'],
            ['`{used}` / `{max}`', 'Shelf, Add Item, Hub', 'Current shelf count and tier capacity'],
            ['`{lmb}`', 'Hologram line 3', 'Left-click mouse icon glyph (or `[Click]` fallback)'],
          ],
        },
      ],
    },
    tr: {
      eyebrow: 'MerchantStalls',
      title: 'Mesajlar ve Çeviri',
      description: 'messages-tr.yml ve messages-en.yml düzenleme, renk kodları ve değişken (placeholder) listesi.',
      blocks: [
        {
          type: 'p',
          text: 'Sohbet mesajları, hologram metinleri, tüm klasik & modern menü başlıkları `config.yml` içindeki `language:` ayarına göre `messages-tr.yml` veya `messages-en.yml` dosyasından okunur. Eklenti güncellemelerinde yeni eklenen anahtarlar mevcut çevirilerinizi silmeden otomatik eklenir.',
        },
        {
          type: 'table',
          headers: ['Değişken', 'Kullanıldığı Yer', 'Açıklama'],
          rows: [
            ['`{balance}`', 'Pazar, Posta, Bakiye', 'Formatlı coin bakiyesi (ör. `2,669`)'],
            ['`{name}`', 'Hologram, Yönetim, İsimlendirme', 'Tezgahın görünen adı'],
            ['`{owner}`', 'Hologram, Liste, Dükkan', 'Tezgah sahibinin kullanıcı adı'],
            ['`{fee}` / `{net}`', 'Satış, Bildirimler', 'Komisyon oranı/tutarı ve postaya giden net gelir'],
            ['`{used}` / `{max}`', 'Raf, Eşya Ekleme', 'Dolu slot ve tezgah seviyesine göre maksimum slot'],
            ['`{lmb}`', 'Hologram 3. satır', 'Sol tık fare ikonu glifi (paketsizde `[Click]`)'],
          ],
        },
      ],
    },
  },
];
