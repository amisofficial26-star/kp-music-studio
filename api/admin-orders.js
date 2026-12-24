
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
    if (!(await verifyAdmin(req))) {
      return res.status(403).json({
        ok: false,
        message: "Akses Admin ditolak"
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
