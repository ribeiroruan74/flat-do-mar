#!/usr/bin/env node
/**
 * Importa a tábua de marés oficial (Marinha do Brasil) para o guia.
 *
 * Uso:
 *   node scripts/importar-mares.mjs caminho/para/suape-2027.csv [mais.csv ...]
 *
 * Formato do CSV (uma linha por preamar/baixa-mar, copiada da tábua oficial):
 *   data,hora,altura
 *   2027-01-01,03:12,0.2
 *   2027-01-01,09:25,2.3
 *
 * - data: AAAA-MM-DD   - hora: HH:MM (hora legal de Pernambuco, como na tábua)
 * - altura: metros, com ponto ou vírgula decimal
 *
 * O script valida, ordena, remove duplicatas e grava public/data/mares/suape.json,
 * mantendo os anos já importados. Nada é interpolado nem inventado aqui:
 * o gráfico do site só desenha a curva ENTRE extremos oficiais.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const out = resolve(process.cwd(), "public/data/mares/suape.json");
const files = process.argv.slice(2);
if (!files.length) {
  console.error("Informe ao menos um CSV. Ex.: node scripts/importar-mares.mjs suape-2027.csv");
  process.exit(1);
}

const db = JSON.parse(readFileSync(out, "utf8"));
const map = new Map(db.extremos.map((e) => [e.t, e]));
let added = 0;

for (const f of files) {
  const lines = readFileSync(f, "utf8").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  lines.forEach((line, i) => {
    if (i === 0 && /data/i.test(line)) return;
    // Aceita ";" ou tab como separador; com "," aceita também vírgula decimal (ex.: 2026-12-09,03:12,2,3)
    const parts = line.split(/[;\t]/).length >= 3 ? line.split(/[;\t]/) : line.split(",");
    const [d, h, ...rest] = parts.map((s) => s.trim());
    const a = rest.join(".");
    const alt = Number(String(a).replace(",", "."));
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || !/^\d{2}:\d{2}$/.test(h) || !Number.isFinite(alt) || alt < -1 || alt > 4) {
      throw new Error(`${f}:${i + 1}: linha inválida → "${line}"`);
    }
    const t = `${d}T${h}`;
    map.set(t, { t, h: Math.round(alt * 100) / 100 });
    added++;
  });
}

const extremos = [...map.values()].sort((a, b) => a.t.localeCompare(b.t));
// Checagem: extremos devem alternar alta/baixa
for (let i = 2; i < extremos.length; i++) {
  const [a, b, c] = [extremos[i - 2].h, extremos[i - 1].h, extremos[i].h];
  if ((b - a) * (c - b) > 0) console.warn(`Aviso: ${extremos[i - 1].t} não alterna alta/baixa — confira a transcrição.`);
}
db.extremos = extremos;
db.anos = [...new Set(extremos.map((e) => Number(e.t.slice(0, 4))))];
db.atualizadoEm = new Date().toISOString().slice(0, 10);
writeFileSync(out, JSON.stringify(db, null, 1) + "\n");
console.log(`OK: ${added} linhas lidas, ${extremos.length} extremos no total (${db.anos.join(", ")}).`);
