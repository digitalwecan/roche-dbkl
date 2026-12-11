// Zajednički brojač „zelenih svetala“ za ledenu kocku.
// GET  /api/ice            → {"count": 123}
// POST /api/ice {"id":"…"} → {"count": 124}   (id = 32 hex znaka, jedan klik; ponovno slanje istog id-a se ne broji)
//
// Broj se čuva u Upstash Redis-u (Vercel Marketplace). Vercel sam ubacuje promenljive
// KV_REST_API_URL / KV_REST_API_TOKEN (ili UPSTASH_REDIS_REST_URL / _TOKEN).

const MAX = 50000;
const PER_MINUTE = 30; // zaštita od automatskog kliktanja: najviše 30 klikova u minuti sa jedne IP adrese

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

const KEY = "dzs:ice:count";

// Atomski: proveri limit po IP, zabeleži id (da se isti klik ne broji dvaput), uvećaj do MAX.
const CLICK = `
local ip = redis.call('INCR', KEYS[3])
if ip == 1 then redis.call('EXPIRE', KEYS[3], 60) end
local n = tonumber(redis.call('GET', KEYS[1]) or '0')
if ip > tonumber(ARGV[2]) then return {n, 1} end
if redis.call('SET', KEYS[2], '1', 'NX', 'EX', 86400) and n < tonumber(ARGV[1]) then
  n = redis.call('INCR', KEYS[1])
end
return {n, 0}`;

async function redis(command) {
  const r = await fetch(URL_, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
  });
  if (!r.ok) throw new Error(`redis ${r.status}`);
  return (await r.json()).result;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (!URL_ || !TOKEN) return res.status(503).json({ error: "Brojač nije podešen." });

  try {
    if (req.method === "GET") {
      const n = Number((await redis(["GET", KEY])) || 0);
      return res.status(200).json({ count: Math.min(n, MAX) });
    }

    if (req.method === "POST") {
      const id = req.body && req.body.id;
      if (typeof id !== "string" || !/^[0-9a-f]{32}$/.test(id)) return res.status(400).json({ error: "Neispravan zahtev." });

      const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "nepoznato";
      const [n, limited] = await redis(["EVAL", CLICK, "3", KEY, `dzs:ice:id:${id}`, `dzs:ice:ip:${ip}`, String(MAX), String(PER_MINUTE)]);
      if (limited) return res.status(429).json({ error: "Previše klikova, pokušajte ponovo za minut.", count: Number(n) });
      return res.status(200).json({ count: Math.min(Number(n), MAX) });
    }

    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Metod nije podržan." });
  } catch (e) {
    console.error(e);
    return res.status(503).json({ error: "Brojač trenutno nije dostupan." });
  }
}
