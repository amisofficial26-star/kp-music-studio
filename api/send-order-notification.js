
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const ADMIN_EMAIL =
  process.env.ADMIN_NOTIFICATION_EMAIL || "amisofficial26@gmail.com";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      ok: false,
      message: "Metode tidak diizinkan"
    });
  }

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !RESEND_API_KEY) {
    return res.status(500).json({
      ok: false,
      message: "Konfigurasi server belum lengkap"
    });
  }

  try {
    const token = (req.headers.authorization || "")
      .replace(/^Bearer\s+/i, "");

    if (!token) {
      return res.status(401).json({
        ok: false,
        message: "Login Admin diperlukan"
      });
    }

    const authResponse = await fetch(
      `${SUPABASE_URL}/auth/v1/user`,
      {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (!authResponse.ok) {
      return res.status(401).json({
        ok: false,
        message: "Sesi login tidak valid"
      });
    }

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

    const profiles = await profileResponse.json();

    if (!profileResponse.ok || !profiles[0]?.is_admin) {
      return res.status(403).json({
        ok: false,
        message: "Akses Admin ditolak"
      });
    }

    const order = req.body || {};

    if (
      !order.code ||
      !order.buyerName ||
      !Array.isArray(order.items)
    ) {
      return res.status(400).json({
        ok: false,
        message: "Data pesanan tidak lengkap"
      });
    }

    const productNames = order.items
      .map(item => item.title || item.name || "Produk")
      .join(", ");

    const amount = Number(order.total || 0);

    const emailResponse = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: "KP MUSIC STUDIO <onboarding@resend.dev>",
          to: [ADMIN_EMAIL],
          subject: `[KP MUSIC STUDIO] Pembayaran Terverifikasi - ${order.code}`,
          html: `
            <h2>Pembayaran Pesanan Terverifikasi</h2>
            <p><b>Kode Pesanan:</b> ${order.code}</p>
            <p><b>Nama Pembeli:</b> ${order.buyerName}</p>
            <p><b>WhatsApp:</b> ${order.buyerWa || "-"}</p>
            <p><b>Produk:</b> ${productNames}</p>
            <p><b>Total:</b> Rp ${amount.toLocaleString("id-ID")}</p>
            <p><b>Status:</b> Lunas & Terverifikasi</p>
          `
        })
      }
    );

    const result = await emailResponse.json();

    if (!emailResponse.ok) {
      console.error("Resend error:", result);
      return res.status(502).json({
        ok: false,
        message: "Resend gagal mengirim email"
      });
    }

    return res.status(200).json({
      ok: true,
      message: "Email notifikasi berhasil dikirim",
      id: result.id
    });

  } catch (error) {
    console.error("Email notification error:", error);

    return res.status(500).json({
      ok: false,
      message: "Terjadi kesalahan pada server"
    });
  }
}
