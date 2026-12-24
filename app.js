
    const STORAGE_KEY = 'kp_music_studio_state_v1';

    function escapeHtml(value) {
      return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      })[char]);
    }

    function safeExternalUrl(value) {
      try {
        const url = new URL(String(value || '').trim());
        return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
      } catch {
        return '';
      }
    }
    const SUPABASE_URL = 'https://fkmgojkylazvjdufcqkc.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_k5SHltuQzIQ9S07_b9M8ng_DvOBEBPW';

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

    const CURRENCY_RATES = {
      IDR: { symbol: 'Rp', rate: 1, decimals: 0 },
      SGD: { symbol: 'S$', rate: 0.000085, decimals: 2 },
      MYR: { symbol: 'RM', rate: 0.00028, decimals: 2 },
      BND: { symbol: 'B$', rate: 0.000085, decimals: 2 },
      THB: { symbol: '฿', rate: 0.0022, decimals: 2 },
      PHP: { symbol: '₱', rate: 0.0036, decimals: 2 },
      VND: { symbol: '₫', rate: 1.58, decimals: 0 },
      KHR: { symbol: '៛', rate: 0.25, decimals: 0 },
      LAK: { symbol: '₭', rate: 1.38, decimals: 0 },
      MMK: { symbol: 'K', rate: 0.13, decimals: 0 },
      USD: { symbol: '$', rate: 0.000063, decimals: 2 },
      EUR: { symbol: '€', rate: 0.000058, decimals: 2 }
    };

    const defaultState = {
      currency: 'IDR',
      settings: {
        brandName: 'KP MUSIC STUDIO',
        tagline: 'MUSIC • AUDIO • PRODUCTION • RECORDING',
        heroTitle: 'Solusi Musik & Produksi Audio dalam Satu Studio.',
        heroSubtitle: 'Pilih layanan di bawah untuk langsung masuk ke halaman katalog sequencer, audio plugins, dan jadwal rekaman studio.',
        heroBgUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1800&q=85',
        logoUrl: '',
        waNumber: '6281234567890',
        danaNumber: '0812-3456-7890 (a.n. KP MUSIC STUDIO)',
        bankInfo: 'SeaBank / Transfer Bank — 9012 3456 7890 (a.n. KP MUSIC STUDIO)',
        qrisImageUrl: '',
        dpPercent: 50,
        adminEmail: 'amisofficial26@gmail.com'
      },
      products: [
        {
          id: 'seq-1',
          category: 'sequencer',
          title: 'Dewa 19 — Arjuna',
          meta: 'WAV 48kHz / 24-bit • 128 BPM • Key: Em • Click & Cue Left',
          imageUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80',
          youtubeReviewUrl: '',
          discount: 0,
          description: 'Sequencer WAV 48kHz/24-bit lengkap dengan jalur Click & Cue terpisah untuk kebutuhan live band.',
          variants: [
            { name: 'Stereo WAV (Click Left / Track Right)', price: 75000, driveUrl: 'https://drive.google.com/' },
            { name: 'Multitrack Stems WAV (Separated Tracks)', price: 135000, driveUrl: 'https://drive.google.com/' }
          ]
        },
        {
          id: 'seq-2',
          category: 'sequencer',
          title: 'For Revenge — Penyangkalan',
          meta: 'WAV 48kHz / 24-bit • 144 BPM • Key: Bm • Live Ready',
          imageUrl: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=800&q=80',
          youtubeReviewUrl: '',
          discount: 10,
          description: 'Aransemen penuh synth, ambience, dan perkusi tambahan siap panggung dengan tempo presisi.',
          variants: [
            { name: 'Stereo WAV (Click Left / Track Right)', price: 75000, driveUrl: 'https://drive.google.com/' },
            { name: 'Multitrack Stems WAV (Separated Tracks)', price: 135000, driveUrl: 'https://drive.google.com/' }
          ]
        },
        {
          id: 'seq-3',
          category: 'sequencer',
          title: 'Sheila On 7 — Seberapa Pantas',
          meta: 'WAV 48kHz / 24-bit • 112 BPM • Key: G • Click & Cue Left',
          imageUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=800&q=80',
          youtubeReviewUrl: '',
          discount: 0,
          description: 'Backing track WAV jernih dengan guide vokal dan metronome terpisah.',
          variants: [
            { name: 'Stereo WAV (Click Left / Track Right)', price: 75000, driveUrl: 'https://drive.google.com/' },
            { name: 'Multitrack Stems WAV (Separated Tracks)', price: 130000, driveUrl: 'https://drive.google.com/' }
          ]
        },
        {
          id: 'seq-4',
          category: 'sequencer',
          title: 'Last Child — Duka',
          meta: 'WAV 48kHz / 24-bit • 76 BPM • Key: C • Click & Cue Left',
          imageUrl: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=800&q=80',
          youtubeReviewUrl: '',
          discount: 0,
          description: 'Piano, strings, dan atmosfer dinamis 48kHz/24-bit untuk penampilan live maupun akustik.',
          variants: [
            { name: 'Stereo WAV (Click Left / Track Right)', price: 75000, driveUrl: 'https://drive.google.com/' },
            { name: 'Multitrack Stems WAV (Separated Tracks)', price: 130000, driveUrl: 'https://drive.google.com/' }
          ]
        },
        {
          id: 'seq-5',
          category: 'sequencer',
          title: 'NDX A.K.A — Nemen',
          meta: 'WAV 48kHz / 24-bit • 132 BPM • Key: Am • Koplo / Live Ready',
          imageUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80',
          youtubeReviewUrl: '',
          discount: 0,
          description: 'Sequencer kendang, bassline, dan synth koplo bertenaga siap manggung.',
          variants: [
            { name: 'Stereo WAV (Click Left / Track Right)', price: 80000, driveUrl: 'https://drive.google.com/' },
            { name: 'Multitrack Stems WAV (Separated Tracks)', price: 140000, driveUrl: 'https://drive.google.com/' }
          ]
        },
        {
          id: 'seq-6',
          category: 'sequencer',
          title: 'Hindia — Evaluasi',
          meta: 'WAV 48kHz / 24-bit • 98 BPM • Key: F • Click & Cue Left',
          imageUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80',
          youtubeReviewUrl: '',
          discount: 0,
          description: 'Layer synth modern dan ritmik presisi dengan jalur Click & Cue siap panggung.',
          variants: [
            { name: 'Stereo WAV (Click Left / Track Right)', price: 75000, driveUrl: 'https://drive.google.com/' },
            { name: 'Multitrack Stems WAV (Separated Tracks)', price: 130000, driveUrl: 'https://drive.google.com/' }
          ]
        },
        {
          id: 'plg-1',
          category: 'plugin',
          title: 'KP Vocal Chain Preset Pack',
          meta: 'DAW Presets • Cubase / Studio One / Reaper • v2.1',
          imageUrl: 'https://images.unsplash.com/photo-1598653222000-6b7b7a552625?auto=format&fit=crop&w=800&q=80',
          youtubeReviewUrl: '',
          discount: 0,
          description: 'Kumpulan rantai efek vokal pop, rock, dan ballad siap pakai untuk hasil vokal jernih dan hangat.',
          variants: [
            { name: 'Standard Preset Bundle', price: 120000, driveUrl: 'https://drive.google.com/' }
          ]
        },
        {
          id: 'plg-2',
          category: 'plugin',
          title: 'Live Sequencer Ableton / Cubase Template',
          meta: 'Multi-Out Routing • Click & Cue Bus • 48kHz',
          imageUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80',
          youtubeReviewUrl: '',
          discount: 0,
          description: 'Template DAW siap panggung dengan routing otomatis ke audio interface multi-channel.',
          variants: [
            { name: 'Full Studio & Live Template', price: 150000, driveUrl: 'https://drive.google.com/' }
          ]
        }
      ],
      packages: [
        {
          id: 'pkg-1',
          name: 'Paket 1 — Raw Recording',
          bandPrice: 500000,
          vocalPrice: 150000,
          description: 'Perekaman track mentah (raw audio) per lagu dengan monitoring rapi siap olah.'
        },
        {
          id: 'pkg-2',
          name: 'Paket 2 — Mixing & Mastering',
          bandPrice: 300000,
          vocalPrice: 100000,
          description: 'Proses balancing, tone shaping, dinamika, dan mastering akhir untuk standar rilis/digital.'
        },
        {
          id: 'pkg-3',
          name: 'Paket 3 — Record + Mixing & Mastering',
          bandPrice: 700000,
          vocalPrice: 220000,
          description: 'Paket lengkap sesi rekaman hingga hasil akhir mixing & mastering siap rilis.'
        },
        {
          id: 'pkg-4',
          name: 'Paket 4 — Record + Mixing & Mastering + Sequencer',
          bandPrice: 850000,
          vocalPrice: 280000,
          description: 'Paket menyeluruh termasuk penyiapan sequencer/guide, rekaman, hingga mixing & mastering.'
        }
      ],
      videos: [
        {
          id: 'vid-1',
          title: 'Dewa 19 — Kangen (Live Studio Session)',
          genre: 'Pop / Rock • Studio Recording',
          youtubeId: 'M7lc1UVf-VE'
        }
      ],
      services: [
        { title: 'Sequencer Production', desc: 'Pembuatan backing track Stereo & Multitrack WAV 48kHz/24-bit presisi untuk kebutuhan live band dan event.' },
        { title: 'All-Genre Studio Recording', desc: 'Sesi perekaman vokal, gitar, bass, drum, dan instrumen akustik dengan monitoring nyaman.' },
        { title: 'Mixing & Mastering', desc: 'Penyempurnaan keseimbangan frekuensi, dinamika, dan loudness siap distribusi Spotify, Apple Music, dan YouTube.' },
        { title: 'Music Arrangement & Jingle', desc: 'Aransemen lagu orisinal, lagu cover, scoring konten, hingga jingle komersial.' },
        { title: 'Audio Plugins & DAW Templates', desc: 'Preset mixing dan template live sequencer untuk mempercepat produksi musisi mandiri.' },
        { title: 'Raw File Delivery via Google Drive', desc: 'Pengiriman hasil track mentah (raw stems) terorganisir rapi langsung melalui Client Portal.' }
      ],
      faqs: [
        { q: 'Bagaimana cara mengunduh Sequencer atau Plugin setelah membeli?', a: 'Setelah checkout dan melakukan pembayaran via QRIS/DANA/Transfer, pesanan Anda akan diverifikasi Admin. Anda bisa mengecek Kode Pesanan (ORD-...) di menu Client Portal untuk langsung membuka link Google Drive.' },
        { q: 'Apakah file Sequencer sudah dipisah antara Click/Cue dan Musik?', a: 'Ya! Varian Stereo WAV sudah memisahkan jalur Click & Cue di kanal kiri (L) dan instrumen musik di kanal kanan (R), sedangkan varian Multitrack berisi stem terpisah.' },
        { q: 'Bagaimana ketentuan booking sesi rekaman studio?', a: 'Isi formulir di halaman Booking Studio untuk mendapatkan Kode Booking (KPM-...), lalu lakukan konfirmasi DP minimal 50% agar jadwal sesi Anda dikunci.' },
        { q: 'Di mana hasil rekaman mentah (Raw Audio) dikirimkan?', a: 'Seluruh hasil raw recording maupun hasil akhir mixing & mastering akan diunggah ke Google Drive dan tautannya bisa langsung diakses menggunakan Kode Booking Anda di Client Portal.' }
      ],
      orders: [],
      bookings: []
    };

    function migrateLegacyBrandText(str) {
      if (typeof str !== 'string') return str;
      return str
        .replace(/SENAVORA MUSICWORKS/gi, 'KP MUSIC STUDIO')
        .replace(/SENAVORA/gi, 'KP MUSIC STUDIO');
    }

    function migrateLegacyBrandValues(value) {
      if (typeof value === 'string') return migrateLegacyBrandText(value);
      if (Array.isArray(value)) return value.map(migrateLegacyBrandValues);
      if (value && typeof value === 'object') {
        const migrated = {};
        for (const [key, item] of Object.entries(value)) {
          migrated[key] = migrateLegacyBrandValues(item);
        }
        return migrated;
      }
      return value;
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('senavora_musicworks_state_v3');
        if (!raw) return JSON.parse(JSON.stringify(defaultState));
        const parsed = migrateLegacyBrandValues(JSON.parse(raw));
        const mergedSettings = { ...defaultState.settings, ...(parsed.settings || {}) };
        if (!mergedSettings.logoUrl && mergedSettings.logoDataUrl) mergedSettings.logoUrl = mergedSettings.logoDataUrl;
        if (!mergedSettings.qrisImageUrl) mergedSettings.qrisImageUrl = mergedSettings.qrisUrl || mergedSettings.qrisDataUrl || '';
        delete mergedSettings.jsonBinKey;
        delete mergedSettings.jsonBinId;
        delete mergedSettings.adminPasscode;
        mergedSettings.brandName = migrateLegacyBrandText(mergedSettings.brandName) || 'KP MUSIC STUDIO';
        mergedSettings.danaNumber = migrateLegacyBrandText(mergedSettings.danaNumber);
        mergedSettings.bankInfo = migrateLegacyBrandText(mergedSettings.bankInfo);
        const migratedProducts = (parsed.products || defaultState.products).map(p => ({
          ...p,
          title: migrateLegacyBrandText(p.title),
          imageUrl: p.imageUrl || getDefaultProductImage(p.category),
          youtubeReviewUrl: p.youtubeReviewUrl || ''
        }));
        return {
          ...JSON.parse(JSON.stringify(defaultState)),
          ...parsed,
          settings: mergedSettings,
          products: migratedProducts
        };
      } catch (e) {
        return JSON.parse(JSON.stringify(defaultState));
      }
    }

    let state = loadState();
    if (state.settings) {
      delete state.settings.jsonBinKey;
      delete state.settings.jsonBinId;
      delete state.settings.adminPasscode;
      localStorage.removeItem('senavora_jsonbin_config_v1');
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        console.warn('Tidak dapat membersihkan konfigurasi lama:', e);
      }
    }
    let cart = [];
    let currentStoreFilter = 'all';
    let selectedModalProduct = null;
    let selectedModalVariantIdx = 0;
    let modalMediaSlides = [];
    let currentModalSlideIdx = 0;
    let isModalVideoMuted = false;
    let isAdminUnlocked = false;

    // First-party analytics: anonymous visitor/session IDs; no IP address or fingerprinting.
    const KP_ANALYTICS_VISITOR_KEY = 'kp_analytics_visitor_v1';
    const KP_ANALYTICS_SESSION_KEY = 'kp_analytics_session_v1';
    function kpAnalyticsId() {
      try { return crypto.randomUUID(); } catch { return 'kp-' + Date.now().toString(36) + Math.random().toString(36).slice(2); }
    }
    function kpAnalyticsIdentity() {
      let visitorId = localStorage.getItem(KP_ANALYTICS_VISITOR_KEY);
      if (!visitorId) { visitorId = kpAnalyticsId(); localStorage.setItem(KP_ANALYTICS_VISITOR_KEY, visitorId); }
      let session = null;
      try { session = JSON.parse(sessionStorage.getItem(KP_ANALYTICS_SESSION_KEY) || 'null'); } catch {}
      if (!session || !session.id || Date.now() - Number(session.lastSeen || 0) > 30 * 60 * 1000) {
        session = { id: kpAnalyticsId(), lastSeen: Date.now() };
      } else session.lastSeen = Date.now();
      sessionStorage.setItem(KP_ANALYTICS_SESSION_KEY, JSON.stringify(session));
      return { visitorId, sessionId: session.id };
    }
    function kpAnalyticsAttribution() {
      const params = new URLSearchParams(location.search);
      let source = params.get('utm_source') || '';
      let medium = params.get('utm_medium') || '';
      let campaign = params.get('utm_campaign') || '';
      if (!source && document.referrer) {
        try {
          const host = new URL(document.referrer).hostname.replace(/^www\./, '');
          if (host && host !== location.hostname) {
            source = /google|bing|yahoo|duckduckgo/.test(host) ? 'search' :
              /instagram|tiktok|facebook|youtube|twitter|x\.com/.test(host) ? host.split('.')[0] : host;
            medium = medium || 'referral';
          }
        } catch {}
      }
      if (!source) { source = 'direct'; medium = medium || 'none'; }
      return { source, medium, campaign };
    }
    function trackKpEvent(eventName, metadata = {}, identity = {}) {
      try {
        const ids = kpAnalyticsIdentity();
        const attribution = kpAnalyticsAttribution();
        const payload = {
          visitorId: ids.visitorId, sessionId: ids.sessionId, eventName,
          pagePath: location.pathname + location.search, pageTitle: document.title,
          referrer: document.referrer || '', ...attribution,
          deviceType: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'mobile' : 'desktop',
          metadata: metadata && typeof metadata === 'object' ? metadata : {},
          customerName: identity.customerName || '',
          customerWhatsapp: identity.customerWhatsapp || ''
        };
        fetch('/api/admin-orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), keepalive: true }).catch(() => {});
      } catch (error) { console.debug('Analytics skipped:', error); }
    }
    function trackCurrentPage() {
      const active = document.querySelector('.page-section.active');
      trackKpEvent('page_view', { page: active?.id?.replace('page-', '') || 'home' });
    }


async function fetchAdminProducts() {
  try {
    const { data: { session } } = await supabaseClient.auth.getSession();

    // Migrasikan gambar Base64 lama secara batch ke Supabase Storage.
    // Setiap batch kecil agar tidak memicu statement timeout.
    if (session?.access_token && !window.__legacyProductImagesMigrated) {
      let hasMoreImages = true;
      let batches = 0;
      while (hasMoreImages && batches < 12) {
        const migrationResponse = await fetch('/api/migrate-product-images', {
          method: 'POST',
          headers: { Authorization: `Bearer ${session.access_token}` }
        });
        const migrationResult = await migrationResponse.json();
        if (!migrationResponse.ok || !migrationResult.ok) {
          console.warn('Migrasi gambar produk belum selesai:', migrationResult);
          break;
        }
        hasMoreImages = Boolean(migrationResult.remaining);
        batches += 1;
        if (migrationResult.migrated === 0 && hasMoreImages) break;
      }
      window.__legacyProductImagesMigrated = !hasMoreImages;
    }

    const response = await fetch('/api/admin-products', {
      method: 'GET',
      cache: 'no-store',
      headers: session?.access_token
        ? { Authorization: `Bearer ${session.access_token}` }
        : {}
    });
    const result = await response.json();

    if (!response.ok || !result.ok) {
      console.error('Gagal mengambil produk:', result);
      showToast('Gagal mengambil produk dari database.');
      return false;
    }

    state.products = (result.products || []).map(p => {
      const variants = [{
        name: p.category === 'sequencer'
          ? 'Stereo WAV (Click Left / Track Right)'
          : 'Standard License / Preset',
        price: Number(p.stereo_price ?? p.price ?? 0),
        driveUrl: p.stereo_download_url || p.file_path || ''
      }];

      if (Number(p.multitrack_price || 0) > 0 || p.multitrack_download_url) {
        variants.push({
          name: 'Multitrack Stems WAV (Separated Tracks)',
          price: Number(p.multitrack_price || 0),
          driveUrl: p.multitrack_download_url || ''
        });
      }

      return {
        id: p.id,
        title: p.name,
        category: p.category,
        meta: p.subtitle || '',
        imageUrl: p.image_url || getDefaultProductImage(p.category),
        youtubeReviewUrl: p.youtube_preview_url || '',
        discount: Number(p.discount_percent || 0),
        description: p.description || '',
        variants
      };
    });

    return true;

  } catch (error) {
    console.error('Kesalahan mengambil produk:', error);
    showToast('Koneksi ke database bermasalah.');
    return false;
  }
}

    

async function saveStudioState(skipCloud = false) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn('Local storage warning:', error);
  }

  if (skipCloud) return true;

  try {
    const { data: { session }, error: sessionError } =
      await supabaseClient.auth.getSession();

    if (sessionError) throw sessionError;
    if (!session) {
      throw new Error('Admin belum login atau sesi telah berakhir.');
    }

    const payload = JSON.parse(JSON.stringify(state));

    // Produk dan pesanan memiliki tabel/API tersendiri.
    delete payload.products;
    delete payload.orders;

    if (payload.settings) {
      delete payload.settings.jsonBinKey;
      delete payload.settings.jsonBinId;
      delete payload.settings.adminPasscode;
    }

    const response = await fetch('/api/admin-settings', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${session.access_token}`
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok || !result.ok) {
      throw new Error(result.message || 'Gagal menyimpan pengaturan.');
    }

    const badge = document.getElementById('cloudSyncBadge');
    if (badge) badge.textContent = '☁️ Supabase Live (Tersinkron)';

    return true;
  } catch (error) {
    console.error('Supabase save error:', error);

    const badge = document.getElementById('cloudSyncBadge');
    if (badge) badge.textContent = '⚠️ Gagal Sinkron Supabase';

    showToast('Gagal menyimpan ke server: ' + error.message);
    return false;
  }
}

    function formatPrice(idrAmount) {
      const cfg = CURRENCY_RATES[state.currency] || CURRENCY_RATES.IDR;
      const converted = Number(idrAmount || 0) * cfg.rate;
      if (cfg.decimals === 0) {
        return cfg.symbol + Math.round(converted).toLocaleString('id-ID');
      }
      return cfg.symbol + converted.toFixed(cfg.decimals);
    }

    function changeCurrency(code) {
      state.currency = code;
      saveStudioState(true);
      applyAllUIUpdates();
    }

    function showToast(msg) {
      const el = document.getElementById('toastBox');
      if (!el) return;
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => el.classList.add('hidden'), 3800);
    }

    function navigateTo(pageId, subFilter) {
      if (pageId === 'admin' && !isAdminUnlocked) {
        openAdminGate();
        return;
      }
      document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
      const target = document.getElementById('page-' + pageId);
      if (target) target.classList.add('active');

      document.querySelectorAll('.nav-btn').forEach(btn => {
        if (btn.dataset.nav === pageId) {
          btn.classList.add('bg-champagne', 'text-obsidian');
          btn.classList.remove('text-gray-300');
        } else {
          btn.classList.remove('bg-champagne', 'text-obsidian');
          btn.classList.add('text-gray-300');
        }
      });

      if (pageId === 'store' && subFilter) {
        setStoreFilter(subFilter);
      }
      if (pageId !== 'admin') trackCurrentPage();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function toggleMobileMenu() {
      document.getElementById('mobileMenuDrawer').classList.toggle('hidden');
    }

    function openStudioWhatsApp(text) {
      const phone = (state.settings.waNumber || '6281234567890').replace(/[^0-9]/g, '');
      window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(text), '_blank');
    }

    function extractYoutubeId(input) {
      if (!input) return 'M7lc1UVf-VE';
      const trimmed = input.trim();
      const match = trimmed.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/);
      return match ? match[1] : trimmed;
    }

    function renderVideoCards(containerId, list) {
      const el = document.getElementById(containerId);
      if (!el) return;
      el.innerHTML = list.map(v => `
        <div class="glass-panel rounded-3xl overflow-hidden border border-white/10">
          <div class="aspect-video bg-black">
            <iframe loading="lazy" class="w-full h-full" src="https://www.youtube.com/embed/${v.youtubeId}" title="${escapeHtml(v.title)}" referrerpolicy="strict-origin-when-cross-origin" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>
          <div class="p-4">
            <span class="text-[11px] font-bold text-champagne uppercase">${v.genre}</span>
            <h3 class="font-display font-bold text-base text-white mt-1">${v.title}</h3>
          </div>
        </div>
      `).join('');
    }

    function getDefaultProductImage(category) {
      return category === 'sequencer'
        ? 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80'
        : 'https://images.unsplash.com/photo-1598653222000-6b7b7a552625?auto=format&fit=crop&w=800&q=80';
    }

    function renderProductCardHtml(p, index) {
      const basePrice = p.variants[0] ? p.variants[0].price : 0;
      const finalPrice = p.discount > 0 ? Math.round(basePrice * (1 - p.discount / 100)) : basePrice;
      const imgSrc = p.imageUrl || getDefaultProductImage(p.category);
      const hasReview = Boolean(p.youtubeReviewUrl && p.youtubeReviewUrl.trim());
      const trackNum = String((typeof index === 'number' ? index : 0) + 1).padStart(2, '0');
      const variantCount = Array.isArray(p.variants) ? p.variants.length : 1;

      return `
        <div onclick="openProductModal('${p.id}')" class="group relative glass-panel rounded-2xl sm:rounded-3xl p-3.5 sm:px-5 sm:py-4 border border-white/10 hover:border-champagne/60 bg-gradient-to-r from-charcoal/95 via-slatepanel/70 to-charcoal/95 hover:from-slatepanel/90 hover:to-charcoal transition-all duration-300 shadow-lg hover:shadow-amber-500/10 cursor-pointer">
          <div class="flex flex-col lg:grid lg:grid-cols-12 lg:items-center gap-4">
            
            <!-- Left Section: Track Number + Thumbnail + Title & Meta -->
            <div class="lg:col-span-6 flex items-center gap-3.5 sm:gap-4 min-w-0">
              <div class="hidden sm:flex flex-col items-center justify-center w-8 shrink-0">
                <span class="font-mono text-xs font-extrabold text-gray-500 group-hover:text-champagne transition">${trackNum}</span>
                <span class="mt-1 flex items-end gap-0.5 h-2.5 opacity-40 group-hover:opacity-100 transition">
                  <span class="w-0.5 h-1.5 bg-champagne rounded-full"></span>
                  <span class="w-0.5 h-2.5 bg-champagne rounded-full"></span>
                  <span class="w-0.5 h-1 bg-champagne rounded-full"></span>
                </span>
              </div>

              <!-- Compact Studio Cover Thumbnail -->
              <div class="relative w-20 h-16 sm:w-24 sm:h-16 rounded-2xl bg-obsidian overflow-hidden border border-white/15 group-hover:border-champagne/50 shrink-0 shadow-md">
                <img src="${imgSrc}" alt="${escapeHtml(p.title)}" loading="lazy" decoding="async" onerror="this.src='${getDefaultProductImage(p.category)}'" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div class="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition"></div>
                ${hasReview ? `
                  <span title="Tersedia Video Review YouTube" class="absolute inset-0 flex items-center justify-center">
                    <span class="w-7 h-7 rounded-full bg-red-600/90 text-white flex items-center justify-center text-[10px] shadow-lg ring-2 ring-white/30 group-hover:scale-110 transition">▶</span>
                  </span>
                ` : ''}
              </div>

              <!-- Product Title, Badges & Specs -->
              <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-1.5 mb-1">
                  <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${p.category === 'sequencer' ? 'bg-champagne/15 text-champagne-light border border-champagne/30' : 'bg-sky-500/15 text-sky-300 border border-sky-400/30'}">
                    ${p.category === 'sequencer' ? 'Sequencer WAV' : 'Plugin & Software'}
                  </span>
                  ${hasReview ? `<span class="px-2 py-0.5 rounded-md bg-red-500/15 border border-red-400/30 text-red-300 text-[10px] font-bold">▶ Video Preview</span>` : ''}
                  ${p.discount > 0 ? `<span class="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-extrabold">Hemat ${p.discount}%</span>` : ''}
                </div>
                <h3 class="font-display font-extrabold text-sm sm:text-base text-white group-hover:text-champagne-light transition truncate">${p.title}</h3>
                <p class="text-[11px] text-gray-400 truncate mt-0.5">${p.meta}</p>
              </div>
            </div>

            <!-- Middle Section: Variant Pills -->
            <div class="lg:col-span-2 flex lg:justify-center items-center">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold text-gray-300">
                <span class="w-1.5 h-1.5 rounded-full bg-champagne"></span>
                <span>${variantCount} Pilihan Paket</span>
              </span>
            </div>

            <!-- Price Section -->
            <div class="lg:col-span-2 flex items-center justify-between lg:justify-end border-t lg:border-t-0 border-white/10 pt-3 lg:pt-0">
              <div class="lg:text-right">
                ${p.discount > 0 ? `<span class="block text-[11px] text-gray-500 line-through">${formatPrice(basePrice)}</span>` : ''}
                <span class="font-display font-extrabold text-base sm:text-lg text-champagne-light">${formatPrice(finalPrice)}</span>
              </div>

              <!-- Mobile Action Button -->
              <button type="button" onclick="event.stopPropagation(); openProductModal('${p.id}');" class="lg:hidden px-4 py-2 rounded-xl bg-champagne hover:bg-champagne-light text-obsidian font-display font-extrabold text-xs transition shadow-md cursor-pointer">
                Detail &amp; Beli →
              </button>
            </div>

            <!-- Desktop Action Button -->
            <div class="hidden lg:flex lg:col-span-2 justify-end">
              <button type="button" onclick="event.stopPropagation(); openProductModal('${p.id}');" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-champagne hover:bg-champagne-light text-obsidian font-display font-extrabold text-xs transition shadow-md shadow-amber-500/10 group-hover:translate-x-0.5 cursor-pointer">
                <span>Pilih Paket</span>
                <span>→</span>
              </button>
            </div>

          </div>
        </div>
      `;
    }

    function setStoreFilter(filter) {
      currentStoreFilter = filter;
      document.querySelectorAll('.store-filter-btn').forEach(btn => {
        btn.classList.remove('bg-champagne', 'text-obsidian');
        btn.classList.add('bg-white/10', 'text-gray-200');
      });
      const activeBtn = document.getElementById('filter-' + filter);
      if (activeBtn) {
        activeBtn.classList.add('bg-champagne', 'text-obsidian');
        activeBtn.classList.remove('bg-white/10', 'text-gray-200');
      }
      renderStoreCatalog();
    }

    function renderStoreCatalog() {
      const grid = document.getElementById('storeCatalogGrid');
      if (!grid) return;
      const query = (document.getElementById('storeSearchInput')?.value || '').toLowerCase();
      const filtered = state.products.filter(p => {
        const matchCat = currentStoreFilter === 'all' || p.category === currentStoreFilter;
        const matchQuery = !query || p.title.toLowerCase().includes(query) || p.meta.toLowerCase().includes(query);
        return matchCat && matchQuery;
      });
      grid.innerHTML = filtered.length
        ? filtered.map((p, idx) => renderProductCardHtml(p, idx)).join('')
        : '<p class="text-sm text-gray-400 text-center py-8">Produk tidak ditemukan.</p>';
    }

    function setStoreFilter(filter) {
      currentStoreFilter = filter;
      document.querySelectorAll('.store-filter-btn').forEach(btn => {
        btn.classList.remove('bg-champagne', 'text-obsidian');
        btn.classList.add('bg-white/10', 'text-gray-200');
      });
      const activeBtn = document.getElementById('filter-' + filter);
      if (activeBtn) {
        activeBtn.classList.add('bg-champagne', 'text-obsidian');
        activeBtn.classList.remove('bg-white/10', 'text-gray-200');
      }
      renderStoreCatalog();
    }

    function renderStoreCatalog() {
      const grid = document.getElementById('storeCatalogGrid');
      if (!grid) return;
      const query = (document.getElementById('storeSearchInput')?.value || '').toLowerCase();
      const filtered = state.products.filter(p => {
        const matchCat = currentStoreFilter === 'all' || p.category === currentStoreFilter;
        const matchQuery = !query || p.title.toLowerCase().includes(query) || p.meta.toLowerCase().includes(query);
        return matchCat && matchQuery;
      });
      grid.innerHTML = filtered.length
        ? filtered.map(renderProductCardHtml).join('')
        : '<p class="text-sm text-gray-400 col-span-full text-center py-8">Produk tidak ditemukan.</p>';
    }

    function openProductModal(prodId) {
      const prod = state.products.find(p => p.id === prodId);
      if (!prod) return;
      selectedModalProduct = prod;
      selectedModalVariantIdx = 0;
      isModalVideoMuted = false;

      const brand = state.settings.brandName || 'KP MUSIC STUDIO';
      document.getElementById('modalStudioBrandName').textContent = brand;
      const modalLogoBox = document.getElementById('modalStudioLogoBox');
      if (modalLogoBox) {
        modalLogoBox.innerHTML = state.settings.logoUrl
          ? `<img src="${state.settings.logoUrl}" alt="Logo" class="w-full h-full object-cover" />`
          : 'KP';
      }

      document.getElementById('modalProdCategory').textContent = prod.category === 'sequencer'
        ? 'Sequencer WAV • Stereo & Multitrack'
        : 'Plugin & Software • Digital Audio Tools';
      document.getElementById('modalProdTitle').textContent = prod.title;
      document.getElementById('modalProdMeta').textContent = prod.meta;
      document.getElementById('modalProdDesc').textContent = prod.description || '';

      const imgEl = document.getElementById('modalProdImage');
      const imgSrc = prod.imageUrl || getDefaultProductImage(prod.category);
      if (imgEl) imgEl.src = imgSrc;

      const rawYt = (prod.youtubeReviewUrl || '').trim();
      const ytExternal = document.getElementById('modalProdYoutubeExternal');
      modalMediaSlides = [];

      if (rawYt) {
        const ytId = extractYoutubeId(rawYt);
        modalMediaSlides.push({ type: 'video', ytId });
        if (ytExternal) {
          ytExternal.href = rawYt.startsWith('http') ? rawYt : ('https://www.youtube.com/watch?v=' + ytId);
          ytExternal.classList.remove('hidden');
        }
      } else if (ytExternal) {
        ytExternal.classList.add('hidden');
      }

      modalMediaSlides.push({ type: 'image', src: imgSrc });
      currentModalSlideIdx = 0;
      renderModalMediaCarousel();

      renderModalVariants();
      document.getElementById('productModal').classList.remove('hidden');
    }

    function buildYoutubeAutoplayEmbedUrl(ytId, muted) {
      const muteParam = muted ? '1' : '0';
      return `https://www.youtube.com/embed/${ytId}?autoplay=1&mute=${muteParam}&playsinline=1&rel=0&modestbranding=1`;
    }

    function renderModalMediaCarousel() {
      const videoSlide = document.getElementById('modalMediaVideoSlide');
      const imageSlide = document.getElementById('modalMediaImageSlide');
      const ytIframe = document.getElementById('modalProdYoutubeIframe');
      const prevBtn = document.getElementById('modalCarouselPrev');
      const nextBtn = document.getElementById('modalCarouselNext');
      const dotsWrap = document.getElementById('modalCarouselDots');
      const muteBtn = document.getElementById('modalMuteToggleBtn');

      const activeSlide = modalMediaSlides[currentModalSlideIdx] || { type: 'image' };
      const hasMultiple = modalMediaSlides.length > 1;

      if (prevBtn) prevBtn.classList.toggle('hidden', !hasMultiple);
      if (nextBtn) nextBtn.classList.toggle('hidden', !hasMultiple);
      if (dotsWrap) dotsWrap.classList.toggle('hidden', !hasMultiple);

      if (hasMultiple) {
        const d0 = document.getElementById('modalDot0');
        const d1 = document.getElementById('modalDot1');
        if (d0) d0.className = currentModalSlideIdx === 0 ? 'w-2 h-2 rounded-full bg-champagne transition' : 'w-2 h-2 rounded-full bg-white/40 transition';
        if (d1) d1.className = currentModalSlideIdx === 1 ? 'w-2 h-2 rounded-full bg-champagne transition' : 'w-2 h-2 rounded-full bg-white/40 transition';
      }

      if (activeSlide.type === 'video') {
        if (videoSlide) videoSlide.classList.remove('hidden');
        if (imageSlide) imageSlide.classList.add('hidden');
        if (ytIframe) {
          ytIframe.src = buildYoutubeAutoplayEmbedUrl(activeSlide.ytId, isModalVideoMuted);
        }
        if (muteBtn) muteBtn.textContent = isModalVideoMuted ? '🔇' : '🔊';
      } else {
        if (ytIframe) ytIframe.src = '';
        if (videoSlide) videoSlide.classList.add('hidden');
        if (imageSlide) imageSlide.classList.remove('hidden');
      }
    }

    function switchProductMediaSlide(step) {
      if (modalMediaSlides.length <= 1) return;
      currentModalSlideIdx = (currentModalSlideIdx + step + modalMediaSlides.length) % modalMediaSlides.length;
      renderModalMediaCarousel();
    }

    function toggleModalVideoMute() {
      isModalVideoMuted = !isModalVideoMuted;
      renderModalMediaCarousel();
    }

    function shareCurrentModalProduct() {
      if (!selectedModalProduct) return;
      const brand = state.settings.brandName || 'KP MUSIC STUDIO';
      const activeVar = selectedModalProduct.variants[selectedModalVariantIdx] || selectedModalProduct.variants[0];
      const basePrice = activeVar ? activeVar.price : 0;
      const finalPrice = selectedModalProduct.discount > 0
        ? Math.round(basePrice * (1 - selectedModalProduct.discount / 100))
        : basePrice;

      const shareUrl = window.location.href.startsWith('http')
        ? window.location.href
        : 'https://kpmusicstudio.id';
      const shareText =
        `🎵 *${selectedModalProduct.title}* — ${brand}\n` +
        `Paket: ${activeVar ? activeVar.name : 'Standard'} (${formatPrice(finalPrice)})\n` +
        `${selectedModalProduct.meta}\n` +
        `${shareUrl}`;

      // Selalu salin ke clipboard terlebih dahulu agar tombol Share langsung bereaksi
      try {
        const tempInput = document.createElement('textarea');
        tempInput.value = shareText;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        tempInput.remove();
      } catch (e) {}

      showToast('✓ Info & link produk berhasil disalin ke clipboard!');

      // Jika browser mendukung Web Share API (HP / browser modern), buka juga dialog share
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        navigator.share({
          title: `${selectedModalProduct.title} — ${brand}`,
          text: shareText,
          url: shareUrl
        }).catch(() => {});
      }
    }

    function renderModalVariants() {
      const container = document.getElementById('modalVariantOptions');
      const activePriceEl = document.getElementById('modalProdActivePrice');
      const origPriceEl = document.getElementById('modalProdOriginalPrice');
      if (!selectedModalProduct || !container) return;

      const activeVar = selectedModalProduct.variants[selectedModalVariantIdx] || selectedModalProduct.variants[0];
      if (activeVar && activePriceEl) {
        const activeFinal = selectedModalProduct.discount > 0
          ? Math.round(activeVar.price * (1 - selectedModalProduct.discount / 100))
          : activeVar.price;
        activePriceEl.textContent = formatPrice(activeFinal);
        if (origPriceEl) {
          if (selectedModalProduct.discount > 0) {
            origPriceEl.textContent = formatPrice(activeVar.price);
            origPriceEl.classList.remove('hidden');
          } else {
            origPriceEl.classList.add('hidden');
          }
        }
      }

      container.innerHTML = selectedModalProduct.variants.map((v, idx) => {
        const finalPrice = selectedModalProduct.discount > 0
          ? Math.round(v.price * (1 - selectedModalProduct.discount / 100))
          : v.price;
        const isSel = idx === selectedModalVariantIdx;
        return `
          <button type="button" onclick="selectedModalVariantIdx = ${idx}; renderModalVariants();" class="w-full text-left px-4 py-3 rounded-xl border transition flex items-center justify-between gap-3 cursor-pointer ${isSel ? 'bg-champagne/15 border-champagne text-white shadow-md' : 'bg-slatepanel/70 hover:bg-slatepanel border-white/10 text-gray-300'}">
            <div>
              <span class="block text-xs sm:text-sm font-bold ${isSel ? 'text-white' : 'text-gray-200'}">${v.name}</span>
              <span class="block text-[11px] font-semibold ${isSel ? 'text-champagne-light' : 'text-gray-400'}">${formatPrice(finalPrice)}</span>
            </div>
            <span class="text-[11px] font-medium ${isSel ? 'text-champagne' : 'text-gray-400'}">Unlimited</span>
          </button>
        `;
      }).join('');
    }

    function closeProductModal() {
      const ytIframe = document.getElementById('modalProdYoutubeIframe');
      if (ytIframe) ytIframe.src = '';
      document.getElementById('productModal').classList.add('hidden');
    }

    function addSelectedProductToCart(openCheckoutImmediately) {
      if (!selectedModalProduct) return;
      const variant = selectedModalProduct.variants[selectedModalVariantIdx];
      const finalPrice = selectedModalProduct.discount > 0
        ? Math.round(variant.price * (1 - selectedModalProduct.discount / 100))
        : variant.price;

      cart.push({
        productId: selectedModalProduct.id,
        title: selectedModalProduct.title,
        variantName: variant.name,
        price: finalPrice,
        driveUrl: variant.driveUrl
      });
      trackKpEvent('add_to_cart', { productId: selectedModalProduct.id, product: selectedModalProduct.title, variant: variant.name, price: finalPrice, cartCount: cart.length });
      updateCartBadge();
      closeProductModal();
      showToast('Ditambahkan ke keranjang!');
      if (openCheckoutImmediately) openCartModal();
    }

    function updateCartBadge() {
      const badge = document.getElementById('cartCountBadge');
      if (badge) badge.textContent = cart.length;
    }

    function openCartModal() {
      trackKpEvent('view_cart', { cartCount: cart.length, items: cart.map(item => ({ product: item.title, variant: item.variantName, price: item.price })) });
      renderCartItems();
      updateCheckoutPaymentBox();
      document.getElementById('cartModal').classList.remove('hidden');
    }

    function closeCartModal() {
      document.getElementById('cartModal').classList.add('hidden');
    }

    function renderCartItems() {
      const box = document.getElementById('cartItemsContainer');
      const totalEl = document.getElementById('cartTotalDisplay');
      if (!box || !totalEl) return;

      if (!cart.length) {
        box.innerHTML = '<p class="text-xs text-gray-400 text-center py-4">Keranjang masih kosong.</p>';
        totalEl.textContent = formatPrice(0);
        return;
      }

      let total = 0;
      box.innerHTML = cart.map((item, idx) => {
        total += item.price;
        return `
          <div class="flex items-center justify-between gap-3 bg-charcoal border border-white/10 rounded-xl p-3">
            <div>
              <p class="text-xs font-bold text-white">${escapeHtml(item.title)}</p>
              <p class="text-[11px] text-gray-400">${escapeHtml(item.variantName)}</p>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-extrabold text-champagne-light">${formatPrice(item.price)}</span>
              <button type="button" onclick="cart.splice(${idx}, 1); updateCartBadge(); renderCartItems();" class="text-red-400 hover:text-red-300 text-xs font-bold cursor-pointer">✕</button>
            </div>
          </div>
        `;
      }).join('');
      totalEl.textContent = formatPrice(total);
    }

    function updateCheckoutPaymentBox() {
      const box = document.getElementById('checkoutPaymentDetails');
      if (!box) return;

      const total = cart.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
      const amountHtml = `<div class="rounded-xl border border-champagne/40 bg-black/25 px-3 py-3 mb-3">
        <p class="text-[10px] uppercase tracking-wider text-gray-400">Nominal yang harus dibayar</p>
        <p class="text-2xl font-extrabold text-champagne-light mt-1">${formatPrice(total)}</p>
        <p class="text-[10px] text-gray-400 mt-1">Bayar sesuai nominal total pesanan.</p>
      </div>`;
      const qrisHtml = state.settings.qrisImageUrl
        ? `<img src="${state.settings.qrisImageUrl}" alt="Barcode QRIS KP Music Studio" class="qris-scan-image" decoding="async" />`
        : `<p class="text-[11px] text-amber-300">Barcode QRIS belum diunggah Admin. Silakan hubungi Admin sebelum membayar.</p>`;
      box.innerHTML = `${amountHtml}<p class="font-semibold text-white">Scan QRIS KP MUSIC STUDIO:</p>${qrisHtml}${state.settings.qrisImageUrl ? '<p class="qris-scan-hint">Pindai QRIS menggunakan aplikasi pembayaran. Setelah membayar, tekan tombol konfirmasi. Pesanan akan menunggu verifikasi Admin.</p>' : ''}`;
    }

   
