module.exports = async (req, res) => {
  try {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;

    if (!url || !key) {
      return res.status(500).json({
        ok: false,
        message: "Konfigurasi Supabase belum lengkap"
      });
    }

    const response = await fetch(
      `${url}/rest/v1/products?select=id,name,slug,description,category,price,is_active&is_active=eq.true&order=created_at.desc`,
      {
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Supabase error: ${response.status}`);
    }

    const products = await response.json();

    return res.status(200).json({
      ok: true,
      total: products.length,
      products
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: "Gagal mengambil produk",
      detail: error.message
    });
  }
};
