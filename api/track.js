const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) return res.status(500).json({ ok: false });
  try {
    const b = req.body || {};
    const clean = (v, max = 300) => String(v || "").trim().slice(0, max);
    const eventName = clean(b.eventName, 50);
    const allowed = new Set(["page_view","add_to_cart","view_cart","begin_checkout","purchase_submitted","booking_submitted"]);
    if (!allowed.has(eventName)) return res.status(400).json({ ok: false });
    const visitorId = clean(b.visitorId, 80), sessionId = clean(b.sessionId, 80);
    if (!visitorId || !sessionId) return res.status(400).json({ ok: false });
    const metadata = b.metadata && typeof b.metadata === "object" && !Array.isArray(b.metadata) ? b.metadata : {};
    const safeMetadata = JSON.parse(JSON.stringify(metadata));
    const payload = {
      visitor_id: visitorId, session_id: sessionId, event_name: eventName,
      page_path: clean(b.pagePath, 500), page_title: clean(b.pageTitle, 200),
      referrer: clean(b.referrer, 1000), source: clean(b.source, 120) || "direct",
      medium: clean(b.medium, 120), campaign: clean(b.campaign, 200),
      device_type: ["mobile","desktop","tablet"].includes(b.deviceType) ? b.deviceType : "unknown",
      customer_name: ["purchase_submitted","booking_submitted"].includes(eventName) ? clean(b.customerName, 100) : null,
      customer_whatsapp: ["purchase_submitted","booking_submitted"].includes(eventName) ? clean(b.customerWhatsapp, 30) : null,
      metadata: safeMetadata
    };
    const response = await fetch(`${SUPABASE_URL}/rest/v1/website_analytics`, {
      method: "POST",
      headers: { apikey: SUPABASE_SECRET_KEY, Authorization: `Bearer ${SUPABASE_SECRET_KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error(await response.text());
    return res.status(202).json({ ok: true });
  } catch (error) {
    console.error("Analytics tracking:", error);
    return res.status(500).json({ ok: false });
  }
}
