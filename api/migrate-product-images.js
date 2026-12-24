const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

async function verifyAdmin(req) {
  const token = (req.headers.authorization || "").replace(/^Bearer\\s+/i, "");
  if (!token) return false;
  const auth = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` }
  });
  if (!auth.ok) return false;
  const user = await auth.json();
  const profile = await fetch(
    `${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}&select=is_admin`,
    { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` } }
  );
  if (!profile.ok) return false;
  const rows = await profile.json();
  return rows[0]?.is_admin === true;
}

function dbHeaders(extra = {}) {
  return {
    apikey: SUPABASE_SECRET_KEY,
    Authorization: `Bearer ${SUPABASE_SECRET_KEY}`,
    ...extra
  };
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, message: "Metode tidak diizinkan" });
  }
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SECRET_KEY) {
    return res.status(500).json({ ok: false, message: "Konfigurasi Supabase belum lengkap" });
  }

  try {
    if (!(await verifyAdmin(req))) {
      return res.status(403).json({ ok: false, message: "Akses Admin ditolak" });
    }

    // Batch kecil untuk menghindari timeout dari kolom Base64 yang sangat besar.
    const idsResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/products?select=id&image_url=like.data%3Aimage%2F%25&order=created_at.asc&limit=3`,
      { headers: dbHeaders() }
    );
    if (!idsResponse.ok) {
      const details = await idsResponse.text();
      console.error("Legacy image ID query failed:", details);
      return res.status(500).json({ ok: false, message: "Gagal membaca daftar gambar lama" });
    }

    const ids = await idsResponse.json();
    let migrated = 0;
    const failed = [];

    for (const row of ids) {
      try {
        const imageResponse = await fetch(
          `${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(row.id)}&select=image_url&limit=1`,
          { headers: dbHeaders() }
        );
        if (!imageResponse.ok) throw new Error("Gagal membaca gambar produk");
        const imageRows = await imageResponse.json();
        const dataUrl = imageRows[0]?.image_url || "";
        const match = /^data:(image\\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
        if (!match) continue;

        const mimeType = match[1].toLowerCase();
        const extension = mimeType.split("/")[1].replace("jpeg", "jpg");
        const bytes = Buffer.from(match[2], "base64");
        const objectPath = `studio/products/${row.id}.${extension}`;

        const upload = await fetch(
          `${SUPABASE_URL}/storage/v1/object/studio-assets/${objectPath.split("/").map(encodeURIComponent).join("/")}`,
          {
            method: "POST",
            headers: dbHeaders({
              "Content-Type": mimeType,
              "x-upsert": "true"
            }),
            body: bytes
          }
        );
        if (!upload.ok) throw new Error("Upload gambar ke Storage gagal: " + await upload.text());

        const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/studio-assets/${objectPath.split("/").map(encodeURIComponent).join("/")}`;
        const update = await fetch(
          `${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(row.id)}`,
          {
            method: "PATCH",
            headers: dbHeaders({
              "Content-Type": "application/json",
              Prefer: "return=minimal"
            }),
            body: JSON.stringify({ image_url: publicUrl })
          }
        );
        if (!update.ok) throw new Error("Gagal menyimpan URL gambar baru: " + await update.text());
        migrated += 1;
      } catch (error) {
        console.error("Product image migration failed:", row.id, error);
        failed.push({ id: row.id, message: error.message });
      }
    }

    const remainingResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/products?select=id&image_url=like.data%3Aimage%2F%25&limit=1`,
      { headers: dbHeaders() }
    );
    if (!remainingResponse.ok) throw new Error("Gagal memeriksa sisa gambar lama");
    const remaining = (await remainingResponse.json()).length > 0;

    return res.status(200).json({
      ok: failed.length === 0,
      migrated,
      remaining,
      failed
    });
  } catch (error) {
    console.error("Product image migration API:", error);
    return res.status(500).json({ ok: false, message: "Migrasi gambar gagal" });
  }
}
