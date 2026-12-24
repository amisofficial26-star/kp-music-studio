
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

function migrateLegacyBrandValues(value) {
  if (typeof value === "string") {
    return value
      .replace(/SENAVORA MUSICWORKS/gi, "KP MUSIC STUDIO")
      .replace(/SENAVORA/gi, "KP MUSIC STUDIO");
  }
  if (Array.isArray(value)) return value.map(migrateLegacyBrandValues);
  if (value && typeof value === "object") {
    const output = {};
    for (const [key, item] of Object.entries(value)) {
      output[key] = migrateLegacyBrandValues(item);
    }
    return output;
  }
  return value;
}

function stripPrivateFields(value, includePrivateRecords = false) {
  const output = JSON.parse(JSON.stringify(value));
  if (!includePrivateRecords) {
    delete output.orders;
    delete output.productOrders;
    delete output.bookings;
    delete output.customers;
  }
  if (output.settings) {
    delete output.settings.adminPassHash;
    delete output.settings.adminPasscode;
    delete output.settings.jsonBinKey;
    delete output.settings.jsonBinId;
  }
  return output;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private");
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SECRET_KEY) {
    return res.status(500).json({
      ok: false,
      message: "Konfigurasi Supabase belum lengkap"
    });
  }

  const dbHeaders = {
    apikey: SUPABASE_SECRET_KEY,
    Authorization: `Bearer ${SUPABASE_SECRET_KEY}`,
    "Content-Type": "application/json"
  };

  try {
    if (req.method === "GET") {
      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/studio_settings?setting_key=eq.main&select=setting_value&limit=1`,
        { headers: dbHeaders }
      );

      const rows = await response.json();

      if (!response.ok) {
        return res.status(500).json({
          ok: false,
          message: "Gagal membaca pengaturan studio"
        });
      }

      // Pulihkan satu kali dari JSONBin hanya jika tabel Supabase masih kosong.
      let savedSettings = rows[0]?.setting_value || null;

      if (!savedSettings && process.env.JSONBIN_ACCESS_KEY) {
        const binId = process.env.JSONBIN_BIN_ID || "6b1f2b0275de94618d5854b1";
        const backupResponse = await fetch(
          `https://api.jsonbin.io/v3/b/${binId}/latest`,
          { headers: { "X-Access-Key": process.env.JSONBIN_ACCESS_KEY } }
        );

        if (backupResponse.ok) {
          const backupJson = await backupResponse.json();
          const backupRecord = backupJson?.record;

          if (backupRecord && typeof backupRecord === "object" && !Array.isArray(backupRecord)) {
            const restored = JSON.parse(JSON.stringify(backupRecord));
            if (restored.settings) {
              delete restored.settings.adminPassHash;
              delete restored.settings.adminPasscode;
              delete restored.settings.jsonBinKey;
              delete restored.settings.jsonBinId;
            }

            const restoreResponse = await fetch(
              `${SUPABASE_URL}/rest/v1/studio_settings?on_conflict=setting_key`,
              {
                method: "POST",
                headers: {
                  ...dbHeaders,
                  Prefer: "resolution=ignore-duplicates,return=representation"
                },
                body: JSON.stringify({
                  setting_key: "main",
                  setting_value: restored,
                  updated_at: new Date().toISOString()
                })
              }
            );

            if (restoreResponse.ok) {
              const restoredRows = await restoreResponse.json();
              savedSettings = restoredRows[0]?.setting_value || restored;
            } else {
              console.error("JSONBin recovery save failed:", await restoreResponse.text());
              savedSettings = restored;
            }
          }
        } else {
          console.error("JSONBin recovery read failed:", backupResponse.status);
        }
      }

      // Jika URL logo/QRIS hilang dari backup, cari aset lama di Supabase Storage.
      if (savedSettings && typeof savedSettings === "object") {
        savedSettings = migrateLegacyBrandValues(savedSettings);
        savedSettings.settings = savedSettings.settings || {};
        if (!savedSettings.settings.logoUrl || !savedSettings.settings.qrisImageUrl) {
          try {
            const storageResponse = await fetch(
              `${SUPABASE_URL}/storage/v1/object/list/studio-assets`,
              {
                method: "POST",
                headers: {
                  ...dbHeaders,
                  "Content-Type": "application/json"
                },
                body: JSON.stringify({
                  prefix: "studio",
                  limit: 100,
                  offset: 0,
                  sortBy: { column: "created_at", order: "desc" }
                })
              }
            );
            if (storageResponse.ok) {
              const assets = await storageResponse.json();
              const logo = assets.find(item => /(^|\/)logo-/i.test(item.name || ""));
              const qris = assets.find(item => /(^|\/)qris-/i.test(item.name || ""));
              const assetPath = item => {
                const name = String(item?.name || "");
                return name.startsWith("studio/") ? name : `studio/${name}`;
              };
              if (!savedSettings.settings.logoUrl && logo) {
                savedSettings.settings.logoUrl =
                  `${SUPABASE_URL}/storage/v1/object/public/studio-assets/${assetPath(logo).split("/").map(encodeURIComponent).join("/")}`;
              }
              if (!savedSettings.settings.qrisImageUrl && qris) {
                savedSettings.settings.qrisImageUrl =
                  `${SUPABASE_URL}/storage/v1/object/public/studio-assets/${assetPath(qris).split("/").map(encodeURIComponent).join("/")}`;
              }
            } else {
              console.error("Storage asset recovery failed:", storageResponse.status);
            }
          } catch (storageError) {
            console.error("Storage asset recovery error:", storageError);
          }
        }
      }

      // Hanya sesi admin tervalidasi yang boleh menerima riwayat pesanan/booking.
      let isAdminRequest = false;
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
            const readProfile = await fetch(
              `${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(readUser.id)}&select=is_admin`,
              {
                headers: {
                  apikey: SUPABASE_ANON_KEY,
                  Authorization: `Bearer ${readToken}`
                }
              }
            );
            const readProfiles = readProfile.ok ? await readProfile.json() : [];
            isAdminRequest = readProfiles[0]?.is_admin === true;
          }
        } catch (readAuthError) {
          console.error("Optional admin read authorization failed:", readAuthError);
        }
      }

      const responseSettings = savedSettings && typeof savedSettings === "object"
        ? stripPrivateFields(savedSettings, isAdminRequest)
        : null;

      return res.status(200).json({
        ok: true,
        settings: responseSettings
      });
    }

    if (req.method !== "PUT") {
      res.setHeader("Allow", "GET, PUT");
      return res.status(405).json({
        ok: false,
        message: "Metode tidak diizinkan"
      });
    }

    const token = (req.headers.authorization || "")
      .replace(/^Bearer\s+/i, "");

    if (!token) {
      return res.status(401).json({
        ok: false,
        message: "Admin harus login"
      });
    }

    const authResponse = await fetch(
      `${SUPABASE_URL}/auth/v1/user`,
      {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (!authResponse.ok) {
      return res.status(401).json({
        ok: false,
        message: "Sesi login tidak valid"
      });
    }

    const user = await authResponse.json();

    const profileResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}&select=is_admin`,
      {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${token}`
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

    const payload = req.body;

    if (
      !payload ||
      typeof payload !== "object" ||
      Array.isArray(payload)
    ) {
      return res.status(400).json({
        ok: false,
        message: "Format pengaturan tidak valid"
      });
    }

    // Ambil nilai lama dahulu agar backup booking/pesanan yang tidak dikirim
    // oleh browser tidak terhapus ketika pengaturan umum disimpan.
    const existingResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/studio_settings?setting_key=eq.main&select=setting_value&limit=1`,
      { headers: dbHeaders }
    );
    if (!existingResponse.ok) {
      return res.status(500).json({
        ok: false,
        message: "Gagal membaca data lama sebelum menyimpan"
      });
    }
    const existingRows = await existingResponse.json();
    const existing = existingRows[0]?.setting_value || {};
    const migratedPayload = migrateLegacyBrandValues(payload);
    const mergedPayload = {
      ...existing,
      ...migratedPayload,
      settings: {
        ...(existing.settings || {}),
        ...(migratedPayload.settings || {})
      }
    };

    // Gabungkan rekaman berdasarkan ID/kode supaya penyimpanan pengaturan
    // dari perangkat baru tidak menghapus booking/pesanan yang sudah ada.
    for (const key of ["orders", "productOrders", "bookings", "customers"]) {
      const oldItems = Array.isArray(existing[key]) ? existing[key] : [];
      const newItems = Array.isArray(migratedPayload[key]) ? migratedPayload[key] : [];
      if (payload[key] === undefined) {
        if (oldItems.length) mergedPayload[key] = oldItems;
        continue;
      }
      const mergedItems = new Map();
      for (const item of oldItems) {
        const id = item?.id || item?.code || item?.order_number || JSON.stringify(item);
        mergedItems.set(String(id), item);
      }
      for (const item of newItems) {
        const id = item?.id || item?.code || item?.order_number || JSON.stringify(item);
        mergedItems.set(String(id), { ...(mergedItems.get(String(id)) || {}), ...item });
      }
      mergedPayload[key] = Array.from(mergedItems.values());
    }
    if (mergedPayload.settings) {
      delete mergedPayload.settings.adminPassHash;
      delete mergedPayload.settings.adminPasscode;
      delete mergedPayload.settings.jsonBinKey;
      delete mergedPayload.settings.jsonBinId;
    }

    const saveResponse = await fetch(
      `${SUPABASE_URL}/rest/v1/studio_settings?on_conflict=setting_key`,
      {
        method: "POST",
        headers: {
          ...dbHeaders,
          Prefer: "resolution=merge-duplicates,return=representation"
        },
        body: JSON.stringify({
          setting_key: "main",
          setting_value: mergedPayload,
          updated_at: new Date().toISOString()
        })
      }
    );

    const result = await saveResponse.json();

    if (!saveResponse.ok) {
      console.error("Supabase settings error:", result);
      return res.status(500).json({
        ok: false,
        message: "Gagal menyimpan pengaturan ke Supabase"
      });
    }

    return res.status(200).json({
      ok: true,
      message: "Pengaturan berhasil disimpan",
      settings: stripPrivateFields(result[0]?.setting_value || mergedPayload)
    });

  } catch (error) {
    console.error("Admin Settings API Error:", error);

    return res.status(500).json({
      ok: false,
      message: "Terjadi kesalahan pada server"
    });
  }
}
