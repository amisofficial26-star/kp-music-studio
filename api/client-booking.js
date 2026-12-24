const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ ok: false, message: "Metode tidak diizinkan" });
  }

  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
    return res.status(500).json({ ok: false, message: "Konfigurasi Supabase belum lengkap" });
  }

  const code = String(req.query?.code || "").trim().toUpperCase();
  if (!/^(?:KPM-[A-Z0-9]{16,30}|SMW-[A-Z0-9]{3,30})$/.test(code)) {
    return res.status(400).json({ ok: false, message: "Kode booking tidak valid" });
  }

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/studio_settings?setting_key=eq.main&select=setting_value&limit=1`,
      {
        headers: {
          apikey: SUPABASE_SECRET_KEY,
          Authorization: `Bearer ${SUPABASE_SECRET_KEY}`
        }
      }
    );

    if (!response.ok) {
      return res.status(500).json({ ok: false, message: "Gagal membaca booking dari database" });
    }

    const rows = await response.json();
    const bookings = Array.isArray(rows[0]?.setting_value?.bookings)
      ? rows[0].setting_value.bookings
      : [];
    const booking = bookings.find(item => String(item?.code || "").toUpperCase() === code);

    if (!booking) {
      return res.status(404).json({ ok: false, message: "Kode booking tidak ditemukan" });
    }

    return res.status(200).json({
      ok: true,
      booking: {
        code: booking.code,
        clientName: booking.clientName || "",
        clientWa: booking.clientWa || "",
        packageName: booking.packageName || "",
        formation: booking.formation || "",
        songs: Number(booking.songs || 0),
        genre: booking.genre || "",
        date: booking.date || "",
        time: booking.time || "",
        total: Number(booking.total || 0),
        status: booking.status || "Menunggu Konfirmasi DP",
        rawDriveUrl: booking.status === "Hasil Raw Tersedia"
          ? (booking.rawDriveUrl || "")
          : ""
      }
    });
  } catch (error) {
    console.error("Client booking API:", error);
    return res.status(500).json({ ok: false, message: "Terjadi kesalahan saat memeriksa booking" });
  }
}
