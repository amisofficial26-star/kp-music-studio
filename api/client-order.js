
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

async function dbRequest(path) {
  return fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    headers: {
      apikey: SUPABASE_SECRET_KEY,
      Authorization: `Bearer ${SUPABASE_SECRET_KEY}`,
      "Content-Type": "application/json"
    }
  });
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private");
  if (req.method !== "GET") {
    return res.status(405).json({
      ok: false,
      message: "Metode tidak diizinkan"
    });
  }

  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
    return res.status(500).json({
      ok: false,
      message: "Konfigurasi Supabase belum lengkap"
    });
  }

  try {
    const code = String(req.query?.code || "")
      .trim()
      .toUpperCase();

    if (!/^ORD-[A-Z0-9]{6,30}$/.test(code)) {
      return res.status(400).json({
        ok: false,
        message: "Kode pesanan tidak valid"
      });
    }

    const orderQuery = new URLSearchParams({
      select: "order_number,customer_name,customer_whatsapp,product_name,order_items,amount,payment_status,payment_reference,created_at",
      order_number: `eq.${code}`,
      limit: "1"
    });

    const orderResponse = await dbRequest(
      `orders?${orderQuery.toString()}`
    );

    const orderData = await orderResponse.json();

    if (!orderResponse.ok) {
      console.error("Client order lookup:", orderData);

      return res.status(500).json({
        ok: false,
        message: "Gagal membaca pesanan dari database"
      });
    }

    if (!orderData.length) {
      return res.status(404).json({
        ok: false,
        message: "Kode pesanan tidak ditemukan"
      });
    }

    const order = orderData[0];
    const approved =
      order.payment_status === "Lunas & Terverifikasi";

    const items = Array.isArray(order.order_items)
      ? order.order_items
      : [];

    const productIds = [
      ...new Set(
        items
          .map(item => String(item.productId || ""))
          .filter(id => /^[0-9a-f-]{36}$/i.test(id))
      )
    ];

    let products = [];

    if (productIds.length) {
      const productQuery = new URLSearchParams({
        select: "id,name,category,file_path,stereo_download_url,multitrack_download_url",
        id: `in.(${productIds.join(",")})`
      });

      const productResponse = await dbRequest(
        `products?${productQuery.toString()}`
      );

      const productData = await productResponse.json();

      if (!productResponse.ok) {
        console.error("Client product lookup:", productData);

        return res.status(500).json({
          ok: false,
          message: "Gagal membaca file produk"
        });
      }

      products = productData;
    }

    const verifiedItems = items.map(item => {
      const product = products.find(
        p => p.id === item.productId
      );

      let driveUrl = "";

      if (approved && product) {
        if (
          item.variantName ===
          "Multitrack Stems WAV (Separated Tracks)"
        ) {
          driveUrl = product.multitrack_download_url || "";
        } else if (
          item.variantName ===
          "Stereo WAV (Click Left / Track Right)"
        ) {
          driveUrl =
            product.stereo_download_url ||
            product.file_path ||
            "";
        } else {
          driveUrl = product.file_path || "";
        }
      }

      return {
        title: item.title || product?.name || "Produk",
        variantName: item.variantName || "",
        price: Number(item.price || 0),
        driveUrl
      };
    });

    return res.status(200).json({
      ok: true,
      order: {
        code: order.order_number,
        buyerName: order.customer_name || "",
        buyerWa: order.customer_whatsapp || "",
        total: Number(order.amount || 0),
        method: order.payment_reference || "",
        status: order.payment_status || "",
        approved,
        items: verifiedItems,
        createdAt: order.created_at
      }
    });

  } catch (error) {
    console.error("Client order API:", error);

    return res.status(500).json({
      ok: false,
      message: "Terjadi kesalahan saat memeriksa pesanan"
    });
  }
}
