const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

const PRODUCT_FIELDS = [
  "name", "slug", "description", "category", "price",
  "file_path", "is_active", "subtitle", "discount_percent",
  "image_url", "youtube_preview_url", "stereo_price",
  "stereo_download_url", "multitrack_price",
  "multitrack_download_url"
];

export default async function handler(req, res) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SECRET_KEY) {
    return res.status(500).json({
      ok: false,
      message: "Konfigurasi Supabase belum lengkap"
    });
  }

    const headers = {
    apikey: SUPABASE_SECRET_KEY,
    "Content-Type": "application/json"
  };

  if (req.method === "GET") {
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/products?select=*&is_active=eq.true&order=created_at.desc`,
    { headers }
  );

  const products = await response.json();

  return res.status(response.ok ? 200 : 500).json({
    ok: response.ok,
    products
  });
}

  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");

  if (!token) {
    return res.status(401).json({
      ok: false,
      message: "Silakan login terlebih dahulu"
    });
  }

  try {
    const authResponse = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${token}`
      }
    });

    if (!authResponse.ok) {
      return res.status(401).json({
        ok: false,
        message: "Sesi login tidak valid"
      });
    }

    const user = await authResponse.json();

    const profileResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}&select=is_admin`,
      { headers }
    );

    const profiles = await profileResponse.json();

    if (!profileResponse.ok || !profiles[0]?.is_admin) {
      return res.status(403).json({
        ok: false,
        message: "Akun tidak memiliki akses admin"
      });
    }
   
