#!/usr/bin/env node
// Crea el video de un logo animado. Uso: ver SKILL.md
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const ANIMACIONES = ["franjas", "foco", "pixel", "rebote", "anillo"], FORMATOS = ["vertical", "horizontal", "cuadrado"];
const falla = (m) => { console.error(`\nNo se pudo crear el video. ${m}`); process.exit(1); };

let o;
try {
  const t = { type: "string" };
  o = parseArgs({ options: { animacion: t, nombre: t, imagen: t, frase: t, fondo: t, tinta: t, acento: t, letra: t, formato: t, conservar: { type: "boolean" } } }).values;
} catch (e) { falla(e.message); }

if (Number(process.versions.node.split(".")[0]) < 18) falla("Necesitas Node.js 18 o más nuevo. Bájalo de https://nodejs.org");
const animacion = (o.animacion ?? "").toLowerCase(), formato = (o.formato ?? "vertical").toLowerCase();
if (!ANIMACIONES.includes(animacion)) falla(`Escoge una animación con --animacion: ${ANIMACIONES.join(", ")}`);
if (formato !== "todos" && !FORMATOS.includes(formato)) falla(`El formato puede ser ${FORMATOS.join(", ")} o todos`);
if (!o.nombre?.trim() && !o.imagen) falla("Falta el nombre de la marca con --nombre, o su logo con --imagen");
const colores = { fondo: o.fondo ?? "#ffd659", tinta: o.tinta ?? "#14161e", acento: o.acento ?? "#ed2ba2" };
for (const [k, v] of Object.entries(colores)) if (!/^#[0-9a-f]{6}$/i.test(v)) falla(`El color de ${k} debe ser como #1a2b3c`);

const luz = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const [a, b] = [luz(colores.fondo), luz(colores.tinta)].sort((x, y) => y - x);
if ((a + 0.05) / (b + 0.05) < 2.5) console.warn("Aviso: el fondo y la letra se parecen mucho y el logo se va a leer mal.");

// copia de trabajo en la carpeta de la persona
const plantilla = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "plantilla");
const sitio = path.resolve("logo-reveal"), publico = path.join(sitio, "public");
if (fs.existsSync(sitio) && !fs.existsSync(path.join(sitio, "logo.json"))) falla(`Ya hay una carpeta ${sitio} con otras cosas. Corre el script desde otra carpeta`);
fs.cpSync(plantilla, sitio, { recursive: true, filter: (f) => !f.includes("node_modules") && !(o.conservar && fs.existsSync(path.join(sitio, "src")) && path.relative(plantilla, f).startsWith("src")) });

const datos = { texto: o.nombre?.trim() || "Logo", frase: o.frase?.trim() ?? "", ...colores, fuente: "logo.ttf", fuenteFrase: "frase.ttf" };
if (o.imagen) {
  const f = path.resolve(o.imagen), ext = path.extname(f).toLowerCase();
  if (!fs.existsSync(f)) falla(`No encuentro la imagen ${f}`);
  if (![".png", ".svg", ".webp"].includes(ext)) falla("El logo debe ser PNG, SVG o WEBP con fondo transparente");
  datos.imagen = `marca${ext}`;
  fs.copyFileSync(f, path.join(publico, datos.imagen));
}
if (o.letra) {
  const archivo = `letra-${o.letra.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ttf`, destino = path.join(publico, archivo);
  try {
    if (!fs.existsSync(destino)) {
      let css = "";
      // la más gruesa que tenga esa letra
      for (const peso of [":wght@800", ":wght@700", ""]) {
        const r = await fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(o.letra).replace(/%20/g, "+")}${peso}`, { headers: { "User-Agent": "curl/8" } });
        if (r.ok) { css = await r.text(); break; }
      }
      const url = css.match(/https:\/\/fonts\.gstatic\.com\/[^)]+\.ttf/)?.[0];
      if (!url) throw new Error("no está en Google Fonts");
      const r = await fetch(url);
      if (!r.ok) throw new Error("no se pudo bajar");
      fs.writeFileSync(destino, Buffer.from(await r.arrayBuffer()));
    }
    datos.fuente = archivo;
  } catch (e) { console.warn(`Aviso: la letra ${o.letra} ${e.message}. Uso la que trae la skill.`); }
}
fs.writeFileSync(path.join(sitio, "logo.json"), JSON.stringify(datos, null, 2) + "\n");

const cli = path.join(sitio, "node_modules", "@remotion", "cli", "remotion-cli.js");
if (!fs.existsSync(cli)) {
  console.log("Primera vez: instalando lo necesario. Tarda unos minutos.");
  const r = spawnSync("npm install --no-audit --no-fund --loglevel=error", { cwd: sitio, stdio: "inherit", shell: true });
  if (r.status !== 0) falla("La instalación no terminó. Revisa tu conexión y vuelve a intentar");
}
const slug = (o.nombre?.trim() || path.parse(o.imagen).name).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "logo";
const listos = [];
for (const f of formato === "todos" ? FORMATOS : [formato]) {
  const salida = path.join(sitio, "videos", `${slug}-${animacion}-${f}.mp4`);
  console.log(`Creando ${animacion} en ${f}...`);
  const r = spawnSync(process.execPath, [cli, "render", "src/index.tsx", `${animacion}-${f}`, salida, "--crf=16", "--log=error"], { cwd: sitio, stdio: "inherit" });
  if (r.status !== 0 || !fs.existsSync(salida)) falla("El error de arriba dice qué pasó");
  listos.push(salida);
}
console.log(`\nListo:\n${listos.join("\n")}`);
