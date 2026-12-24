
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private");
  const BIN_ID = process.env.JSONBIN_BIN_ID || "6b1f2b0275de94618d5854b1";
  const ACCESS_KEY = process.env.JSONBIN_ACCESS_KEY;
  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

  if (!ACCESS_KEY) {
    return res.status(500).json({
      ok: false,
      message: "JSONBin Access Key belum diatur"
    });
  }

  if (req.method !== "GET" && req.method !== "PUT") {
    res.setHeader("Allow", "GET, PUT");
    return res.status(405).json({
      ok: false,
      message: "Metode tidak diizinkan"
    });
  }

  try {
    // Backup dapat berisi data pelanggan; GET dan PUT hanya untuk Admin.
    if (req.method === "GET") {
      const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
      if (!token) {
        return res.status(401).json({ ok: false, message: "Silakan login terlebih dahulu" });
      }

      const authResponse = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${token}`
        }
      });
      if (!authResponse.ok) {
        return res.status(401).json({ ok: false, message: "Sesi login tidak valid" });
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
      const profiles = profileResponse.ok ? await profileResponse.json() : [];
      if (!profileResponse.ok || !profiles[0]?.is_admin) {
        return res.status(403).json({ ok: false, message: "Akun tidak memiliki akses admin" });
      }
    }

    // PUT hanya boleh dilakukan oleh Admin
    if (req.method === "PUT") {
      const token = (req.headers.authorization || "")
        .replace(/^Bearer\s+/i, "");

      if (!token) {
        return res.status(401).json({
          ok: false,
          message: "Silakan login terlebih dahulu"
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

      if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        return res.status(400).json({
          ok: false,
          message: "Data sinkronisasi tidak valid"
        });
      }
    }

    const url = `https://api.jsonbin.io/v3/b/${BIN_ID}${
      req.method === "GET" ? "/latest" : ""
    }`;

    const response = await fetch(url, {
      method: req.method,
      headers: {
        "X-Access-Key": ACCESS_KEY,
        ...(req.method === "PUT"
          ? { "Content-Type": "application/json" }
          : {})
      },
      ...(req.method === "PUT"
        ? { body: JSON.stringify(req.body) }
        : {})
    });

    const result = await response.text();

    res.status(response.status);
    res.setHeader("Content-Type", "application/json");
    return res.send(result);

  } catch (error) {
    console.error("JSONBin proxy error:", error);

    return res.status(500).json({
      ok: false,
      message: "Gagal menghubungi JSONBin"
    });
  }
}
