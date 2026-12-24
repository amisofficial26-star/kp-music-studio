
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

async function verifyAdmin(req) {
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");

  if (!token) return false;

  const authResponse = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${token}`
    }
  });

  if (!authResponse.ok) return false;

  const user = await authResponse.json();

  const profileResponse = await fetch(
    `${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}&select=is_admin`,
    {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!profileResponse.ok) return false;

  const profiles = await profileResponse.json();
  return profiles[0]?.is_admin === true;
}

async function dbRequest(path, options = {}) {
  return fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE_SECRET_KEY,
      Authorization: `Bearer ${SUPABASE_SECRET_KEY}`,
      "Content-Type": "application/json",
      ...options.headers
    }
  });
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private");
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SECRET_KEY) {
    return res.status(500).json({
      ok: false,
      message: "Konfigurasi Supabase belum lengkap"
    });
  }

  try {
  // Public, rate-limited-by-validation first-party event intake. No IP address is collected.
  if (req.method === "POST") {
    try {
      const b = req.body || {};
      const clean = (v, max = 300) => String(v || "").trim().slice(0, max);
      const eventName = clean(b.eventName, 50);
      const allowed = new Set(["page_view","add_to_cart","view_cart","begin_checkout","purchase_submitted","booking_submitted","booking_form_started"]);
      if (!allowed.has(eventName)) return res.status(400).json({ ok: false, message: "Event tidak valid" });
      const visitorId = clean(b.visitorId, 80), sessionId = clean(b.sessionId, 80);
      if (!visitorId || !sessionId) return res.status(400).json({ ok: false, message: "ID kunjungan tidak valid" });
      const metadata = b.metadata && typeof b.metadata === "object" && !Array.isArray(b.metadata) ? b.metadata : {};
      const payload = {
        visitor_id: visitorId, session_id: sessionId, event_name: eventName,
        page_path: clean(b.pagePath, 500), page_title: clean(b.pageTitle, 200),
        referrer: clean(b.referrer, 1000), source: clean(b.source, 120) || "direct",
        medium: clean(b.medium, 120), campaign: clean(b.campaign, 200),
        device_type: ["mobile","desktop","tablet"].includes(b.deviceType) ? b.deviceType : "unknown",
        customer_name: ["purchase_submitted","booking_submitted"].includes(eventName) ? clean(b.customerName, 100) : null,
        customer_whatsapp: ["purchase_submitted","booking_submitted"].includes(eventName) ? clean(b.customerWhatsapp, 30) : null,
        metadata: JSON.parse(JSON.stringify(metadata))
      };
      const saved = await dbRequest("website_analytics", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify(payload) });
      if (!saved.ok) throw new Error(await saved.text());
      return res.status(202).json({ ok: true });
    } catch (error) {
      console.error("Analytics tracking:", error);
      return res.status(500).json({ ok: false, message: "Gagal menyimpan aktivitas" });
    }
  }

  if (req.method !== "GET" && req.method !== "PATCH") {
    return res.status(405).json({ ok: false, message: "Metode tidak diizinkan" });
  }

    if (!(await verifyAdmin(req))) {
      return res.status(403).json({
        ok: false,
        message: "Akses Admin ditolak"
      });
    }

    if (req.method === "GET" && String(req.query?.analytics || "") === "1") {
      const nowJakarta = new Date(Date.now() + 7 * 60 * 60 * 1000);
      const startToday = new Date(Date.UTC(nowJakarta.getUTCFullYear(), nowJakarta.getUTCMonth(), nowJakarta.getUTCDate()) - 7 * 60 * 60 * 1000).toISOString();
      const start7d = new Date(Date.now() - 7 * 86400000).toISOString();
      const response = await dbRequest(
        `website_analytics?select=id,visitor_id,session_id,event_name,source,medium,customer_name,customer_whatsapp,metadata,created_at&created_at=gte.${encodeURIComponent(start7d)}&order=created_at.desc&limit=2000`
      );
      if (!response.ok) throw new Error(await response.text());
      const rows = await response.json();
      const today = rows.filter(row => row.created_at >= startToday);
      const count = (items, event) => items.filter(row => row.event_name === event).length;
      const visitors = new Set(today.map(row => row.visitor_id)).size;
      const visitors7d = new Set(rows.map(row => row.visitor_id)).size;
      const completedSessions = new Set(rows.filter(row => ["purchase_submitted","booking_submitted"].includes(row.event_name)).map(row => row.session_id));
      const cartSessions = new Set(rows.filter(row => ["add_to_cart","view_cart","begin_checkout"].includes(row.event_name)).map(row => row.session_id));
      const groupCount = (items, keyFn) => {
        const map = new Map();
        items.forEach(row => { const key = keyFn(row) || "lainnya"; map.set(key, (map.get(key) || 0) + 1); });
        return [...map.entries()].map(([label, count]) => ({ label, count })).sort((a,b) => b.count-a.count).slice(0,10);
      };
      return res.status(200).json({
        ok: true,
        summary: {
          visitors, pageViews: count(today,"page_view"), checkouts: count(today,"begin_checkout"),
          bookings: count(today,"booking_submitted"), bookingStarts: count(today,"booking_form_started"), purchases: count(today,"purchase_submitted"),
          abandonedCarts: [...cartSessions].filter(id => !completedSessions.has(id)).length,
          events: today.length, visitors7d
        },
        sources: groupCount(today.filter(row => row.event_name === "page_view"), row => row.source),
        actions: groupCount(today, row => row.event_name),
        recent: rows.slice(0,100)
      });
    }

    if (req.method === "GET") {
      const response = await dbRequest(
        "orders?select=id,order_number,customer_name,customer_whatsapp,product_name,order_items,amount,payment_status,payment_reference,created_at&order=created_at.desc"
      );

      const data = await response.json();

      return res.status(response.ok ? 200 : 500).json({
        ok: response.ok,
        orders: response.ok ? data : [],
        message: response.ok ? "Pesanan berhasil dimuat" : "Gagal membaca pesanan"
      });
    }

    if (req.method === "PATCH") {
      const orderNumber = String(req.body?.order_number || "").trim();
      const paymentStatus = String(req.body?.payment_status || "").trim();

      if (!orderNumber || paymentStatus !== "Lunas & Terverifikasi") {
        return res.status(400).json({
          ok: false,
          message: "Data verifikasi pesanan tidak valid"
        });
      }

      const response = await dbRequest(
        `orders?order_number=eq.${encodeURIComponent(orderNumber)}`,
        {
          method: "PATCH",
          headers: {
            Prefer: "return=representation"
          },
          body: JSON.stringify({
            payment_status: paymentStatus,
            updated_at: new Date().toISOString()
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        return res.status(500).json({
          ok: false,
          message: "Gagal memperbarui status pembayaran",
          details: data
        });
      }

      if (!data.length) {
        return res.status(404).json({
          ok: false,
          message: "Pesanan tidak ditemukan"
        });
      }

      return res.status(200).json({
        ok: true,
        order: data[0],
        message: "Pembayaran berhasil diverifikasi"
      });
    }

    return res.status(405).json({
      ok: false,
      message: "Metode tidak diizinkan"
    });

  } catch (error) {
    console.error("Admin Orders API:", error);

    return res.status(500).json({
      ok: false,
      message: "Terjadi kesalahan server"
    });
  }
}
