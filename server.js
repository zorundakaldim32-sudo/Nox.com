\
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const Database = require("better-sqlite3");
const crypto = require("crypto");
const path = require("path");

const app = express();
const db = new Database("nox-visitors.sqlite");
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!ADMIN_PASSWORD) {
  console.error("Set ADMIN_PASSWORD before starting the server.");
  process.exit(1);
}

app.set("trust proxy", 1); // Configure correctly for your hosting provider.
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "public")));

db.exec(`
  CREATE TABLE IF NOT EXISTS visitors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    ip TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

// Retain visitor records for 30 days, then delete them automatically.
db.prepare("DELETE FROM visitors WHERE created_at < datetime('now', '-30 days')").run();

const visitLimiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 12, standardHeaders: true, legacyHeaders: false });
const adminLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false });

function safeEqual(a, b) {
  const aa = Buffer.from(String(a || ""));
  const bb = Buffer.from(String(b || ""));
  return aa.length === bb.length && crypto.timingSafeEqual(aa, bb);
}
function adminOnly(req, res, next) {
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!safeEqual(token, ADMIN_PASSWORD)) return res.status(401).json({ error: "Yetkisiz erişim." });
  next();
}

app.post("/api/visit", visitLimiter, (req, res) => {
  const name = String(req.body.name || "").trim().replace(/[<>]/g, "").slice(0, 40);
  if (name.length < 2) return res.status(400).json({ error: "Lütfen en az 2 karakterli bir isim gir." });
  if (req.body.ipConsent !== true) return res.status(400).json({ error: "IP kaydı için açık onay gerekiyor." });

  // IP is personal data. It is collected only after the visitor explicitly agrees.
  const forwarded = req.headers["x-forwarded-for"];
  const ip = (typeof forwarded === "string" ? forwarded.split(",")[0].trim() : req.socket.remoteAddress) || "unknown";
  db.prepare("INSERT INTO visitors (name, ip) VALUES (?, ?)").run(name, ip);
  res.json({ ok: true, message: "Ziyaretin kaydedildi." });
});

app.post("/api/admin/login", adminLimiter, (req, res) => {
  if (!safeEqual(req.body.password, ADMIN_PASSWORD)) return res.status(401).json({ error: "Şifre hatalı." });
  res.json({ token: ADMIN_PASSWORD });
});

app.get("/api/admin/visitors", adminOnly, (req, res) => {
  const rows = db.prepare("SELECT id, name, ip, created_at FROM visitors ORDER BY id DESC LIMIT 500").all();
  res.json(rows);
});

app.listen(PORT, () => console.log(`Nox site running at http://localhost:${PORT}`));
