module.exports = async (req, res) => {
  try {
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    if (!url || !key) return res.status(500).json({ ok: false, message: 'Konfigurasi Supabase belum lengkap' });

    const headers = { apikey: key, Authorization: `Bearer ${key}` };
    const base = `${url}/rest/v1/products?is_active=eq.true`;
    const [productResponse, imageResponse] = await Promise.all([
      fetch(`${base}&select=id,name,slug,description,category,price,is_active,subtitle,discount_percent,youtube_preview_url,stereo_price,multitrack_price&order=created_at.desc`, { headers }),
      fetch(`${base}&select=id,image_url&image_url=like.https%3A%2F%2F%25`, { headers })
    ]);
    if (!productResponse.ok) throw new Error(`Supabase error: ${productResponse.status}`);
    const products = await productResponse.json();
    const images = imageResponse.ok ? await imageResponse.json() : [];
    const imageById = new Map(images.map(row => [row.id, row.image_url]));
    const safeProducts = products.map(product => ({ ...product, image_url: imageById.get(product.id) || null }));
    return res.status(200).json({ ok: true, total: safeProducts.length, products: safeProducts });
  } catch (error) {
    return res.status(500).json({ ok: false, message: 'Gagal mengambil produk', detail: error.message });
  }
};