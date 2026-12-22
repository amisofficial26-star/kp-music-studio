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

    const response = await fetch(`${url}/rest/v1/products?select=id&limit=1`, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`
      }
    });

    if (!response.ok) {
      throw new Error(`Supabase merespons dengan status ${response.status}`);
    }

    return res.status(200).json({
      ok: true,
      message: "Backend berhasil terhubung ke Supabase"
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: "Koneksi Supabase gagal",
      detail: error.message
    });
  }
};
