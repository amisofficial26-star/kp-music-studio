
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;
const RESEND_API_KEY = process.env.RESEND_API_KEY;

const ADMIN_EMAIL =
  process.env.ADMIN_NOTIFICATION_EMAIL || "amisofficial26@gmail.com";

const STEREO_VARIANT = "Stereo WAV (Click Left / Track Right)";
const MULTITRACK_VARIANT = "Multitrack Stems WAV (Separated Tracks)";

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function createOrderNumber() {
  return "ORD-" + Date.now().toString(36).toUpperCase() +
    Math.random().toString(36).slice(2, 6).toUpperCase();
}

async function supabaseRequest(path, options = {}) {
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

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      ok: false,
      message: "Metode tidak diizinkan"
    });
  }

  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY || !RESEND_API_KEY) {
    return res.status(500).json({
      ok: false,
      message: "Konfigurasi server belum lengkap"
    });
  }

  try {
    const body = req.body || {};
    const buyerName = String(body.buyerName || "").trim();
    const buyerWa = String(body.buyerWa || "").trim();
    const method = String(body.method || "").trim();
    const items = body.items;

    if (
      buyerName.length < 2 ||
      buyerName.length > 100 ||
      buyerWa.length < 5 ||
      buyerWa.length > 30 ||
      method.length < 2 ||
      method.length > 60 ||
      !Array.isArray(items) ||
      items.length < 1 ||
      items.length > 20
    ) {
      return res.status(400).json({
        ok: false,
        message: "Data pesanan tidak lengkap atau tidak valid"
      });
    }

    let verifiedItems = [];
    let calculatedTotal = 0;

    for (const item of items) {
      const productId = String(item.productId || "");
      const variantName = String(item.variantName || "");

      if (
        !/^[0-9a-f-]{36}$/i.test(productId) ||
        !variantName ||
        variantName.length > 120
      ) {
        return res.status(400).json({
          ok: false,
          message: "Data produk tidak valid"
        });
      }

      const productResponse = await supabaseRequest(
        `products?id=eq.${encodeURIComponent(productId)}&is_active=eq.true&select=id,name,category,price,discount_percent,stereo_price,multitrack_price`
      );

      if (!productResponse.ok) {
        throw new Error("Gagal memeriksa data produk");
      }

      const products = await productResponse.json();
      const product = products[0];

      if (!product) {
        return res.status(400).json({
          ok: false,
          message: "Produk tidak ditemukan atau sudah tidak aktif"
        });
      }

      let basePrice;

      if (product.category === "sequencer") {
        if (variantName === STEREO_VARIANT) {
          basePrice = product.stereo_price ?? product.price;
        } else if (variantName === MULTITRACK_VARIANT) {
          basePrice = product.multitrack_price;
        } else {
          return res.status(400).json({
            ok: false,
            message: "Varian sequencer tidak valid"
          });
        }
      } else {
       if (variantName !== "Standard License / Preset") {
  return res.status(400).json({
    ok: false,
    message: "Varian produk tidak valid"
  });
}
basePrice = product.price;
}
      const price = Number(basePrice);
      const discount = Number(product.discount_percent || 0);

      if (
        !Number.isFinite(price) ||
        price <= 0 ||
        !Number.isFinite(discount) ||
        discount < 0 ||
        discount > 100
      ) {
        return res.status(400).json({
          ok: false,
          message: "Harga produk belum valid di database"
        });
      }

      const finalPrice = Math.round(price * (1 - discount / 100));

      calculatedTotal += finalPrice;

      verifiedItems.push({
        title: product.name,
        variantName,
        price: finalPrice
      });
    }

    if (calculatedTotal <= 0) {
      return res.status(400).json({
        ok: false,
        message: "Total pembayaran tidak valid"
      });
    }

    const orderNumber = createOrderNumber();
    const productSummary = verifiedItems
      .map(item => `${item.title} - ${item.variantName}`)
      .join("; ");

    const insertResponse = await supabaseRequest("orders", {
      method: "POST",
      headers: {
        Prefer: "return=representation"
      },
      body: JSON.stringify({
        order_number: orderNumber,
        customer_name: buyerName,
        customer_email: null,
        customer_whatsapp: buyerWa,
        product_name: productSummary,
        amount: calculatedTotal,
        payment_status: "Menunggu Verifikasi Admin",
        payment_reference: method
      })
    });

    if (!insertResponse.ok) {
      const errorText = await insertResponse.text();
      console.error("Supabase order error:", errorText);
      throw new Error("Pesanan gagal disimpan ke database");
    }

    const emailItems = verifiedItems.map(item =>
      `<li>${escapeHtml(item.title)} — ${escapeHtml(item.variantName)}: Rp ${item.price.toLocaleString("id-ID")}</li>`
    ).join("");

    let emailSent = false;

    try {
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: "KP MUSIC STUDIO <onboarding@resend.dev>",
          to: [ADMIN_EMAIL],
          subject: `[KP MUSIC STUDIO] Konfirmasi Pembayaran - ${orderNumber}`,
          html: `
            <h2>Konfirmasi Pembayaran Baru</h2>
            <p>Pembeli menyatakan sudah melakukan pembayaran.</p>
            <p><b>Kode Pesanan:</b> ${escapeHtml(orderNumber)}</p>
            <p><b>Nama Pembeli:</b> ${escapeHtml(buyerName)}</p>
            <p><b>WhatsApp:</b> ${escapeHtml(buyerWa)}</p>
            <p><b>Metode Pembayaran:</b> ${escapeHtml(method)}</p>
            <p><b>Daftar Produk:</b></p>
            <ul>${emailItems}</ul>
            <p><b>Total:</b> Rp ${calculatedTotal.toLocaleString("id-ID")}</p>
            <p><b>Status:</b> Menunggu Verifikasi Admin</p>
            <hr>
            <p>Silakan periksa pembayaran melalui Dashboard Admin.</p>
          `
        })
      });

      const emailResult = await emailResponse.json();

      if (!emailResponse.ok) {
        console.error("Resend error:", emailResult);
      } else {
        emailSent = true;
      }
    } catch (emailError) {
      console.error("Email error:", emailError);
    }

    return res.status(200).json({
      ok: true,
      orderCode: orderNumber,
      total: calculatedTotal,
      emailSent,
      message: emailSent
        ? "Pesanan tersimpan dan email terkirim"
        : "Pesanan tersimpan, tetapi email belum terkirim"
    });

  } catch (error) {
    console.error("Order notification error:", error);

    return res.status(500).json({
      ok: false,
      message: error.message || "Terjadi kesalahan pada server"
    });
  }
}
