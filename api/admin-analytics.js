const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

async function verifyAdmin(req) {
  const token = (req.headers.authorization || "").replace(/^Bearer\\s+/i, "");
  if (!token) return false;
  const auth = await fetch(`${SUPABASE_URL}/auth/v1/user`, { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` } });
  if (!auth.ok) return false;
  const user = await auth.json();
  const profile = await fetch(`${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}&select=is_admin`, { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` } });
  if (!profile.ok) return false;
  const rows = await profile.json();
  return rows[0]?.is_admin === true;
}
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "GET") return res.status(405).json({ ok: false });
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SECRET_KEY) return res.status(500).json({ ok: false, message: "Konfigurasi Supabase belum lengkap" });
  try {
    if (!(await verifyAdmin(req))) return res.status(403).json({ ok: false, message: "Akses Admin ditolak" });
    const now = new Date();
    const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
    const start7d = new Date(Date.now() - 7 * 86400000).toISOString();
    const headers = { apikey: SUPABASE_SECRET_KEY, Authorization: `Bearer ${SUPABASE_SECRET_KEY}` };
    const url = `${SUPABASE_URL}/rest/v1/website_analytics?select=id,visitor_id,session_id,event_name,source,medium,customer_name,customer_whatsapp,metadata,created_at&created_at=gte.${encodeURIComponent(start7d)}&order=created_at.desc&limit=2000`;
    const response = await fetch(url, { headers });
    if (!response.ok) throw new Error(await response.text());
    const rows = await response.json();
    const today = rows.filter(r => r.created_at >= startToday);
    const count = (items, event) => items.filter(r => r.event_name === event).length;
    const visitors = new Set(today.map(r => r.visitor_id)).size;
    const visitors7d = new Set(rows.map(r => r.visitor_id)).size;
    const completedSessions = new Set(rows.filter(r => ["purchase_submitted","booking_submitted"].includes(r.event_name)).map(r => r.session_id));
    const cartSessions = new Set(rows.filter(r => ["add_to_cart","view_cart","begin_checkout"].includes(r.event_name)).map(r => r.session_id));
    const abandonedCarts = [...cartSessions].filter(id => !completedSessions.has(id)).length;
    const groupCount = (items, keyFn) => {
      const map = new Map();
      items.forEach(row => { const key = keyFn(row) || "lainnya"; map.set(key, (map.get(key) || 0) + 1); });
      return [...map.entries()].map(([label, count]) => ({ label, count })).sort((a,b) => b.count-a.count).slice(0,10);
    };
    return res.status(200).json({
      ok: true,
      summary: {
        visitors, pageViews: count(today,"page_view"), checkouts: count(today,"begin_checkout"),
        bookings: count(today,"booking_submitted"), purchases: count(today,"purchase_submitted"),
        abandonedCarts, events: today.length, visitors7d
      },
      sources: groupCount(today.filter(r => r.event_name === "page_view"), r => r.source),
      actions: groupCount(today, r => r.event_name),
      recent: rows.slice(0,100)
    });
  } catch (error) {
    console.error("Admin analytics:", error);
    return res.status(500).json({ ok: false, message: "Gagal mengambil statistik website" });
  }
}
