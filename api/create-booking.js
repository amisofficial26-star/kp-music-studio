import { randomBytes } from "node:crypto";

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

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

function makeBookingCode() {
  return "KPM-" + randomBytes(12).toString("hex").toUpperCase();
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, message: "Metode tidak diizinkan" });
  }

  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
    return res.status(500).json({ ok: false, message: "Konfigurasi Supabase belum lengkap" });
  }

  try {
    const body = req.body || {};
    const clientName = String(body.clientName || "").trim();
    const clientWa = String(body.clientWa || "").trim();
    const packageId = String(body.packageId || "").trim();
    const formation = String(body.formation || "");
    const songs = Number(body.songs || 1);
    const genre = String(body.genre || "").trim();
    const serviceMode = String(body.serviceMode || "offline");
    const date = String(body.date || "");
    const time = String(body.time || "");
    const notes = String(body.notes || "").trim();

    if (
      clientName.length < 2 || clientName.length > 100 ||
      clientWa.length < 5 || clientWa.length > 30 ||
      !packageId || !["band", "vocal"].includes(formation) ||
      !["offline", "online"].includes(serviceMode) ||
      !Number.isInteger(songs) || songs < 1 || songs > 20 ||
      genre.length > 100 || notes.length > 1000 ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      (serviceMode === "offline" && !/^\d{2}:\d{2}$/.test(time)) ||
      (serviceMode === "online" && time !== "")
    ) {
      return res.status(400).json({ ok: false, message: "Data booking tidak lengkap atau tidak valid" });
    }

    const settingsResponse = await dbRequest(
      "studio_settings?setting_key=eq.main&select=setting_value&limit=1"
    );
    if (!settingsResponse.ok) {
      return res.status(500).json({ ok: false, message: "Gagal membaca paket booking" });
    }

    const rows = await settingsResponse.json();
    const studioState = rows[0]?.setting_value || {};
    const packages = Array.isArray(studioState.packages) ? studioState.packages : [];
    const selectedPackage = packages.find(item => String(item.id) === packageId);

    if (!selectedPackage) {
      return res.status(400).json({ ok: false, message: "Paket booking tidak ditemukan" });
    }

    const unitPrice = Number(formation === "band"
      ? selectedPackage.bandPrice
      : selectedPackage.vocalPrice);
    const total = unitPrice * songs;
    const dpPercent = Math.min(100, Math.max(0, Number(studioState.settings?.dpPercent ?? 50)));
    const dpRequired = Math.ceil(total * dpPercent / 100);
    const brief = body.brief && typeof body.brief === "object" ? body.brief : {};

    if (!Number.isFinite(unitPrice) || unitPrice <= 0 || !Number.isFinite(total)) {
      return res.status(400).json({ ok: false, message: "Harga paket booking tidak valid" });
    }

    const booking = {
      code: makeBookingCode(),
      clientName,
      clientWa,
      packageName: String(selectedPackage.name || "Paket Studio"),
      formation: formation === "band" ? "Full Band" : "Vokal & 1 Instrumen",
      serviceMode,
      songs,
      genre,
      date,
      time,
      notes,
      total,
      dpPercent,
      dpRequired,
      dpPaid: 0,
      balancePaid: 0,
      brief: {
        bpm: String(brief.bpm || "").trim().slice(0, 8),
        key: String(brief.key || "").trim().slice(0, 30),
        reference: String(brief.reference || "").trim().slice(0, 500),
        notes: String(brief.notes || "").trim().slice(0, 1500)
      },
      revisionRequests: [],
      status: "Menunggu Konfirmasi DP",
      rawDriveUrl: "",
      finalDriveUrl: "",
      createdAt: new Date().toISOString()
    };

    const existingBookings = Array.isArray(studioState.bookings) ? studioState.bookings : [];
    const updatedState = {
      ...studioState,
      bookings: [booking, ...existingBookings.filter(item => item?.code !== booking.code)]
    };

    const saveResponse = await dbRequest(
      "studio_settings?on_conflict=setting_key",
      {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify({
          setting_key: "main",
          setting_value: updatedState,
          updated_at: new Date().toISOString()
        })
      }
    );

    if (!saveResponse.ok) {
      const details = await saveResponse.text();
      console.error("Booking save failed:", details);
      return res.status(500).json({ ok: false, message: "Booking gagal disimpan ke database" });
    }

    let emailSent = false;
    const resendApiKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || "amisofficial26@gmail.com";

    if (resendApiKey) {
      try {
        const formatRupiah = value => "Rp " + Number(value || 0).toLocaleString("id-ID");
        const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({
          "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        })[char]);
        const emailResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            from: "KP MUSIC STUDIO <onboarding@resend.dev>",
            to: [adminEmail],
            subject: `[KP MUSIC STUDIO] Booking Studio Baru - ${booking.code}`,
            html: `
              <h2>Booking Studio Baru</h2>
              <p>Ada klien baru yang mengirim booking melalui website KP MUSIC STUDIO.</p>
              <p><b>Kode Booking:</b> ${safe(booking.code)}</p>
              <p><b>Nama Klien / Band:</b> ${safe(booking.clientName)}</p>
              <p><b>WhatsApp:</b> ${safe(booking.clientWa)}</p>
              <p><b>Paket:</b> ${safe(booking.packageName)}</p>
              <p><b>Format:</b> ${safe(booking.formation)} — ${booking.songs} lagu</p>
              <p><b>Layanan:</b> ${booking.serviceMode === "online" ? "Online" : "Offline"}</p>
              <p><b>Tanggal:</b> ${safe(booking.date)} ${safe(booking.time)}</p>
              <p><b>Genre:</b> ${safe(booking.genre)}</p>
              <p><b>Estimasi Total:</b> ${formatRupiah(booking.total)}</p>
              <p><b>DP Wajib:</b> ${formatRupiah(booking.dpRequired)}</p>
              <p><b>Status:</b> ${safe(booking.status)}</p>
              <p><b>Catatan:</b> ${safe(booking.notes)}</p>
              <hr><p>Silakan buka Portal Admin untuk meninjau dan mengonfirmasi booking ini.</p>
            `
          })
        });
        const emailResult = await emailResponse.json().catch(() => ({}));
        if (!emailResponse.ok) {
          console.error("Resend booking email error:", emailResult);
        } else {
          emailSent = true;
        }
      } catch (emailError) {
        console.error("Booking email error:", emailError);
      }
    } else {
      console.error("RESEND_API_KEY belum tersedia; booking email tidak dikirim.");
    }

    return res.status(201).json({
      ok: true,
      booking,
      emailSent,
      message: emailSent
        ? "Booking berhasil disimpan dan email Admin terkirim"
        : "Booking berhasil disimpan, tetapi email Admin belum terkirim"
    });
  } catch (error) {
    console.error("Create booking API:", error);
    return res.status(500).json({ ok: false, message: "Terjadi kesalahan saat menyimpan booking" });
  }
}
