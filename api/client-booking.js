const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

async function readStudioState() {
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/studio_settings?setting_key=eq.main&select=setting_value&limit=1`,
    { headers: { apikey: SUPABASE_SECRET_KEY, Authorization: `Bearer ${SUPABASE_SECRET_KEY}` } }
  );
  if (!response.ok) throw new Error("Gagal membaca data booking");
  const rows = await response.json();
  return rows[0]?.setting_value || {};
}

async function writeStudioState(state) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/studio_settings?on_conflict=setting_key`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_SECRET_KEY,
      Authorization: `Bearer ${SUPABASE_SECRET_KEY}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=minimal"
    },
    body: JSON.stringify({ setting_key: "main", setting_value: state, updated_at: new Date().toISOString() })
  });
  if (!response.ok) throw new Error("Gagal menyimpan perubahan booking");
}

function cleanText(value, max) {
  return String(value || "").trim().slice(0, max);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private");
  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
    return res.status(500).json({ ok: false, message: "Konfigurasi Supabase belum lengkap" });
  }

  const code = String(req.method === "GET" ? req.query?.code || "" : req.body?.code || "").trim().toUpperCase();
  if (!/^(?:KPM-[A-Z0-9]{16,30}|SMW-[A-Z0-9]{3,30})$/.test(code)) {
    return res.status(400).json({ ok: false, message: "Kode booking tidak valid" });
  }

  try {
    const state = await readStudioState();
    const bookings = Array.isArray(state.bookings) ? state.bookings : [];
    const index = bookings.findIndex(item => String(item?.code || "").toUpperCase() === code);
    if (index < 0) return res.status(404).json({ ok: false, message: "Kode booking tidak ditemukan" });
    const booking = bookings[index];

    if (req.method === "POST") {
      const action = String(req.body?.action || "");
      if (action === "brief") {
        booking.brief = {
          bpm: cleanText(req.body?.brief?.bpm, 8),
          key: cleanText(req.body?.brief?.key, 30),
          reference: cleanText(req.body?.brief?.reference, 500),
          notes: cleanText(req.body?.brief?.notes, 1500)
        };
      } else if (action === "revision") {
        const message = cleanText(req.body?.message, 1200);
        if (message.length < 5) return res.status(400).json({ ok: false, message: "Catatan revisi minimal 5 karakter." });
        if (booking.status !== "Hasil Final Tersedia" || !booking.finalDriveUrl) {
          return res.status(409).json({ ok: false, message: "Pengajuan revisi tersedia setelah hasil final diunggah." });
        }
        const revisions = Array.isArray(booking.revisionRequests) ? booking.revisionRequests : [];
        if (revisions.filter(item => item.status !== "Selesai").length >= 5) {
          return res.status(429).json({ ok: false, message: "Masih ada pengajuan revisi yang belum selesai. Tunggu tanggapan Admin." });
        }
        revisions.unshift({
          id: `REV-${Date.now().toString(36).toUpperCase()}`,
          message,
          status: "Menunggu Tinjauan Admin",
          createdAt: new Date().toISOString()
        });
        booking.revisionRequests = revisions.slice(0, 20);
      } else {
        return res.status(400).json({ ok: false, message: "Jenis perubahan tidak valid." });
      }
      bookings[index] = booking;
      state.bookings = bookings;
      await writeStudioState(state);
    } else if (req.method !== "GET") {
      res.setHeader("Allow", "GET, POST");
      return res.status(405).json({ ok: false, message: "Metode tidak diizinkan" });
    }

    const total = Number(booking.total || 0);
    const dpRequired = Number(booking.dpRequired ?? Math.ceil(total * Number(booking.dpPercent || 50) / 100));
    const dpPaid = Number(booking.dpPaid || 0);
    const balancePaid = Number(booking.balancePaid || 0);
    return res.status(200).json({
      ok: true,
      booking: {
        code: booking.code,
        clientName: booking.clientName || "",
        packageName: booking.packageName || "",
        formation: booking.formation || "",
        serviceMode: booking.serviceMode || "offline",
        songs: Number(booking.songs || 0),
        genre: booking.genre || "",
        date: booking.date || "",
        time: booking.time || "",
        total,
        dpPercent: Number(booking.dpPercent || 50),
        dpRequired,
        dpPaid,
        balancePaid,
        balanceRemaining: Math.max(0, total - dpPaid - balancePaid),
        status: booking.status || "Menunggu Konfirmasi DP",
        brief: booking.brief || {},
        revisionRequests: Array.isArray(booking.revisionRequests) ? booking.revisionRequests : [],
        rawDriveUrl: booking.rawDriveUrl || "",
        finalDriveUrl: booking.status === "Hasil Final Tersedia" ? (booking.finalDriveUrl || "") : ""
      }
    });
  } catch (error) {
    console.error("Client booking API:", error);
    return res.status(500).json({ ok: false, message: error.message || "Terjadi kesalahan saat memeriksa booking" });
  }
}
