
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

export default async function handler(req, res) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SECRET_KEY) {
    return res.status(500).json({
      ok: false,
      message: "Konfigurasi Supabase belum lengkap"
    });
  }

  const dbHeaders = {
    apikey: SUPABASE_SECRET_KEY,
    Authorization: `Bearer ${SUPABASE_SECRET_KEY}`,
    "Content-Type": "application/json"
  };

  try {
    if (req.method === "GET") {
      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/studio_settings?setting_key=eq.main&select=setting_value&limit=1`,
        { headers: dbHeaders }
      );

      const rows = await response.json();

      if (!response.ok) {
        return res.status(500).json({
          ok: false,
          message: "Gagal membaca pengaturan studio"
        });
      }

      return res.status(200).json({
        ok: true,
        settings: rows[0]?.setting_value || null
      });
    }

    if (req.method !== "PUT") {
      res.setHeader("Allow", "GET, PUT");
      return res.status(405).json({
        ok: false,
        message: "Metode tidak diizinkan"
      });
    }

    const token = (req.headers.authorization || "")
      .replace(/^Bearer\s+/i, "");

    if (!token) {
      return res.status(401).json({
        ok: false,
        message: "Admin harus login"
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
        message: "Akun tidak memiliki akses admin"
      });
    }

    const payload = req.body;

    if (
      !payload ||
      typeof payload !== "object" ||
      Array.isArray(payload)
    ) {
      return res.status(400).json({
        ok: false,
        message: "Format pengaturan tidak valid"
      });
    }

    const saveResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/studio_settings?on_conflict=setting_key`,
      {
        method: "POST",
        headers: {
          ...dbHeaders,
          Prefer: "resolution=merge-duplicates,return=representation"
        },
        body: JSON.stringify({
          setting_key: "main",
          setting_value: payload,
          updated_at: new Date().toISOString()
        })
      }
    );

    const result = await saveResponse.json();

    if (!saveResponse.ok) {
      console.error("Supabase settings error:", result);
      return res.status(500).json({
        ok: false,
        message: "Gagal menyimpan pengaturan ke Supabase"
      });
    }

    return res.status(200).json({
      ok: true,
      message: "Pengaturan berhasil disimpan",
      settings: result[0]?.setting_value || payload
    });

  } catch (error) {
    console.error("Admin Settings API Error:", error);

    return res.status(500).json({
      ok: false,
      message: "Terjadi kesalahan pada server"
    });
  }
}