async function submitDigitalOrder(e) {
  e.preventDefault();

  if (!cart.length) {
    showToast('Keranjang belanja masih kosong.');
    return;
  }

  const buyerName = document.getElementById('checkoutBuyerName').value.trim();
  const buyerWa = document.getElementById('checkoutBuyerWa').value.trim();
  const method = document.getElementById('checkoutPaymentMethod').value;
  const purchasedItems = [...cart];

  if (!buyerName || !buyerWa || !method) {
    showToast('Lengkapi data pesanan terlebih dahulu.');
    return;
  }

  showToast('Memproses pesanan dan mengirim notifikasi...');

  try {
    const response = await fetch('/api/send-order-notification', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        buyerName,
        buyerWa,
        method,
        items: purchasedItems.map(item => ({
          productId: item.productId,
          variantName: item.variantName
        }))
      })
    });

    const result = await response.json();

    if (!response.ok || !result.ok) {
      throw new Error(result.message || 'Pesanan gagal diproses.');
    }

    const orderCode = result.orderCode;
    const total = result.total;
    trackKpEvent('purchase_submitted', { orderCode, total, items: purchasedItems.map(item => ({ product: item.title, variant: item.variantName, price: item.price })) }, { customerName: buyerName, customerWhatsapp: buyerWa });

    const newOrder = {
      code: orderCode,
      buyerName,
      buyerWa,
      method,
      total,
      status: 'Menunggu Verifikasi Admin',
      approved: false,
      items: purchasedItems,
      createdAt: new Date().toLocaleString('id-ID')
    };

    cart = [];
    updateCartBadge();
    closeCartModal();

    document.getElementById('portalCodeInput').value = orderCode;
    navigateTo('portal');
    lookupClientCode();

    notifyAdminNewOrder(newOrder, 'whatsapp');

    if (result.emailSent) {
      showToast('Pesanan ' + orderCode + ' berhasil dicatat. Email Admin terkirim!');
    } else {
      showToast('Pesanan ' + orderCode + ' tercatat, tetapi email Admin belum terkirim.');
    }

  } catch (error) {
    console.error('Checkout error:', error);
    showToast(error.message || 'Pesanan gagal diproses. Silakan coba lagi.');
  }
}

    function buildAdminOrderNotificationMessage(order) {
      const brand = state.settings.brandName || 'KP MUSIC STUDIO';
      const itemsText = order.items
        .map((it, idx) => `${idx + 1}. ${it.title} (${it.variantName}) - ${formatPrice(it.price)}`)
        .join('\n');
      return (
        `🔔 *PESANAN BARU — ${brand}*\n\n` +
        `• Kode Pesanan: *${order.code}*\n` +
        `• Nama Pembeli: *${order.buyerName}*\n` +
        `• No. WhatsApp: ${order.buyerWa}\n` +
        `• Metode Bayar: ${order.method}\n` +
        `• Total Bayar: *${formatPrice(order.total)}*\n` +
        `• Waktu: ${order.createdAt}\n\n` +
        `*Rincian Produk:*\n${itemsText}\n\n` +
        `Mohon verifikasi pembayaran agar link Google Drive otomatis terbuka di Client Portal.`
      );
    }

    function notifyAdminNewOrder(order, channel) {
      if (!order) return;
      const brand = state.settings.brandName || 'KP MUSIC STUDIO';
      const message = buildAdminOrderNotificationMessage(order);
      if (channel === 'email') {
        const adminEmail = (state.settings.adminEmail || 'amisofficial26@gmail.com').trim();
        const subject = `[${brand}] Pesanan Baru ${order.code} - ${order.buyerName}`;
        const mailtoUrl = `mailto:${encodeURIComponent(adminEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message.replace(/\*/g, ''))}`;
        window.open(mailtoUrl, '_blank');
      } else {
        openStudioWhatsApp(message);
      }
    }

    async function notifyAdminByCode(code, channel) {
      const brand = state.settings.brandName || 'KP MUSIC STUDIO';
      const adminEmail = (state.settings.adminEmail || 'amisofficial26@gmail.com').trim();

      if (channel === 'email') {
        let subject = '';
        let message = '';

        const order = state.orders.find(o => o.code === code);
        if (order) {
          subject = `[${brand}] Pesanan ${order.code} - ${order.buyerName}`;
          message = buildAdminOrderNotificationMessage(order).replace(/\*/g, '');
        } else {
          try {
            const response = await fetch(`/api/client-booking?code=${encodeURIComponent(code)}`);
            const result = await response.json();
            if (!response.ok || !result.ok || !result.booking) {
              throw new Error(result.message || 'Data booking tidak ditemukan.');
            }
            const booking = result.booking;
            subject = `[${brand}] Booking Studio ${booking.code} - ${booking.clientName}`;
            message =
              `Halo Admin ${brand},\n\nSaya ingin menghubungi Admin terkait booking studio berikut:\n\n` +
              `Kode Booking: ${booking.code}\n` +
              `Nama Klien: ${booking.clientName}\n` +
              `Paket: ${booking.packageName}\n` +
              `Layanan: ${booking.serviceMode === 'online' ? 'Online' : 'Offline'}\n` +
              `Tanggal: ${booking.date}${booking.time ? ' pukul ' + booking.time : ''}\n` +
              `Jumlah Lagu: ${booking.songs}\n` +
              `Genre: ${booking.genre}\n` +
              `Status: ${booking.status}\n\nMohon bantuannya. Terima kasih.`;
          } catch (error) {
            showToast(error.message || 'Tidak dapat memuat detail booking.');
            return;
          }
        }

        const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&' +
          new URLSearchParams({ to: adminEmail, su: subject, body: message }).toString();
        window.location.assign(gmailUrl);
        return;
      }

      const booking = state.bookings.find(b => b.code === code);
      if (booking) {
        const msg =
          `🔔 *BOOKING STUDIO — ${brand}*\n\n` +
          `• Kode Booking: *${booking.code}*\n` +
          `• Klien / Band: *${booking.clientName}*\n` +
          `• No. WhatsApp: ${booking.clientWa}\n` +
          `• Paket: ${booking.packageName} (${booking.formation}, ${booking.songs} lagu)\n` +
          `• Layanan: ${booking.serviceMode === 'online' ? 'Online' : 'Offline'}\n` +
          `• Jadwal: ${booking.date}${booking.time ? ' pukul ' + booking.time : ''}\n` +
          `• Genre: ${booking.genre}\n` +
          `• Estimasi Total: *${formatPrice(booking.total)}*`;
        openStudioWhatsApp(msg);
      }
    }

    function lockAdminAndExit() {
      isAdminUnlocked = false;
      navigateTo('home');
      showToast('Portal Admin dikunci.');
    }

    function switchAdminTab(tabName) {
      if (tabName === 'analytics') fetchWebsiteAnalytics();
      document.querySelectorAll('.admin-tab-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById('adminPanel-' + tabName)?.classList.remove('hidden');

      document.querySelectorAll('.admin-tab-btn').forEach(b => {
        b.classList.remove('bg-champagne', 'text-obsidian');
        b.classList.add('bg-white/10', 'text-gray-200');
      });
      const active = document.getElementById('adminTabBtn-' + tabName);
      if (active) {
        active.classList.add('bg-champagne', 'text-obsidian');
        active.classList.remove('bg-white/10', 'text-gray-200');
      }
    }

    function renderAdminAll() {
  fetchWebsiteAnalytics();
  fetchAdminProducts().then(() => renderAdminProducts());
  renderAdminOrdersAndBookings();
  renderAdminPackages();
  renderAdminVideos();
  renderAdminSettings();
  fetchAdminOrders();
}
    

    async function fetchWebsiteAnalytics() {
      const kpis = document.getElementById('analyticsKpis');
      const recent = document.getElementById('analyticsRecent');
      if (kpis) kpis.innerHTML = '<p class="text-xs text-gray-400">Memuat statistik...</p>';
      try {
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (!session?.access_token) throw new Error('Sesi Admin tidak ditemukan. Silakan login ulang.');
        const response = await fetch('/api/admin-orders?analytics=1', { headers: { Authorization: 'Bearer ' + session.access_token }, cache: 'no-store' });
        const result = await response.json();
        if (!response.ok || !result.ok) throw new Error(result.message || 'Gagal memuat statistik.');
        const summary = result.summary || {};
        const cards = [
          ['Pengunjung unik hari ini', summary.visitors || 0],
          ['Kunjungan halaman hari ini', summary.pageViews || 0],
          ['Checkout dimulai', summary.checkouts || 0],
          ['Booking mulai', summary.bookingStarts || 0],
          ['Booking terkirim', summary.bookings || 0],
          ['Pesanan dibuat', summary.purchases || 0],
          ['Keranjang ditinggalkan*', summary.abandonedCarts || 0],
          ['Aktivitas hari ini', summary.events || 0],
          ['Pengunjung 7 hari', summary.visitors7d || 0]
        ];
        if (kpis) kpis.innerHTML = cards.map(([label, value]) => '<div class="bg-charcoal border border-white/10 rounded-2xl p-4"><p class="text-[10px] text-gray-400">'+escapeHtml(label)+'</p><p class="font-display font-extrabold text-2xl text-champagne-light mt-1">'+Number(value).toLocaleString('id-ID')+'</p></div>').join('');
        const renderRows = rows => rows?.length ? rows.map(row => '<div class="flex items-center justify-between gap-3 border-b border-white/10 py-2"><span class="text-xs text-gray-300">'+escapeHtml(row.label)+'</span><b class="text-xs text-white">'+Number(row.count).toLocaleString('id-ID')+'</b></div>').join('') : '<p class="text-xs text-gray-500">Belum ada data.</p>';
        const sources = document.getElementById('analyticsSources');
        const actions = document.getElementById('analyticsActions');
        if (sources) sources.innerHTML = renderRows(result.sources);
        if (actions) actions.innerHTML = renderRows(result.actions);
        if (recent) recent.innerHTML = result.recent?.length ? result.recent.map(item => {
          const label = ({page_view:'Melihat halaman',add_to_cart:'Menambahkan ke keranjang',view_cart:'Membuka keranjang',begin_checkout:'Memulai checkout',purchase_submitted:'Mengirim pesanan',booking_submitted:'Mengirim booking',booking_form_started:'Mulai mengisi booking'})[item.event_name] || item.event_name;
          const who = item.customer_name ? escapeHtml(item.customer_name)+' · '+escapeHtml(item.customer_whatsapp || '') : 'Pengunjung #'+escapeHtml(String(item.visitor_id || '').slice(0,8));
          const detail = item.metadata?.product || item.metadata?.package || item.metadata?.page || item.metadata?.total ? ' · '+escapeHtml(item.metadata.product || item.metadata.package || item.metadata.page || ('Rp '+Number(item.metadata.total || 0).toLocaleString('id-ID'))) : '';
          return '<div class="bg-charcoal border border-white/10 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"><div><p class="text-xs font-bold text-white">'+who+'</p><p class="text-[11px] text-gray-400">'+escapeHtml(label)+detail+' · '+escapeHtml(item.source || 'direct')+'</p></div><time class="text-[10px] text-gray-500">'+new Date(item.created_at).toLocaleString('id-ID')+'</time></div>';
        }).join('') : '<p class="text-xs text-gray-400">Belum ada aktivitas tercatat.</p>';
        const updated = document.getElementById('analyticsUpdatedAt');
        if (updated) updated.textContent = 'Diperbarui: '+new Date().toLocaleString('id-ID')+' · *Perkiraan keranjang tanpa checkout dalam sesi yang sama.';
      } catch (error) {
        if (kpis) kpis.innerHTML = '<p class="text-xs text-red-300">'+escapeHtml(error.message)+'</p>';
        if (recent) recent.innerHTML = '<p class="text-xs text-red-300">'+escapeHtml(error.message)+'</p>';
      }
    }

async function fetchAdminOrders() {
  const ordersEl = document.getElementById('adminOrdersList');

  try {
    const { data: { session }, error: sessionError } =
      await supabaseClient.auth.getSession();

    if (sessionError || !session) {
      throw new Error('Sesi Admin berakhir. Silakan login kembali.');
    }

    if (ordersEl) {
      ordersEl.innerHTML =
        '<p class="text-xs text-gray-400">Memuat pesanan dari database...</p>';
    }

    const response = await fetch('/api/admin-orders', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${session.access_token}`
      }
    });

    const result = await response.json();

    if (!response.ok || !result.ok) {
      throw new Error(result.message || 'Gagal mengambil pesanan.');
    }

    state.orders = (result.orders || []).map(order => ({
      id: order.id,
      orderNumber: order.order_number,
      code: order.order_number,
      buyerName: order.customer_name || '',
      buyerWa: order.customer_whatsapp || '',
      total: Number(order.amount || 0),
      method: order.payment_reference || '',
      status: order.payment_status || '',
      approved: order.payment_status === 'Lunas & Terverifikasi',
      items: Array.isArray(order.order_items)
        ? order.order_items
        : [],
      createdAt: order.created_at
    }));

    renderAdminOrdersAndBookings();

  } catch (error) {
    console.error('Gagal memuat pesanan:', error);

    if (ordersEl) {
      ordersEl.innerHTML =
        `<p class="text-sm text-red-300">${error.message}</p>`;
    }
  }
}


    function updateAdminProductImagePreview(url) {
      const box = document.getElementById('adminProdImagePreviewBox');
      if (!box) return;
      const trimmed = (url || '').trim();
      box.innerHTML = trimmed
        ? `<img src="${trimmed}" alt="Preview Produk" class="w-full h-full object-cover" />`
        : 'Belum ada gambar';
    }

    async function handleProductImageUpload(e) {
      const file = e.target.files?.[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        showToast('File harus berupa gambar.');
        e.target.value = '';
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        showToast('Ukuran gambar maksimal 5 MB.');
        e.target.value = '';
        return;
      }

      try {
        const { data: { session }, error: sessionError } =
          await supabaseClient.auth.getSession();
        if (sessionError || !session) {
          throw new Error('Silakan login Admin sebelum mengunggah gambar.');
        }

        showToast('Mengunggah gambar produk ke Supabase Storage...');
        const extension = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
        const filePath = `studio/products/product-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`;
        const { error: uploadError } = await supabaseClient
          .storage
          .from('studio-assets')
          .upload(filePath, file, {
            cacheControl: '3600',
            contentType: file.type,
            upsert: false
          });
        if (uploadError) throw uploadError;

        const { data } = supabaseClient
          .storage
          .from('studio-assets')
          .getPublicUrl(filePath);
        const publicUrl = data.publicUrl;

        document.getElementById('prodImageUrl').value = publicUrl;
        updateAdminProductImagePreview(publicUrl);
        showToast('Gambar tersimpan di Supabase Storage. Lanjutkan dengan Simpan Produk.');
      } catch (error) {
        console.error('Product image upload:', error);
        showToast('Upload gambar gagal: ' + error.message);
      }
    }

    function clearAdminProductImage() {
      document.getElementById('prodImageUrl').value = '';
      const fileIn = document.getElementById('prodImageFileInput');
      if (fileIn) fileIn.value = '';
      updateAdminProductImagePreview('');
    }

    function renderAdminProducts() {
      const list = document.getElementById('adminProductList');
      if (!list) return;
      list.innerHTML = state.products.map(p => {
        const thumb = p.imageUrl || getDefaultProductImage(p.category);
        const hasYt = Boolean(p.youtubeReviewUrl && p.youtubeReviewUrl.trim());
        return `
          <div class="bg-charcoal border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <img src="${thumb}" alt="${escapeHtml(p.title)}" loading="lazy" decoding="async" onerror="this.src='${getDefaultProductImage(p.category)}'" class="w-16 h-12 rounded-xl object-cover border border-white/15 shrink-0" />
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-[10px] font-bold uppercase text-champagne">${p.category === 'sequencer' ? 'Sequencer WAV' : 'Plugin & Software'}</span>
                  ${hasYt ? `<span class="px-2 py-0.5 rounded bg-red-500/20 text-red-300 text-[10px] font-bold">▶ Review YouTube Aktif</span>` : ''}
                </div>
                <p class="font-bold text-sm text-white">${p.title}</p>
                <p class="text-xs text-gray-400">${p.meta} • ${formatPrice(p.variants[0]?.price || 0)}</p>
              </div>
            </div>
            <div class="flex gap-2">
              <button type="button" onclick="editAdminProduct('${p.id}')" class="px-3 py-1.5 rounded-lg bg-white/10 text-xs font-bold cursor-pointer">Edit</button>
              <button type="button" onclick="deleteAdminProduct('${p.id}')" class="px-3 py-1.5 rounded-lg bg-red-500/20 text-red-200 text-xs font-bold cursor-pointer">Hapus</button>
            </div>
          </div>
        `;
      }).join('');
    }

    function editAdminProduct(id) {
      const p = state.products.find(item => item.id === id);
      if (!p) return;
      document.getElementById('prodEditId').value = p.id;
      document.getElementById('prodTitle').value = p.title;
      document.getElementById('prodCategory').value = p.category;
      document.getElementById('prodMeta').value = p.meta;
      document.getElementById('prodDiscount').value = p.discount || 0;
      document.getElementById('prodImageUrl').value = p.imageUrl || '';
      updateAdminProductImagePreview(p.imageUrl || '');
      document.getElementById('prodYoutubeUrl').value = p.youtubeReviewUrl || '';
      document.getElementById('prodPrice1').value = p.variants[0]?.price || 0;
      document.getElementById('prodDrive1').value = p.variants[0]?.driveUrl || '';
      document.getElementById('prodPrice2').value = p.variants[1]?.price || '';
      document.getElementById('prodDrive2').value = p.variants[1]?.driveUrl || '';
      document.getElementById('prodDesc').value = p.description || '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function resetProductForm() {
      document.getElementById('prodEditId').value = '';
      document.getElementById('prodTitle').value = '';
      document.getElementById('prodMeta').value = '';
      document.getElementById('prodDiscount').value = 0;
      clearAdminProductImage();
      document.getElementById('prodYoutubeUrl').value = '';
      document.getElementById('prodPrice1').value = 75000;
      document.getElementById('prodDrive1').value = '';
      document.getElementById('prodPrice2').value = '';
      document.getElementById('prodDrive2').value = '';
      document.getElementById('prodDesc').value = '';
    }

   
async function saveAdminProduct(e) {
  e.preventDefault();

  const editId = document.getElementById('prodEditId').value;
  const category = document.getElementById('prodCategory').value;

  const imageUrl = (document.getElementById('prodImageUrl')?.value || '').trim();
  const youtubeReviewUrl = (document.getElementById('prodYoutubeUrl')?.value || '').trim();

  const price1 = Number(document.getElementById('prodPrice1').value || 0);
  const drive1 = document.getElementById('prodDrive1').value.trim();

  const price2 = Number(document.getElementById('prodPrice2').value || 0);
  const drive2 = document.getElementById('prodDrive2').value.trim();

  const { data: { session } } = await supabaseClient.auth.getSession();

  if (!session) {
    showToast('Sesi login habis. Silakan login kembali.');
    return;
  }

  const payload = {
    name: document.getElementById('prodTitle').value.trim(),
    category,
    subtitle: document.getElementById('prodMeta').value.trim(),
    description: document.getElementById('prodDesc').value.trim(),
    price: price1,
    file_path: drive1,
    is_active: true,
    discount_percent: Number(document.getElementById('prodDiscount').value || 0),
    image_url: imageUrl || getDefaultProductImage(category),
    youtube_preview_url: youtubeReviewUrl,
    stereo_price: price1,
    stereo_download_url: drive1,
    multitrack_price: price2,
    multitrack_download_url: drive2
  };

  if (!payload.name || price1 <= 0) {
    showToast('Nama produk dan harga wajib diisi.');
    return;
  }

  if (editId) payload.id = editId;

  try {
    const response = await fetch('/api/admin-products', {
      method: editId ? 'PATCH' : 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok || !result.ok) {
      console.error('Gagal menyimpan produk:', result);
      showToast('Gagal menyimpan produk ke database.');
      return;
    }

    await fetchAdminProducts();
    resetProductForm();
    applyAllUIUpdates();

    showToast('Produk berhasil disimpan ke database Supabase!');

  } catch (error) {
    console.error('Kesalahan menyimpan produk:', error);
    showToast('Koneksi ke database bermasalah.');
  }
}

    async function deleteAdminProduct(id) {
      const product = state.products.find(p => p.id === id);
      if (!product) return;

      if (!confirm(`Hapus produk "${product.title}" dari katalog?`)) return;

      try {
        const { data: { session }, error } = await supabaseClient.auth.getSession();
        if (error || !session) {
          throw new Error('Sesi Admin berakhir. Silakan login kembali.');
        }

        const response = await fetch('/api/admin-products', {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session.access_token}`
          },
          body: JSON.stringify({ id })
        });
        const result = await response.json();

        if (!response.ok || !result.ok) {
          throw new Error(result.message || 'Produk gagal dihapus dari database.');
        }

        await fetchAdminProducts();
        applyAllUIUpdates();
        showToast('Produk berhasil dihapus dari katalog dan database.');
      } catch (error) {
        console.error('Hapus produk:', error);
        showToast(error.message || 'Gagal menghapus produk.');
      }
    }

    function renderBookingPackages() {
      const grid = document.getElementById('bookingPackagesGrid');
      const select = document.getElementById('bookPackageSelect');
      if (grid) {
        grid.innerHTML = state.packages.map(pkg => `
          <div class="glass-panel rounded-3xl p-5 border border-white/10 flex flex-col justify-between">
            <div>
              <h3 class="font-display font-extrabold text-base text-white">${pkg.name}</h3>
              <p class="text-xs text-gray-300 mt-2 leading-relaxed">${pkg.description}</p>
            </div>
            <div class="mt-4 pt-3 border-t border-white/10 space-y-1">
              <div class="flex justify-between text-xs">
                <span class="text-gray-400">Full Band:</span>
                <span class="font-bold text-champagne-light">${formatPrice(pkg.bandPrice)}</span>
              </div>
              <div class="flex justify-between text-xs">
                <span class="text-gray-400">Vokal + 1 Instrumen:</span>
                <span class="font-bold text-white">${formatPrice(pkg.vocalPrice)}</span>
              </div>
            </div>
          </div>
        `).join('');
      }
      if (select) {
        select.innerHTML = state.packages.map(pkg => `<option value="${pkg.id}">${pkg.name}</option>`).join('');
      }
      recalculateBookingEstimate();
    }

    function recalculateBookingEstimate() {
      const pkgId = document.getElementById('bookPackageSelect')?.value;
      const formation = document.getElementById('bookFormationSelect')?.value || 'band';
      const songs = Math.max(1, Number(document.getElementById('bookSongCount')?.value || 1));
      const pkg = state.packages.find(p => p.id === pkgId) || state.packages[0];
      if (!pkg) return;

      const unitPrice = formation === 'band' ? pkg.bandPrice : pkg.vocalPrice;
      const total = unitPrice * songs;
      const dpPct = Number(state.settings.dpPercent || 50);
      const dpAmount = Math.round(total * (dpPct / 100));

      const totalEl = document.getElementById('bookTotalEstimateDisplay');
      const dpEl = document.getElementById('bookDpEstimateDisplay');
      const pctEl = document.getElementById('bookDpPercentLabel');
      if (totalEl) totalEl.textContent = formatPrice(total);
      if (dpEl) dpEl.textContent = formatPrice(dpAmount);
      if (pctEl) pctEl.textContent = dpPct;
    }

    function updateBookingMode() {
      const mode = document.getElementById('bookServiceMode')?.value || 'offline';
      const dateLabel = document.getElementById('bookDateLabel');
      const dateHelp = document.getElementById('bookDateHelp');
      const timeField = document.getElementById('bookTimeField');
      const timeInput = document.getElementById('bookTime');
      const notesInput = document.getElementById('bookNotes');
      const online = mode === 'online';

      if (dateLabel) dateLabel.textContent = online ? 'Tanggal Mulai Pengerjaan *' : 'Tanggal Rencana Sesi *';
      if (dateHelp) dateHelp.textContent = online
        ? 'Perkiraan tanggal mulai pengerjaan setelah file dan DP diterima. Tanggal final dikonfirmasi Admin.'
        : 'Tanggal pilihan Anda untuk datang ke studio; jadwal final dikonfirmasi Admin.';
      if (timeField) timeField.classList.toggle('hidden', online);
      if (timeInput) {
        timeInput.required = !online;
        if (online) timeInput.value = '';
        else if (!timeInput.value) timeInput.value = '13:00';
      }
      if (notesInput) notesInput.placeholder = online
        ? 'Tempel link folder Google Drive berisi file vokal/instrumen, demo referensi, tempo (BPM), nada dasar, dan catatan pengerjaan...'
        : 'Tulis konsep lagu atau link demo Google Drive...';
    }

    async function submitStudioBooking(e) {
      e.preventDefault();

      const serviceMode = document.getElementById('bookServiceMode')?.value || 'offline';
      const payload = {
        serviceMode,
        packageId: document.getElementById('bookPackageSelect').value,
        formation: document.getElementById('bookFormationSelect').value,
        songs: Math.max(1, Number(document.getElementById('bookSongCount').value || 1)),
        clientName: document.getElementById('bookClientName').value.trim(),
        clientWa: document.getElementById('bookClientWa').value.trim(),
        genre: document.getElementById('bookGenre').value.trim(),
        date: document.getElementById('bookDate').value,
        time: serviceMode === 'online' ? '' : document.getElementById('bookTime').value,
        notes: document.getElementById('bookNotes').value.trim(),
        brief: {
          bpm: document.getElementById('bookBpm')?.value.trim() || '',
          key: document.getElementById('bookKey')?.value.trim() || '',
          reference: document.getElementById('bookReference')?.value.trim() || '',
          notes: document.getElementById('bookNotes').value.trim()
        }
      };

      if (!payload.clientName || !payload.clientWa || !payload.packageId || !payload.date || (serviceMode === 'offline' && !payload.time)) {
        showToast(serviceMode === 'online'
          ? 'Lengkapi nama, WhatsApp, paket, dan tanggal mulai pengerjaan.'
          : 'Lengkapi nama, WhatsApp, paket, tanggal, dan jam booking.');
        return;
      }

      showToast('Menyimpan booking ke database...');
      try {
        const response = await fetch('/api/create-booking', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const result = await response.json();

        if (!response.ok || !result.ok || !result.booking) {
          throw new Error(result.message || 'Booking gagal disimpan.');
        }

        const booking = result.booking;
        trackKpEvent('booking_submitted', { bookingCode: booking.code, package: booking.packageName, total: booking.total, serviceMode: booking.serviceMode, songs: booking.songs, date: booking.date }, { customerName: booking.clientName, customerWhatsapp: booking.clientWa });
        state.bookings = Array.isArray(state.bookings) ? state.bookings : [];
        state.bookings.unshift(booking);
        updateAdminAlertBadge();

        document.getElementById('portalCodeInput').value = booking.code;
        navigateTo('portal');
        await lookupClientCode();
        notifyAdminByCode(booking.code, 'whatsapp');
        showToast(result.emailSent
          ? 'Booking berhasil! Email notifikasi sudah dikirim ke Admin. Kode: ' + booking.code
          : 'Booking tersimpan, tetapi email notifikasi Admin belum terkirim. Kode: ' + booking.code);
      } catch (error) {
        console.error('Booking submit:', error);
        showToast(error.message || 'Booking gagal dikirim. Silakan coba kembali.');
      }
    }

    
async function lookupClientCode() {
  const code = (
    document.getElementById('portalCodeInput')?.value || ''
  ).trim().toUpperCase();

  const resultEl = document.getElementById('portalLookupResult');
  if (!resultEl) return;

  if (!code) {
    resultEl.innerHTML =
      '<p class="text-xs text-amber-300">Silakan masukkan kode pesanan atau kode booking terlebih dahulu.</p>';
    return;
  }

  if (code.startsWith('ORD-')) {
    resultEl.innerHTML =
      '<p class="text-xs text-gray-400">Memeriksa pesanan dari database...</p>';

    try {
      const response = await fetch(
        `/api/client-order?code=${encodeURIComponent(code)}`
      );

      const result = await response.json();

      if (!response.ok || !result.ok || !result.order) {
        throw new Error(
          result.message || 'Pesanan tidak ditemukan.'
        );
      }

      const order = result.order;
      saveClientOrderCode(order.code);

      const linksHtml = (order.items || []).map(item => {
        if (order.approved && item.driveUrl) {
          return `
            <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-between gap-2">
              <div>
                <p class="text-xs font-bold text-white">${escapeHtml(item.title)}</p>
                <p class="text-[11px] text-gray-300">${escapeHtml(item.variantName)}</p>
              </div>
              <a
                href="${escapeHtml(safeExternalUrl(item.driveUrl))}"
                target="_blank"
                rel="noopener noreferrer"
                class="px-3 py-1.5 rounded-lg bg-emerald-400 text-obsidian text-xs font-extrabold whitespace-nowrap"
              >Buka Google Drive →</a>
            </div>
          `;
        }

        return `
          <div class="p-3 rounded-xl bg-white/5 border border-white/10">
            <p class="text-xs font-bold text-white">${escapeHtml(item.title)}</p>
            <p class="text-[11px] text-gray-400">${escapeHtml(item.variantName)}</p>
            ${
              order.approved
                ? '<p class="text-[11px] text-amber-300 mt-1">Link file belum tersedia. Hubungi Admin.</p>'
                : ''
            }
          </div>
        `;
      }).join('');

      resultEl.innerHTML = `
        <div class="bg-charcoal border border-white/15 rounded-2xl p-5 space-y-3 text-left">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-display font-extrabold text-base text-white">
              ${escapeHtml(order.code)} — ${escapeHtml(order.buyerName)}
            </span>
            <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${
              order.approved
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'bg-amber-500/20 text-amber-300'
            }">
              ${escapeHtml(order.status)}
            </span>
          </div>

          <p class="text-xs text-gray-400">
            Total: ${formatPrice(order.total)} • Metode: ${escapeHtml(order.method)}
          </p>

          <div class="space-y-2 pt-2">
            ${linksHtml || '<p class="text-xs text-gray-400">Rincian produk tidak tersedia.</p>'}
          </div>

          ${
            order.approved
              ? '<p class="text-xs text-emerald-300">Pembayaran sudah diverifikasi. Akses produk tersedia di atas.</p>'
              : '<p class="text-xs text-amber-300">Pembayaran masih menunggu verifikasi Admin. Silakan periksa kembali nanti.</p>'
          }
        </div>
      `;

      return;

    } catch (error) {
      console.error('Client Portal lookup:', error);
      resultEl.innerHTML = `
        <p class="text-sm text-red-300">
          ${escapeHtml(error.message || 'Gagal memeriksa pesanan.')}
        </p>
      `;
      return;
    }
  }

  let booking = null;
  if (code.startsWith('KPM-') || code.startsWith('SMW-')) {
    resultEl.innerHTML =
      '<p class="text-xs text-gray-400">Memeriksa booking dari database...</p>';
    try {
      const response = await fetch(
        `/api/client-booking?code=${encodeURIComponent(code)}`
      );
      const result = await response.json();
      if (!response.ok || !result.ok || !result.booking) {
        throw new Error(result.message || 'Booking tidak ditemukan.');
      }
      booking = result.booking;
      state.bookings = Array.isArray(state.bookings) ? state.bookings : [];
      const existingIndex = state.bookings.findIndex(item => item.code === booking.code);
      if (existingIndex >= 0) state.bookings[existingIndex] = booking;
      else state.bookings.unshift(booking);
    } catch (error) {
      console.error('Client booking lookup:', error);
      resultEl.innerHTML = `<p class="text-sm text-red-300">${escapeHtml(error.message || 'Gagal memeriksa booking.')}</p>`;
      return;
    }
  } else {
    booking = state.bookings.find(b => b.code === code) || null;
  }

  if (booking) {
    const brief = booking.brief || {};
    const revisions = Array.isArray(booking.revisionRequests) ? booking.revisionRequests : [];
    const revisionHtml = revisions.length ? revisions.map(item => `
      <div class="rounded-xl bg-white/5 border border-white/10 p-3">
        <p class="text-xs text-gray-200">${escapeHtml(item.message)}</p>
        <p class="text-[11px] text-champagne mt-1">${escapeHtml(item.status || 'Menunggu Tinjauan Admin')} • ${escapeHtml(item.createdAt ? new Date(item.createdAt).toLocaleString('id-ID') : '')}</p>
      </div>`).join('') : '<p class="text-xs text-gray-500">Belum ada pengajuan revisi.</p>';
    const progress = ['Menunggu Konfirmasi DP','DP Terkonfirmasi / Dijadwalkan','Proses Rekaman','Hasil Raw Tersedia','Proses Editing','Proses Mixing','Proses Mastering','Hasil Final Tersedia'];
    const currentStep = Math.max(0, progress.indexOf(booking.status));
    resultEl.innerHTML = `
      <div class="bg-charcoal border border-white/15 rounded-2xl p-5 space-y-4 text-left">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-display font-extrabold text-base text-white">${escapeHtml(booking.code)} — ${escapeHtml(booking.clientName)}</span>
          <span class="px-2.5 py-1 rounded-full bg-champagne/20 text-champagne text-[11px] font-bold">${escapeHtml(booking.status)}</span>
        </div>
        <p class="text-xs text-gray-300">${escapeHtml(booking.packageName)} • ${escapeHtml(booking.formation)} • ${Number(booking.songs || 0)} lagu</p>
        <p class="text-xs text-gray-400">Layanan: ${booking.serviceMode === 'online' ? 'Online / Jarak Jauh' : 'Offline / Datang ke Studio'} • ${booking.serviceMode === 'online' ? 'Mulai pengerjaan: ' : 'Tanggal sesi: '}${escapeHtml(booking.date)}${booking.time ? ' pukul ' + escapeHtml(booking.time) : ''} • Genre: ${escapeHtml(booking.genre)}</p>
        <div class="grid grid-cols-4 sm:grid-cols-8 gap-1" aria-label="Progres pengerjaan">
          ${progress.map((step,i)=>`<div class="h-1.5 rounded-full ${i<=currentStep?'bg-champagne':'bg-white/10'}"></div>`).join('')}
        </div>
        <p class="text-[11px] text-gray-400">Progres pengerjaan diperbarui oleh Admin sesuai tahap pesanan.</p>
        <div class="rounded-xl bg-white/5 border border-white/10 p-4 space-y-2">
          <p class="text-xs font-bold text-white">Rincian Pembayaran</p>
          <div class="flex justify-between text-xs"><span class="text-gray-400">Total biaya</span><strong class="text-white">${formatPrice(booking.total)}</strong></div>
          <div class="flex justify-between text-xs"><span class="text-gray-400">DP yang harus dibayar (${Number(booking.dpPercent || 50)}%)</span><strong class="text-champagne">${formatPrice(booking.dpRequired)}</strong></div>
          <div class="flex justify-between text-xs"><span class="text-gray-400">DP diterima Admin</span><strong class="text-white">${formatPrice(booking.dpPaid)}</strong></div>
          <div class="flex justify-between text-xs"><span class="text-gray-400">Pelunasan diterima</span><strong class="text-white">${formatPrice(booking.balancePaid)}</strong></div>
          <div class="border-t border-white/10 pt-2 flex justify-between text-xs"><span class="text-gray-300">Sisa pembayaran</span><strong class="text-champagne-light">${formatPrice(booking.balanceRemaining)}</strong></div>
          <p class="text-[10px] text-gray-500">Pembayaran dicatat Admin setelah dana diterima dan diperiksa.</p>
        </div>
        <div class="rounded-xl bg-white/5 border border-white/10 p-4 space-y-2">
          <p class="text-xs font-bold text-white">Brief Produksi Musik</p>
          <p class="text-xs text-gray-300">BPM: ${escapeHtml(brief.bpm || 'Belum diisi')} • Nada dasar: ${escapeHtml(brief.key || 'Belum diisi')}</p>
          ${brief.reference ? `<p class="text-xs text-gray-300 break-all">Referensi: <a class="text-champagne underline" href="${escapeHtml(safeExternalUrl(brief.reference))}" target="_blank" rel="noopener noreferrer">Buka referensi</a></p>` : ''}
          <p class="text-xs text-gray-400 whitespace-pre-wrap">${escapeHtml(brief.notes || 'Belum ada catatan produksi.')}</p>
          <details class="pt-2">
            <summary class="text-xs text-champagne font-bold cursor-pointer">Perbarui brief produksi</summary>
            <form class="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2" onsubmit="submitBookingPortalAction(event, 'brief')">
              <input name="bpm" maxlength="8" value="${escapeHtml(brief.bpm || '')}" placeholder="BPM (contoh: 120)" class="bg-slatepanel border border-white/15 rounded-xl px-3 py-2 text-xs text-white" />
              <input name="key" maxlength="30" value="${escapeHtml(brief.key || '')}" placeholder="Nada dasar (contoh: Em)" class="bg-slatepanel border border-white/15 rounded-xl px-3 py-2 text-xs text-white" />
              <input name="reference" type="url" maxlength="500" value="${escapeHtml(brief.reference || '')}" placeholder="Link referensi lagu" class="sm:col-span-2 bg-slatepanel border border-white/15 rounded-xl px-3 py-2 text-xs text-white" />
              <textarea name="notes" maxlength="1500" rows="3" placeholder="Arahan vokal, instrumen, karakter sound, dan detail lainnya" class="sm:col-span-2 bg-slatepanel border border-white/15 rounded-xl px-3 py-2 text-xs text-white">${escapeHtml(brief.notes || '')}</textarea>
              <button class="sm:col-span-2 px-4 py-2 rounded-xl bg-champagne text-obsidian text-xs font-extrabold" type="submit">Simpan Brief Produksi</button>
            </form>
          </details>
        </div>
        <div class="flex flex-wrap gap-2">
          ${booking.rawDriveUrl ? `<a href="${escapeHtml(safeExternalUrl(booking.rawDriveUrl))}" target="_blank" rel="noopener noreferrer" class="inline-block px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-white text-xs font-extrabold">Download Hasil Raw →</a>` : ''}
          ${booking.finalDriveUrl ? `<a href="${escapeHtml(safeExternalUrl(booking.finalDriveUrl))}" target="_blank" rel="noopener noreferrer" class="inline-block px-4 py-2 rounded-xl bg-emerald-400 text-obsidian text-xs font-extrabold">Download Hasil Final Mixing & Mastering →</a>` : ''}
        </div>
        ${!booking.rawDriveUrl && !booking.finalDriveUrl ? '<p class="text-xs text-gray-400">File hasil rekaman atau hasil final akan muncul di sini setelah diunggah oleh Admin.</p>' : ''}
        ${booking.finalDriveUrl ? `
          <div class="rounded-xl bg-white/5 border border-white/10 p-4 space-y-3">
            <p class="text-xs font-bold text-white">Pengajuan Revisi</p>
            <form onsubmit="submitBookingPortalAction(event, 'revision')" class="space-y-2">
              <textarea name="message" required minlength="5" maxlength="1200" rows="3" placeholder="Jelaskan bagian yang ingin direvisi, misalnya vokal dinaikkan, gitar dikurangi, atau reverb diperhalus..." class="w-full bg-slatepanel border border-white/15 rounded-xl px-3 py-2 text-xs text-white"></textarea>
              <button type="submit" class="px-4 py-2 rounded-xl bg-champagne text-obsidian text-xs font-extrabold">Kirim Permintaan Revisi</button>
            </form>
            <div class="space-y-2">${revisionHtml}</div>
          </div>` : ''}
        <div class="flex flex-wrap gap-2 pt-1">
          <button type="button" onclick="notifyAdminByCode('${booking.code}', 'whatsapp')" class="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-xs font-bold cursor-pointer">📲 Hubungi Admin via WhatsApp</button>
          <button type="button" onclick="notifyAdminByCode('${booking.code}', 'email')" class="px-4 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200 text-xs font-bold cursor-pointer">✉️ Hubungi Admin via Email</button>
        </div>
      </div>`;
    return;
  }

  resultEl.innerHTML =
    '<p class="text-xs text-red-300">Kode tidak ditemukan. Periksa kembali penulisan kode Anda.</p>';
}
 
async function submitBookingPortalAction(event, action) {
  event.preventDefault();
  const form = event.currentTarget;
  const code = (document.getElementById('portalCodeInput')?.value || '').trim().toUpperCase();
  const payload = { code, action };
  if (action === 'brief') {
    payload.brief = {
      bpm: form.elements.bpm.value,
      key: form.elements.key.value,
      reference: form.elements.reference.value,
      notes: form.elements.notes.value
    };
  } else if (action === 'revision') {
    payload.message = form.elements.message.value;
  } else return;
  const button = form.querySelector('button[type="submit"]');
  if (button) button.disabled = true;
  try {
    const response = await fetch('/api/client-booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error(result.message || 'Gagal menyimpan permintaan.');
    showToast(action === 'brief' ? 'Brief produksi berhasil diperbarui.' : 'Permintaan revisi berhasil dikirim ke Admin.');
    await lookupClientCode();
  } catch (error) {
    showToast(error.message || 'Gagal mengirim perubahan.');
    if (button) button.disabled = false;
  }
}


    function saveClientOrderCode(code) {
  if (!/^ORD-[A-Z0-9]{6,30}$/.test(code)) return;

  const key = 'kp_music_studio_client_orders_v1';
  let saved = [];

  try {
    saved = JSON.parse(localStorage.getItem(key) || '[]');
  } catch (error) {
    saved = [];
  }

  if (!Array.isArray(saved)) saved = [];

  if (!saved.includes(code)) {
    saved.unshift(code);
  }

  localStorage.setItem(key, JSON.stringify(saved.slice(0, 50)));
}

function renderSavedClientOrderCodes() {
  const resultEl = document.getElementById('portalLookupResult');
  if (!resultEl) return;

  let saved = [];

  try {
    saved = JSON.parse(
      localStorage.getItem('kp_music_studio_client_orders_v1') || '[]'
    );
  } catch (error) {
    saved = [];
  }

  if (!Array.isArray(saved) || saved.length === 0) return;

  resultEl.innerHTML = `
    <div class="bg-charcoal border border-white/15 rounded-2xl p-5 space-y-3 text-left">
      <p class="text-sm font-bold text-white">Riwayat Kode Pesanan</p>
      <p class="text-xs text-gray-400">Pilih kode untuk memeriksa status dan akses produk.</p>
      <div class="space-y-2">
        ${saved.map(code => `
          <button
            type="button"
            data-order-code="${code}"
            class="w-full text-left p-3 rounded-xl bg-white/5 border border-white/10 text-champagne text-xs font-bold hover:bg-white/10"
          >${code} <span class="float-right">Periksa →</span></button>
        `).join('')}
      </div>
    </div>
  `;

  resultEl.querySelectorAll('[data-order-code]').forEach(button => {
    button.addEventListener('click', () => {
      document.getElementById('portalCodeInput').value =
        button.dataset.orderCode;
      lookupClientCode();
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderSavedClientOrderCodes);
} else {
  renderSavedClientOrderCodes();
}

    function openAdminGate() {
      if (isAdminUnlocked) {
        navigateTo('admin');
        return;
      }
      document.getElementById('adminLoginEmailInput').value = '';
      document.getElementById('adminLoginPassInput').value = '';
      document.getElementById('adminLoginModal').classList.remove('hidden');
    }

    function closeAdminLoginModal() {
      document.getElementById('adminLoginModal').classList.add('hidden');
    }

async function migrateLegacyStudioAssets() {
  const assetFields = [
    { key: 'logoUrl', prefix: 'logo-migrated' },
    { key: 'qrisImageUrl', prefix: 'qris-migrated' }
  ];
  let changed = false;
  for (const asset of assetFields) {
    const value = state.settings?.[asset.key] || '';
    if (!value.startsWith('data:image/')) continue;
    try {
      const blob = await (await fetch(value)).blob();
      const mime = blob.type || 'image/jpeg';
      const ext = (mime.split('/')[1] || 'jpg').replace('jpeg', 'jpg').replace(/[^a-z0-9]/gi, '');
      const path = `studio/${asset.prefix}-${Date.now()}.${ext}`;
      const { error } = await supabaseClient.storage.from('studio-assets').upload(path, blob, {
        cacheControl: '31536000', contentType: mime, upsert: false
      });
      if (error) throw error;
      const { data } = supabaseClient.storage.from('studio-assets').getPublicUrl(path);
      state.settings[asset.key] = data.publicUrl;
      changed = true;
    } catch (error) {
      console.warn('Migrasi aset lama gagal:', asset.key, error);
    }
  }
  if (changed) {
    const saved = await saveStudioState(false);
    if (!saved) showToast('Aset berhasil diunggah, tetapi pengaturan belum tersimpan. Coba Simpan Pengaturan Studio.');
    applyAllUIUpdates();
  }
  return changed;
}

async function verifyAdminLogin(e) {
  e.preventDefault();

  const email = document.getElementById('adminLoginEmailInput').value.trim();
  const password = document.getElementById('adminLoginPassInput').value;

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    showToast('Email atau password salah.');
    return;
  }

  const { data: profile, error: profileError } = await supabaseClient
    .from('profiles')
    .select('is_admin')
    .eq('id', data.user.id)
    .single();

  if (profileError || !profile?.is_admin) {
    await supabaseClient.auth.signOut();
    showToast('Akun tidak memiliki akses admin.');
    return;
  }

  // Setelah login, ambil data booking/pesanan cadangan melalui endpoint admin privat.
  try {
    const { data: { session } } = await supabaseClient.auth.getSession();
    const privateResponse = await fetch('/api/admin-settings', {
      method: 'GET',
      cache: 'no-store',
      headers: session?.access_token
        ? { 'Authorization': `Bearer ${session.access_token}` }
        : {}
    });
    const privateResult = await privateResponse.json();
    if (privateResponse.ok && privateResult.ok && privateResult.settings) {
      if (Array.isArray(privateResult.settings.orders)) {
        state.orders = privateResult.settings.orders;
      }
      if (Array.isArray(privateResult.settings.bookings)) {
        state.bookings = privateResult.settings.bookings;
      }
      if (Array.isArray(privateResult.settings.productOrders)) {
        state.productOrders = privateResult.settings.productOrders;
      }
    }
  } catch (privateLoadError) {
    console.error('Gagal memuat data admin privat:', privateLoadError);
  }

  isAdminUnlocked = true;
  closeAdminLoginModal();
  navigateTo('admin');
  showToast('Memulihkan logo, QRIS, dan gambar produk lama...');
  await migrateLegacyStudioAssets();
  await fetchAdminProducts();
  renderAdminAll();
  applyAllUIUpdates();
  showToast('Selamat datang di Portal Admin!');
}

    function renderAdminOrdersAndBookings() {
      const ordersEl = document.getElementById('adminOrdersList');
      if (ordersEl) {
        ordersEl.innerHTML = state.orders.length ? state.orders.map((o, idx) => `
          <div class="bg-charcoal border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p class="font-bold text-sm text-white">${escapeHtml(o.code)} — ${escapeHtml(o.buyerName)} (${escapeHtml(o.buyerWa)})</p>
              <p class="text-xs text-gray-400">${o.items.map(i => escapeHtml(i.title)).join(', ')} • Total: ${formatPrice(o.total)}</p>
            </div>
            <button type="button" onclick="toggleOrderApproval(${idx})" class="px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${o.approved ? 'bg-emerald-500/20 text-emerald-300' : 'bg-champagne text-obsidian'}">
              ${o.approved ? '✓ Akses Drive Aktif' : 'Verifikasi & Buka Drive'}
            </button>
          </div>
        `).join('') : '<p class="text-xs text-gray-400">Belum ada pesanan masuk.</p>';
      }

      const booksEl = document.getElementById('adminBookingsList');
      if (booksEl) {
        booksEl.innerHTML = state.bookings.length ? state.bookings.map((b, idx) => `
          <div class="bg-charcoal border border-white/10 rounded-2xl p-4 space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p class="font-bold text-sm text-white">${escapeHtml(b.code)} — ${escapeHtml(b.clientName)} (${escapeHtml(b.clientWa)})</p>
                <p class="text-xs text-gray-400">${escapeHtml(b.packageName)} • ${b.serviceMode === 'online' ? 'Online • Mulai: ' : 'Offline • Sesi: '}${escapeHtml(b.date)}${b.time ? ' ' + escapeHtml(b.time) : ''} • ${Number(b.songs || 0)} Lagu</p>
              </div>
              <select onchange="updateBookingStatus(${idx}, this.value)" class="bg-slatepanel border border-white/15 rounded-xl px-3 py-1.5 text-xs text-white">
                <option ${b.status === 'Menunggu Konfirmasi DP' ? 'selected' : ''}>Menunggu Konfirmasi DP</option>
                <option ${b.status === 'DP Terkonfirmasi / Dijadwalkan' ? 'selected' : ''}>DP Terkonfirmasi / Dijadwalkan</option>
                <option ${b.status === 'Proses Rekaman' ? 'selected' : ''}>Proses Rekaman</option>
                <option ${b.status === 'Hasil Raw Tersedia' ? 'selected' : ''}>Hasil Raw Tersedia</option>
                <option ${b.status === 'Proses Editing' ? 'selected' : ''}>Proses Editing</option>
                <option ${b.status === 'Proses Mixing' ? 'selected' : ''}>Proses Mixing</option>
                <option ${b.status === 'Proses Mastering' ? 'selected' : ''}>Proses Mastering</option>
                <option ${b.status === 'Hasil Final Tersedia' ? 'selected' : ''}>Hasil Final Tersedia</option>
              </select>
            </div>
            <div class="rounded-xl bg-white/5 border border-white/10 p-3 space-y-2">
              <p class="text-xs font-bold text-white">Pembayaran • Total ${formatPrice(b.total)} • DP ${formatPrice(b.dpRequired || Math.ceil(Number(b.total || 0) * Number(b.dpPercent || 50) / 100))}</p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label class="text-[11px] text-gray-400">DP diterima (Rp)<input type="number" min="0" max="${Number(b.total || 0)}" value="${Number(b.dpPaid || 0)}" onchange="updateBookingPayment(${idx}, 'dpPaid', this.value)" class="mt-1 w-full bg-slatepanel border border-white/15 rounded-xl px-3 py-2 text-xs text-white" /></label>
                <label class="text-[11px] text-gray-400">Pelunasan diterima (Rp)<input type="number" min="0" max="${Number(b.total || 0)}" value="${Number(b.balancePaid || 0)}" onchange="updateBookingPayment(${idx}, 'balancePaid', this.value)" class="mt-1 w-full bg-slatepanel border border-white/15 rounded-xl px-3 py-2 text-xs text-white" /></label>
              </div>
              <p class="text-[11px] text-champagne-light">Sisa pembayaran: ${formatPrice(Math.max(0, Number(b.total || 0) - Number(b.dpPaid || 0) - Number(b.balancePaid || 0)))}</p>
            </div>
            <div class="rounded-xl bg-white/5 border border-white/10 p-3 space-y-1">
              <p class="text-xs font-bold text-white">Brief Produksi Pelanggan</p>
              <p class="text-[11px] text-gray-300">BPM: ${escapeHtml(b.brief?.bpm || '-')} • Nada dasar: ${escapeHtml(b.brief?.key || '-')}</p>
              ${b.brief?.reference ? `<p class="text-[11px] break-all"><a class="text-champagne underline" target="_blank" rel="noopener noreferrer" href="${escapeHtml(safeExternalUrl(b.brief.reference))}">Buka referensi pelanggan</a></p>` : ''}
              <p class="text-[11px] text-gray-400 whitespace-pre-wrap">${escapeHtml(b.brief?.notes || b.notes || 'Belum ada arahan tambahan.')}</p>
            </div>
            ${Array.isArray(b.revisionRequests) && b.revisionRequests.length ? `
              <div class="rounded-xl bg-white/5 border border-white/10 p-3 space-y-2">
                <p class="text-xs font-bold text-white">Permintaan Revisi Pelanggan</p>
                ${b.revisionRequests.map((revision,ridx)=>`<div class="border-t border-white/10 pt-2">
                  <p class="text-xs text-gray-200 whitespace-pre-wrap">${escapeHtml(revision.message)}</p>
                  <div class="flex flex-wrap items-center gap-2 mt-1">
                    <span class="text-[10px] text-gray-500">${escapeHtml(revision.createdAt ? new Date(revision.createdAt).toLocaleString('id-ID') : '')}</span>
                    <select onchange="updateBookingRevision(${idx}, ${ridx}, this.value)" class="bg-slatepanel border border-white/15 rounded-lg px-2 py-1 text-[11px] text-white">
                      <option ${revision.status === 'Menunggu Tinjauan Admin' ? 'selected' : ''}>Menunggu Tinjauan Admin</option>
                      <option ${revision.status === 'Dalam Proses' ? 'selected' : ''}>Dalam Proses</option>
                      <option ${revision.status === 'Selesai' ? 'selected' : ''}>Selesai</option>
                    </select>
                  </div>
                </div>`).join('')}
              </div>` : ''}
            <div class="grid grid-cols-1 gap-2">
              <input type="url" value="${escapeHtml(safeExternalUrl(b.rawDriveUrl))}" onchange="updateBookingDrive(${idx}, this.value)" placeholder="Link Google Drive Hasil Raw (opsional)..." class="w-full bg-slatepanel border border-white/15 rounded-xl px-3 py-1.5 text-xs text-white" />
              <input type="url" value="${escapeHtml(safeExternalUrl(b.finalDriveUrl))}" onchange="updateBookingFinalDrive(${idx}, this.value)" placeholder="Link Google Drive Hasil Final Mixing & Mastering..." class="w-full bg-slatepanel border border-white/15 rounded-xl px-3 py-1.5 text-xs text-white" />
            </div>
          </div>
        `).join('') : '<p class="text-xs text-gray-400">Belum ada booking rekaman.</p>';
      }
    }

    


async function toggleOrderApproval(idx) {
  const order = state.orders[idx];
  if (!order) return;

  if (order.approved) {
    showToast('Pesanan ini sudah terverifikasi.');
    return;
  }

  const confirmed = confirm(
    `Pastikan pembayaran QRIS/DANA sebesar ${formatPrice(order.total)} benar-benar sudah masuk. Verifikasi pesanan ${order.code}?`
  );

  if (!confirmed) return;

  try {
    const { data: { session }, error } =
      await supabaseClient.auth.getSession();

    if (error || !session) {
      throw new Error('Sesi Admin berakhir. Silakan login kembali.');
    }

    const response = await fetch('/api/admin-orders', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`
      },
      body: JSON.stringify({
        order_number: order.orderNumber,
        payment_status: 'Lunas & Terverifikasi'
      })
    });

    const result = await response.json();

    if (!response.ok || !result.ok) {
      throw new Error(result.message || 'Verifikasi pembayaran gagal.');
    }

    await fetchAdminOrders();
    updateAdminAlertBadge();

    showToast('Pembayaran berhasil diverifikasi di database.');

  } catch (error) {
    console.error('Verifikasi pembayaran:', error);
    showToast(error.message || 'Gagal memverifikasi pembayaran.');
  }
}




    async function updateBookingStatus(idx, status) {
      const booking = state.bookings[idx];
      if (!booking) return;
      const previousStatus = booking.status;
      booking.status = status;

      const saved = await saveStudioState(false);
      if (!saved) {
        booking.status = previousStatus;
        renderAdminOrdersAndBookings();
        showToast('Status booking gagal disimpan ke database.');
        return;
      }
      showToast('Status booking berhasil disimpan.');
    }

    async function updateBookingPayment(idx, field, value) {
      const booking = state.bookings[idx];
      if (!booking || !['dpPaid', 'balancePaid'].includes(field)) return;
      const amount = Math.max(0, Math.min(Number(booking.total || 0), Math.round(Number(value) || 0)));
      const previous = Number(booking[field] || 0);
      booking[field] = amount;
      const saved = await saveStudioState(false);
      if (!saved) {
        booking[field] = previous;
        renderAdminOrdersAndBookings();
        showToast('Catatan pembayaran gagal disimpan.');
        return;
      }
      renderAdminOrdersAndBookings();
      showToast('Rincian pembayaran booking berhasil diperbarui.');
    }

    async function updateBookingRevision(idx, revisionIndex, status) {
      const booking = state.bookings[idx];
      const revision = booking?.revisionRequests?.[revisionIndex];
      if (!revision || !['Menunggu Tinjauan Admin', 'Dalam Proses', 'Selesai'].includes(status)) return;
      const previous = revision.status;
      revision.status = status;
      const saved = await saveStudioState(false);
      if (!saved) {
        revision.status = previous;
        renderAdminOrdersAndBookings();
        showToast('Status revisi gagal disimpan.');
        return;
      }
      renderAdminOrdersAndBookings();
      showToast('Status revisi berhasil diperbarui.');
    }

    async function updateBookingDrive(idx, url) {
      const booking = state.bookings[idx];
      if (!booking) return;
      const previousUrl = booking.rawDriveUrl || '';
      const previousStatus = booking.status;
      booking.rawDriveUrl = url.trim();
      if (url.trim()) booking.status = 'Hasil Raw Tersedia';

      const saved = await saveStudioState(false);
      if (!saved) {
        booking.rawDriveUrl = previousUrl;
        booking.status = previousStatus;
        renderAdminOrdersAndBookings();
        showToast('Link Google Drive gagal disimpan ke database.');
        return;
      }
      renderAdminOrdersAndBookings();
      showToast('Link Google Drive hasil raw berhasil disimpan.');
    }

    async function updateBookingFinalDrive(idx, url) {
      const booking = state.bookings[idx];
      if (!booking) return;
      const previousUrl = booking.finalDriveUrl || '';
      const previousStatus = booking.status;
      booking.finalDriveUrl = url.trim();
      if (url.trim()) booking.status = 'Hasil Final Tersedia';

      const saved = await saveStudioState(false);
      if (!saved) {
        booking.finalDriveUrl = previousUrl;
        booking.status = previousStatus;
        renderAdminOrdersAndBookings();
        showToast('Link hasil final gagal disimpan ke database.');
        return;
      }
      renderAdminOrdersAndBookings();
      showToast('Link hasil final mixing & mastering berhasil disimpan.');
    }


    async function updateAdminPackage(idx, field, value) {
      const pkg = state.packages[idx];
      if (!pkg || !['name', 'bandPrice', 'vocalPrice', 'description'].includes(field)) return;
      const previousValue = pkg[field];

      if (field === 'bandPrice' || field === 'vocalPrice') {
        const parsed = Number(value);
        if (!Number.isFinite(parsed) || parsed < 0) {
          showToast('Harga harus berupa angka nol atau lebih.');
          renderAdminPackages();
          return;
        }
        pkg[field] = Math.round(parsed);
      } else {
        pkg[field] = String(value || '').trim();
      }

      const saved = await saveStudioState(false);
      if (!saved) {
        pkg[field] = previousValue;
        renderAdminPackages();
        renderBookingPackages();
        showToast('Paket gagal disimpan. Perubahan dikembalikan.');
        return;
      }
      renderBookingPackages();
      showToast('Paket rekaman berhasil disimpan.');
    }

    function renderAdminPackages() {
      const list = document.getElementById('adminPackagesList');
      if (!list) return;
      list.innerHTML = state.packages.map((pkg, idx) => `
        <section class="bg-charcoal border border-white/10 rounded-2xl p-4 sm:p-5 space-y-4">
          <div class="flex items-center justify-between gap-3">
            <h3 class="font-display font-bold text-sm text-champagne-light">Paket Rekaman ${idx + 1}</h3>
            <span class="text-[10px] text-gray-400">Harga dihitung per lagu</span>
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-200 mb-1.5">Nama paket</label>
            <input type="text" value="${escapeHtml(pkg.name || '')}" aria-label="Nama paket ${idx + 1}" onchange="updateAdminPackage(${idx}, 'name', this.value)" class="w-full bg-slatepanel border border-white/15 rounded-xl px-3 py-2.5 text-sm text-white" placeholder="Contoh: Paket Raw Recording" />
            <p class="text-[11px] text-gray-500 mt-1">Nama ini tampil pada kartu paket dan pilihan formulir booking pembeli.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-gray-200 mb-1.5">Harga Full Band (Rp / lagu)</label>
              <input type="number" min="0" step="1000" inputmode="numeric" value="${Number(pkg.bandPrice) || 0}" aria-label="Harga Full Band paket ${idx + 1}" onchange="updateAdminPackage(${idx}, 'bandPrice', this.value)" class="w-full bg-slatepanel border border-white/15 rounded-xl px-3 py-2.5 text-sm text-white" />
              <p class="text-[11px] text-gray-500 mt-1">Untuk band lengkap dengan beberapa instrumen.</p>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-200 mb-1.5">Harga Vokal + 1 Instrumen (Rp / lagu)</label>
              <input type="number" min="0" step="1000" inputmode="numeric" value="${Number(pkg.vocalPrice) || 0}" aria-label="Harga Vokal plus satu instrumen paket ${idx + 1}" onchange="updateAdminPackage(${idx}, 'vocalPrice', this.value)" class="w-full bg-slatepanel border border-white/15 rounded-xl px-3 py-2.5 text-sm text-white" />
              <p class="text-[11px] text-gray-500 mt-1">Untuk vokal dengan satu instrumen pendamping.</p>
            </div>
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-200 mb-1.5">Deskripsi dan layanan yang termasuk</label>
            <textarea rows="3" aria-label="Deskripsi paket ${idx + 1}" onchange="updateAdminPackage(${idx}, 'description', this.value)" class="w-full bg-slatepanel border border-white/15 rounded-xl px-3 py-2.5 text-sm text-white leading-relaxed" placeholder="Jelaskan proses, layanan, dan hasil yang diterima pelanggan...">${escapeHtml(pkg.description || '')}</textarea>
            <p class="text-[11px] text-gray-500 mt-1">Teks ini terlihat oleh pembeli di kartu paket Booking Studio.</p>
          </div>
        </section>
      `).join('');
    }

    function renderAdminVideos() {
      const list = document.getElementById('adminVideosList');
      if (!list) return;
      list.innerHTML = state.videos.map((v, idx) => `
        <div class="bg-charcoal border border-white/10 rounded-2xl p-4 flex items-center justify-between gap-3">
          <div>
            <p class="font-bold text-sm text-white">${v.title}</p>
            <p class="text-xs text-gray-400">${v.genre} • ID: ${v.youtubeId}</p>
          </div>
          <button type="button" onclick="state.videos.splice(${idx}, 1); saveStudioState(); applyAllUIUpdates();" class="px-3 py-1.5 rounded-lg bg-red-500/20 text-red-200 text-xs font-bold cursor-pointer">Hapus</button>
        </div>
      `).join('');
    }

    function addAdminVideo(e) {
      e.preventDefault();
      state.videos.unshift({
        id: 'vid-' + Date.now(),
        title: document.getElementById('vidTitle').value.trim(),
        genre: document.getElementById('vidGenre').value.trim(),
        youtubeId: extractYoutubeId(document.getElementById('vidYoutubeId').value)
      });
      document.getElementById('vidTitle').value = '';
      document.getElementById('vidGenre').value = '';
      document.getElementById('vidYoutubeId').value = '';
      saveStudioState();
      applyAllUIUpdates();
      showToast('Video YouTube ditambahkan!');
    }

    async function handleLogoUpload(e) {
  const file = e.target.files?.[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    showToast('File harus berupa gambar.');
    return;
  }

  try {
    showToast('Mengunggah logo ke Supabase...');

    const extension = file.name.split('.').pop().toLowerCase();
    const filePath = `studio/logo-${Date.now()}.${extension}`;

    const { error: uploadError } = await supabaseClient
      .storage
      .from('studio-assets')
      .upload(filePath, file, {
        cacheControl: '3600',
        contentType: file.type,
        upsert: false
      });

    if (uploadError) throw uploadError;

    const { data } = supabaseClient
      .storage
      .from('studio-assets')
      .getPublicUrl(filePath);

    const publicUrl = data.publicUrl;

    state.settings.logoUrl = publicUrl;

    document.getElementById('setLogoUrl').value = publicUrl;

   const saved = await saveStudioState(false);
if (!saved) return;
    renderAdminLogoPreview(publicUrl);
    applyAllUIUpdates();

    showToast('Logo berhasil diunggah ke Supabase Storage!');

  } catch (error) {
    console.error('Logo upload error:', error);
    showToast('Upload logo gagal: ' + error.message);
  }
}

    async function removeStudioLogo() {
      const previousUrl = state.settings.logoUrl || '';
      state.settings.logoUrl = '';

      const saved = await saveStudioState(false);
      if (!saved) {
        state.settings.logoUrl = previousUrl;
        renderAdminLogoPreview(previousUrl);
        showToast('Logo gagal dihapus dari database.');
        return;
      }

      document.getElementById('setLogoUrl').value = '';
      const logoInput = document.getElementById('logoFileInput');
      if (logoInput) logoInput.value = '';
      renderAdminLogoPreview('');
      applyAllUIUpdates();
      showToast('Logo berhasil dihapus dari pengaturan studio.');
    }

    function renderAdminLogoPreview(urlOverride) {
      const box = document.getElementById('adminLogoPreviewBox');
      if (!box) return;
      const logoSrc = typeof urlOverride === 'string' ? urlOverride.trim() : (state.settings.logoUrl || '');
      box.innerHTML = logoSrc
        ? `<img src="${logoSrc}" alt="Logo Preview" class="w-full h-full object-cover" />`
        : 'KP';
    }

    
async function handleQrisUpload(e) {
  const file = e.target.files?.[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    showToast('File harus berupa gambar.');
    return;
  }

  try {
    showToast('Mengunggah QRIS ke Supabase...');

    const extension = file.name.split('.').pop().toLowerCase();
    const filePath = `studio/qris-${Date.now()}.${extension}`;

    const { error: uploadError } = await supabaseClient
      .storage
      .from('studio-assets')
      .upload(filePath, file, {
        cacheControl: '3600',
        contentType: file.type,
        upsert: false
      });

    if (uploadError) throw uploadError;

    const { data } = supabaseClient
      .storage
      .from('studio-assets')
      .getPublicUrl(filePath);

    const publicUrl = data.publicUrl;

    state.settings.qrisImageUrl = publicUrl;

    const saved = await saveStudioState(false);
    if (!saved) return;

    renderAdminQrisPreview();
    applyAllUIUpdates();

    showToast('QRIS berhasil diunggah dan disimpan!');

  } catch (error) {
    console.error('QRIS upload error:', error);
    showToast('Upload QRIS gagal: ' + error.message);
  }
}


    async function removeStudioQris() {
      const previousUrl = state.settings.qrisImageUrl || '';
      state.settings.qrisImageUrl = '';

      const saved = await saveStudioState(false);
      if (!saved) {
        state.settings.qrisImageUrl = previousUrl;
        renderAdminQrisPreview();
        showToast('QRIS gagal dihapus dari database.');
        return;
      }

      const qrisInput = document.getElementById('qrisFileInput');
      if (qrisInput) qrisInput.value = '';
      renderAdminQrisPreview();
      updateCheckoutPaymentBox();
      showToast('Gambar QRIS berhasil dihapus dari pengaturan studio.');
    }

    function renderAdminQrisPreview() {
      const box = document.getElementById('adminQrisPreviewBox');
      if (!box) return;
      box.innerHTML = state.settings.qrisImageUrl
        ? `<img src="${state.settings.qrisImageUrl}" alt="QRIS Preview" class="w-full h-full object-contain bg-white p-1" />`
        : 'Belum ada QRIS';
    }

    function renderAdminSettings() {
      document.getElementById('setBrandName').value = state.settings.brandName;
      document.getElementById('setTagline').value = state.settings.tagline;
      document.getElementById('setHeroTitle').value = state.settings.heroTitle;
      document.getElementById('setHeroSubtitle').value = state.settings.heroSubtitle;
      document.getElementById('setHeroBgUrl').value = state.settings.heroBgUrl;
      document.getElementById('setLogoUrl').value = state.settings.logoUrl || '';
      renderAdminLogoPreview(state.settings.logoUrl || '');
      document.getElementById('setWaNumber').value = state.settings.waNumber;
      document.getElementById('setDanaNumber').value = state.settings.danaNumber;
      document.getElementById('setBankInfo').value = state.settings.bankInfo;
      document.getElementById('setDpPercent').value = state.settings.dpPercent;
      document.getElementById('setAdminEmail').value = state.settings.adminEmail || 'amisofficial26@gmail.com';
      renderAdminQrisPreview();
    }

    function clearCustomCloudConfig() {
      localStorage.removeItem('senavora_jsonbin_config_v1');
      if (state.settings) {
        delete state.settings.jsonBinId;
        delete state.settings.jsonBinKey;
      }
      saveStudioState(true);
      showToast('Konfigurasi JSONBin lama di browser dihapus.');
    }

    async function saveStudioSettings(e) {
      e.preventDefault();
      state.settings.brandName = document.getElementById('setBrandName').value.trim() || 'KP MUSIC STUDIO';
      state.settings.tagline = document.getElementById('setTagline').value.trim() || 'MUSIC • AUDIO • PRODUCTION • RECORDING';
      state.settings.heroTitle = document.getElementById('setHeroTitle').value.trim();
      state.settings.heroSubtitle = document.getElementById('setHeroSubtitle').value.trim();
      state.settings.heroBgUrl = document.getElementById('setHeroBgUrl').value.trim();
      state.settings.logoUrl = document.getElementById('setLogoUrl').value.trim();
      state.settings.waNumber = document.getElementById('setWaNumber').value.trim();
      state.settings.danaNumber = document.getElementById('setDanaNumber').value.trim();
      state.settings.bankInfo = document.getElementById('setBankInfo').value.trim();
      state.settings.dpPercent = Number(document.getElementById('setDpPercent').value) || 50;

      const nextEmail = document.getElementById('setAdminEmail').value.trim();
      if (nextEmail) state.settings.adminEmail = nextEmail;
      delete state.settings.jsonBinId;
      delete state.settings.jsonBinKey;
      delete state.settings.adminPasscode;
      localStorage.removeItem('senavora_jsonbin_config_v1');

      const saved = await saveStudioState(false);
      if (!saved) {
        showToast('Pengaturan belum tersimpan ke server. Periksa login admin dan koneksi.');
        return;
      }
      applyAllUIUpdates();
      showToast('Pengaturan studio berhasil disimpan ke Supabase dan tersinkron antar-perangkat.');
    }

    function exportStudioBackup() {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(state, null, 2));
      const a = document.createElement('a');
      a.setAttribute('href', dataStr);
      a.setAttribute('download', 'kp-music-studio-backup.json');
      document.body.appendChild(a);
      a.click();
      a.remove();
    }

    

async function forcePushCloudSync() {
  const badge = document.getElementById('cloudSyncBadge');
  if (badge) badge.textContent = '☁️ Menyimpan ke Supabase...';

  const success = await saveStudioState(false);

  if (success) {
    if (badge) badge.textContent = '☁️ Supabase Live (Tersinkron)';
    showToast('Berhasil disinkronkan ke Supabase.');
  }
}


    function updateAdminAlertBadge() {
      const pendingCount = state.orders.filter(o => !o.approved).length + state.bookings.filter(b => b.status === 'Menunggu Konfirmasi DP').length;
      const badge = document.getElementById('adminOrderAlertBadge');
      if (!badge) return;
      if (pendingCount > 0) {
        badge.textContent = pendingCount;
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    }

    function applyAllUIUpdates() {
      const brand = state.settings.brandName || 'KP MUSIC STUDIO';
      document.title = brand + ' — Music • Audio • Production • Recording';
      document.getElementById('headerBrandName').textContent = brand;
      document.getElementById('headerTagline').textContent = state.settings.tagline;
      document.getElementById('heroTitleText').textContent = state.settings.heroTitle;
      document.getElementById('heroSubtitleText').textContent = state.settings.heroSubtitle;

      const heroBadge = document.getElementById('heroBadgeBrandText');
      if (heroBadge) heroBadge.textContent = brand + ' • STUDIO & DIGITAL AUDIO';
      const aboutHeading = document.getElementById('aboutBrandHeading');
      if (aboutHeading) aboutHeading.textContent = brand;
      const adminHeading = document.getElementById('adminHeaderBrandTitle');
      if (adminHeading) adminHeading.textContent = 'Admin Dashboard — ' + brand;
      const footerBrand = document.getElementById('footerBrandName');
      if (footerBrand) footerBrand.textContent = brand;
      const footerCopy = document.getElementById('footerCopyrightText');
      if (footerCopy) footerCopy.textContent = '© 2026 ' + brand + '. All rights reserved.';

      const heroBg = document.getElementById('heroBgImage');
      if (heroBg && state.settings.heroBgUrl) {
        heroBg.style.backgroundImage = `url('${state.settings.heroBgUrl}')`;
      }

      const logoBox = document.getElementById('headerLogoBox');
      if (logoBox) {
        logoBox.innerHTML = state.settings.logoUrl
          ? `<img src="${state.settings.logoUrl}" alt="Logo" class="w-full h-full object-cover" />`
          : 'KP';
      }

      const curSel = document.getElementById('currencySelector');
      if (curSel) curSel.value = state.currency;

      renderVideoCards('homeVideoGrid', state.videos.slice(0, 3));
      renderVideoCards('portfolioVideoGrid', state.videos);

      const featuredGrid = document.getElementById('homeFeaturedStoreGrid');
      if (featuredGrid) {
        featuredGrid.innerHTML = state.products.slice(0, 6).map((p, idx) => renderProductCardHtml(p, idx)).join('');
      }

      renderStoreCatalog();
      renderBookingPackages();

      const srvGrid = document.getElementById('servicesListGrid');
      if (srvGrid) {
        srvGrid.innerHTML = state.services.map(s => `
          <div class="glass-panel rounded-3xl p-6 border border-white/10">
            <h3 class="font-display font-bold text-lg text-white">${s.title}</h3>
            <p class="text-xs text-gray-300 mt-2 leading-relaxed">${s.desc}</p>
          </div>
        `).join('');
      }

      const faqBox = document.getElementById('faqListContainer');
      if (faqBox) {
        faqBox.innerHTML = state.faqs.map(f => `
          <div class="glass-panel rounded-2xl p-5 border border-white/10">
            <h3 class="font-display font-bold text-sm text-champagne-light">${f.q}</h3>
            <p class="text-xs text-gray-300 mt-2 leading-relaxed">${f.a}</p>
          </div>
        `).join('');
      }

      updateAdminAlertBadge();
      if (isAdminUnlocked) renderAdminAll();
    }


// Bridge untuk memuat dan menerapkan pengaturan studio dari Supabase.
window.getLocalStudioState = function () {
  return state;
};

window.applyRemoteStudioState = function (remoteData) {
  if (!remoteData || typeof remoteData !== 'object' || Array.isArray(remoteData)) return;

  const migratedRemote = migrateLegacyBrandValues(remoteData);
  const localSettings = state.settings || {};
  const mergedSettings = {
    ...localSettings,
    ...(migratedRemote.settings || {})
  };
  // Jangan buang logo/QRIS lokal lama jika database belum memiliki URL penggantinya.
  if (!mergedSettings.logoUrl) mergedSettings.logoUrl = localSettings.logoUrl || mergedSettings.logoDataUrl || '';
  if (!mergedSettings.qrisImageUrl) mergedSettings.qrisImageUrl = localSettings.qrisImageUrl || localSettings.qrisUrl || mergedSettings.qrisUrl || mergedSettings.qrisDataUrl || '';

  delete mergedSettings.jsonBinKey;
  delete mergedSettings.jsonBinId;
  delete mergedSettings.adminPasscode;

  mergedSettings.brandName =
    migrateLegacyBrandText(mergedSettings.brandName) || 'KP MUSIC STUDIO';
  mergedSettings.danaNumber = migrateLegacyBrandText(mergedSettings.danaNumber);
  mergedSettings.bankInfo = migrateLegacyBrandText(mergedSettings.bankInfo);

  // Produk dan pesanan tetap dikelola melalui tabel/API masing-masing.
  const currentProducts = state.products;
  const currentOrders = Array.isArray(migratedRemote.orders)
    ? migratedRemote.orders
    : state.orders;
  const currentBookings = Array.isArray(migratedRemote.bookings)
    ? migratedRemote.bookings
    : state.bookings;
  const currentProductOrders = Array.isArray(migratedRemote.productOrders)
    ? migratedRemote.productOrders
    : state.productOrders;

  state = {
    ...state,
    ...migratedRemote,
    settings: mergedSettings,
    products: currentProducts,
    orders: currentOrders,
    bookings: currentBookings,
    ...(currentProductOrders ? { productOrders: currentProductOrders } : {})
  };

  saveStudioState(true);
  applyAllUIUpdates();
};

window.addEventListener('DOMContentLoaded', async () => {
  const badge = document.getElementById('cloudSyncBadge');

  // Render data lokal lebih dulu agar halaman langsung terasa siap.
  applyAllUIUpdates();
  updateBookingMode();
  navigateTo('home');
  const checkoutStartFields = ['checkoutBuyerName', 'checkoutBuyerWa'];
  checkoutStartFields.forEach(id => document.getElementById(id)?.addEventListener('focus', () => {
    if (!window.__kpCheckoutStarted) {
      window.__kpCheckoutStarted = true;
      trackKpEvent('begin_checkout', { cartCount: cart.length, total: cart.reduce((sum, item) => sum + Number(item.price || 0), 0), items: cart.map(item => ({ product: item.title, variant: item.variantName, price: item.price })) });
    }
  }, { once: true }));
  const bookingStartFields = ['bookClientName', 'bookClientWa', 'bookPackageSelect'];
  bookingStartFields.forEach(id => document.getElementById(id)?.addEventListener('focus', () => {
    if (!window.__kpBookingStarted) {
      window.__kpBookingStarted = true;
      trackKpEvent('booking_form_started', { page: 'booking' });
    }
  }, { once: true }));

  // Buka bagian website yang diminta dari halaman SEO agar CTA langsung menuju layanan terkait.
  const requestedPage = new URLSearchParams(window.location.search).get('halaman');
  const allowedLandingPages = ['home', 'services', 'portfolio', 'store', 'booking', 'faq'];
  if (requestedPage && allowedLandingPages.includes(requestedPage)) {
    navigateTo(requestedPage);
    if (requestedPage === 'store') {
      const requestedFilter = new URLSearchParams(window.location.search).get('kategori');
      if (requestedFilter === 'sequencer' || requestedFilter === 'plugin') setStoreFilter(requestedFilter);
    }
  }

  // Muat pengaturan dan katalog bersamaan tanpa menahan tampilan awal.
  const settingsTask = (async () => {
    try {
      const { data: { session: adminSession } } = await supabaseClient.auth.getSession();
      const response = await fetch('/api/admin-settings', {
        method: 'GET',
        cache: 'default',
        headers: adminSession?.access_token ? { 'Authorization': 'Bearer ' + adminSession.access_token } : {}
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.message || 'Gagal memuat pengaturan.');
      if (result.settings && typeof window.applyRemoteStudioState === 'function') window.applyRemoteStudioState(result.settings);
      if (badge) badge.textContent = '☁️ Supabase Live (Tersinkron)';
    } catch (error) {
      console.error('Gagal memuat pengaturan Supabase:', error);
      if (badge) badge.textContent = '⚠️ Gagal Memuat Supabase';
    }
  })();

  const productsTask = fetchAdminProducts().then(loaded => {
    if (loaded) applyAllUIUpdates();
  });
  await Promise.allSettled([settingsTask, productsTask]);
});

