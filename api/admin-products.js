
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

const PRODUCT_FIELDS = [
  "name",
  "slug",
  "description",
  "category",
  "price",
  "file_path",
  "is_active",
  "subtitle",
  "discount_percent",
  "image_url",
  "youtube_preview_url",
  "stereo_price",
  "stereo_download_url",
  "multitrack_price",
  "multitrack_download_url"
];

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private");
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SECRET_KEY) {
    return res.status(500).json({
      ok: false,
      message: "Konfigurasi Supabase belum lengkap"
    });
  }

  const headers = {
    apikey: SUPABASE_SECRET_KEY,
    Authorization: `Bearer ${SUPABASE_SECRET_KEY}`,
    "Content-Type": "application/json"
  };

  try {
    // GET: katalog publik hanya menerima metadata dan harga.
    // Sesi admin tervalidasi boleh menerima URL unduhan untuk pengelolaan produk.
    if (req.method === "GET") {
      let isAdmin = false;
      const readToken = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");

      if (readToken) {
        try {
          const readAuth = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
            headers: {
              apikey: SUPABASE_ANON_KEY,
              Authorization: `Bearer ${readToken}`
            }
          });

          if (readAuth.ok) {
            const readUser = await readAuth.json();
            const profileResponse = await fetch(
              `${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(readUser.id)}&select=is_admin`,
              {
                headers: {
                  apikey: SUPABASE_ANON_KEY,
                  Authorization: `Bearer ${readToken}`
                }
              }
            );
            const profiles = profileResponse.ok ? await profileResponse.json() : [];
            isAdmin = profiles[0]?.is_admin === true;
          }
        } catch (authError) {
          console.error("Admin product read authorization failed:", authError);
        }
      }

      // Jangan tarik kolom image_url lama dari daftar sekaligus:
      // kolom ini berisi puluhan MB Base64 dan membuat PostgREST timeout.
      // URL gambar baru akan disimpan sebagai URL Supabase Storage.
      const publicFields = "id,name,slug,description,category,price,is_active,subtitle,discount_percent,youtube_preview_url,stereo_price,multitrack_price";
      const adminFields = "id,name,slug,description,category,price,file_path,is_active,created_at,updated_at,subtitle,discount_percent,image_url,youtube_preview_url,stereo_price,stereo_download_url,multitrack_price,multitrack_download_url";
      const select = isAdmin ? adminFields : publicFields;
      const activeFilter = "&is_active=eq.true";
      if (!readToken) {
        res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
      } else {
        res.setHeader("Cache-Control", "no-store, private");
      }
      const productUrl = `${SUPABASE_URL}/rest/v1/products?select=${select}${activeFilter}&order=created_at.desc`;
      const imageUrl = `${SUPABASE_URL}/rest/v1/products?select=id,image_url${activeFilter}&image_url=like.https%3A%2F%2F%25`;
      const requests = [fetch(productUrl, { headers })];
      // Ambil hanya URL gambar yang sudah di-hosting; jangan kirim Base64 lama ke browser.
      if (!isAdmin) requests.push(fetch(imageUrl, { headers }));
      const responses = await Promise.all(requests);
      const response = responses[0];
      const products = await response.json();
      let safeProducts = response.ok && Array.isArray(products) ? products : [];

      if (!isAdmin && response.ok && responses[1]?.ok) {
        const imageRows = await responses[1].json();
        const imageById = new Map(imageRows.map(row => [row.id, row.image_url]));
        safeProducts = safeProducts.map(product => ({
          ...product,
          image_url: imageById.get(product.id) || null
        }));
      }

      return res.status(response.ok ? 200 : 500).json({
        ok: response.ok,
        products: safeProducts,
        message: response.ok ? undefined : "Gagal membaca produk dari Supabase"
      });
    }

    // Semua metode selain GET wajib login Admin
    if (!["POST", "PATCH", "DELETE"].includes(req.method)) {
      return res.status(405).json({
        ok: false,
        message: "Metode tidak diizinkan"
      });
    }

    const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");

    if (!token) {
      return res.status(401).json({
        ok: false,
        message: "Silakan login terlebih dahulu"
      });
    }

    // Validasi sesi Supabase Auth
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

    // Periksa hak Admin
    
const profileResponse = await fetch(
  `${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}&select=is_admin`,
  {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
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


    // TAMBAH PRODUK
    if (req.method === "POST") {
      const payload = {};

      for (const field of PRODUCT_FIELDS) {
        if (req.body[field] !== undefined) {
          payload[field] = req.body[field];
        }
      }

      if (!payload.name) {
        return res.status(400).json({
          ok: false,
          message: "Nama produk wajib diisi"
        });
      }

      if (!payload.slug) {
        payload.slug = payload.name
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
      }

      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/products`,
        {
          method: "POST",
          headers: {
            ...headers,
            Prefer: "return=representation"
          },
          body: JSON.stringify(payload)
        }
      );

      const result = await response.json();

      return res.status(response.ok ? 201 : 500).json({
        ok: response.ok,
        product: result
      });
    }

    // EDIT PRODUK
    if (req.method === "PATCH") {
      const { id } = req.body || {};

      if (!id) {
        return res.status(400).json({
          ok: false,
          message: "ID produk wajib diisi"
        });
      }

      const payload = {};

      for (const field of PRODUCT_FIELDS) {
        if (req.body[field] !== undefined) {
          payload[field] = req.body[field];
        }
      }

      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(id)}`,
        {
          method: "PATCH",
          headers: {
            ...headers,
            Prefer: "return=representation"
          },
          body: JSON.stringify(payload)
        }
      );

      const result = await response.json();

      return res.status(response.ok ? 200 : 500).json({
        ok: response.ok,
        product: result
      });
    }

    // HAPUS PRODUK (SOFT DELETE)
    if (req.method === "DELETE") {
      const { id } = req.body || {};

      if (!id) {
        return res.status(400).json({
          ok: false,
          message: "ID produk wajib diisi"
        });
      }

      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(id)}`,
        {
          method: "PATCH",
          headers: {
            ...headers,
            Prefer: "return=representation"
          },
          body: JSON.stringify({
            is_active: false
          })
        }
      );

      const result = await response.json();

      return res.status(response.ok ? 200 : 500).json({
        ok: response.ok,
        product: result
      });
    }

  } catch (error) {
    console.error("Admin Products API Error:", error);

    return res.status(500).json({
      ok: false,
      message: "Terjadi kesalahan pada server"
    });
  }
}
