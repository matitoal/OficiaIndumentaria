// Línea de estado de Claude Code.
// Muestra: modelo · costo de la sesión · límite de 5 h · límite semanal.
// Lee el token OAuth local de Claude Code (nunca lo imprime) y consulta
// /api/oauth/usage como mucho una vez cada 90 s; el resto usa la caché.
const fs = require("fs");
const os = require("os");
const path = require("path");

const CACHE = path.join(__dirname, "usage-cache.json");
const TTL_MS = 90_000;

function leerCache() {
  try { return JSON.parse(fs.readFileSync(CACHE, "utf8")); } catch { return null; }
}

function escribirCache(d) {
  try { fs.writeFileSync(CACHE, JSON.stringify(d)); } catch { /* sin caché igual funciona */ }
}

function token() {
  try {
    const p = path.join(os.homedir(), ".claude", ".credentials.json");
    return JSON.parse(fs.readFileSync(p, "utf8"))?.claudeAiOauth?.accessToken;
  } catch { return null; }
}

async function usoNuevo() {
  const tok = token();
  if (!tok) return null;
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), 3000);
  try {
    const r = await fetch("https://api.anthropic.com/api/oauth/usage", {
      headers: {
        Authorization: "Bearer " + tok,
        "anthropic-version": "2023-06-01",
        "anthropic-beta": "oauth-2025-04-20",
      },
      signal: ac.signal,
    });
    if (!r.ok) return null;
    const j = await r.json();
    const sesion = (j.limits || []).find((l) => l.kind === "session");
    const semanal = (j.limits || []).find((l) => l.kind === "weekly_all");
    const datos = {
      ts: Date.now(),
      sesion: sesion ? { pct: sesion.percent, reset: sesion.resets_at } : null,
      semanal: semanal ? { pct: semanal.percent, reset: semanal.resets_at } : null,
    };
    escribirCache(datos);
    return datos;
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

function hora(iso, conDia) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d)) return "";
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  if (!conDia) return `${hh}:${mm}`;
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function tramo(nombre, d, conDia) {
  if (!d || typeof d.pct !== "number") return null;
  const libre = Math.max(0, Math.round(100 - d.pct));
  const alerta = libre <= 20 ? "⚠ " : "";
  return `${alerta}${nombre} ${libre}% libre ${hora(d.reset, conDia)}`.trim();
}

(async () => {
  let crudo = "";
  process.stdin.on("data", (c) => (crudo += c));
  process.stdin.on("end", async () => {
    let j = {};
    try { j = JSON.parse(crudo); } catch { /* json roto: seguimos */ }

    const modelo = j?.model?.display_name || j?.model?.id || "?";
    const partes = [modelo];

    const costo = j?.cost?.total_cost_usd;
    if (typeof costo === "number") partes.push("$" + costo.toFixed(2));

    // Preferido: Claude Code ya pasa los límites por stdin (sin red ni token).
    const rl = j?.rate_limits;
    const iso = (t) => (typeof t === "number" ? new Date(t * 1000).toISOString() : t);
    let cache = null;
    if (rl && (rl.five_hour || rl.seven_day)) {
      cache = {
        sesion: rl.five_hour ? { pct: rl.five_hour.used_percentage, reset: iso(rl.five_hour.resets_at) } : null,
        semanal: rl.seven_day ? { pct: rl.seven_day.used_percentage, reset: iso(rl.seven_day.resets_at) } : null,
      };
    } else {
      cache = leerCache();
    }
    if (!rl && (!cache || Date.now() - (cache.ts || 0) > TTL_MS)) {
      const nuevo = await usoNuevo();
      if (nuevo) cache = nuevo;
    }
    if (cache) {
      const a = tramo("5h", cache.sesion, false);
      const b = tramo("sem", cache.semanal, true);
      if (a) partes.push(a);
      if (b) partes.push(b);
    }

    process.stdout.write(partes.join("  ·  "));
  });
})();
