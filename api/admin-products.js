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

    const headers = {
      apikey: SUPABASE_SECRET_KEY,
      Authorization: `Bearer ${SUPABASE_SECRET_KEY}`,
      "Content-Type": "application/json"
    };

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

    if (req.method === "GET") {
      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/products?select=*&order=created_at.desc`,
        { headers }
      );

      const products = await response.json();

      return res.status(response.ok ? 200 : 500).json({
        ok: response.ok,
        products
      });
    }

    if (req.method === "POST") {
      const data = req.body || {};

      if (!data.name || data.price === undefined || data.price === null) {
        return res.status(400).json({
          ok: false,
          message: "Nama produk dan harga wajib diisi"
        });
      }

      const product = {};

      for (const field of PRODUCT_FIELDS) {
        if (data[field] !== undefined) product[field] = data[field];
      }

      if (!product.slug) {
        product.slug = String(product.name)
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
      }

      const response = await fetch(`${SUPABASE_URL}/rest/v1/products`, {
        method: "POST",
        headers: { ...headers, Prefer: "return=representation" },
        body: JSON.stringify(product)
      });

      const result = await response.json();

      return res.status(response.ok ? 201 : 400).json({
        ok: response.ok,
        product: result
      });
    }

    if (req.method === "PATCH" || req.method === "DELETE") {
      const data = req.body || {};

      if (!data.id) {
        return res.status(400).json({
          ok: false,
          message: "ID produk wajib diisi"
        });
      }

      const product = req.method === "DELETE"
        ? { is_active: false }
        : Object.fromEntries(
            PRODUCT_FIELDS
              .filter(field => data[field] !== undefined)
              .map(field => [field, data[field]])
          );

      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(data.id)}`,
        {
          method: "PATCH",
          headers: { ...headers, Prefer: "return=representation" },
          body: JSON.stringify(product)
        }
      );

      const result = await response.json();

      return res.status(response.ok ? 200 : 400).json({
        ok: response.ok,
        products: result
      });
    }

    res.setHeader("Allow", "GET, POST, PATCH, DELETE");

    return res.status(405).json({
      ok: false,
      message: "Metode tidak diizinkan"
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: "Terjadi kesalahan pada server"
    });
  }
}
