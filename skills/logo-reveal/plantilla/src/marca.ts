import { staticFile } from "remotion";
import { Datos, Letra, Marca } from "./comun";

export const cargaLetra = async (archivo: string) => {
  const f = await new FontFace(archivo, `url("${staticFile(archivo)}")`).load();
  (document.fonts as any).add(f);
};

const deTexto = (d: Datos): Marca => {
  const c = document.createElement("canvas").getContext("2d")!, esp = d.espacio ?? 0, fuente = `100px "${d.fuente}"`;
  c.font = fuente;
  const cs = Array.from(d.texto.trim() || "Logo");
  let sube = 0, baja = 0;
  const pos = cs.map((ch, i) => {
    const l = c.measureText(ch), hasta = c.measureText(cs.slice(0, i + 1).join("")).width - l.width + i * esp;
    sube = Math.max(sube, l.actualBoundingBoxAscent); baja = Math.max(baja, l.actualBoundingBoxDescent);
    return { ch, o: hasta, a: hasta - l.actualBoundingBoxLeft, b: hasta + l.actualBoundingBoxRight };
  });
  const izq = Math.min(...pos.map((p) => p.a)), w = Math.max(...pos.map((p) => p.b)) - izq;
  const vivas = pos.filter((p) => p.ch.trim());
  const letras: Letra[] = vivas.map((p) => ({ x: p.a - izq, w: p.b - p.a, cx: (p.a + p.b) / 2 - izq }));
  const pintaLetra: Marca["pintaLetra"] = (x, i, color) => { x.font = fuente; x.textBaseline = "alphabetic"; x.textAlign = "left"; x.fillStyle = color; x.fillText(vivas[i].ch, vivas[i].o - izq, sube); };
  return { w, h: sube + baja, base: sube, letras, pintaLetra, pinta: (x, color) => vivas.forEach((_, i) => pintaLetra(x, i, color)) };
};

const deImagen = async (archivo: string): Promise<Marca> => {
  const im = new Image();
  im.src = staticFile(archivo);
  await im.decode();
  const W = im.naturalWidth || 1000, H = im.naturalHeight || 1000, lienzo = document.createElement("canvas");
  lienzo.width = W; lienzo.height = H;
  const x = lienzo.getContext("2d")!;
  x.drawImage(im, 0, 0, W, H);
  // recorta el aire transparente
  const p = x.getImageData(0, 0, W, H).data;
  let a = W, b = 0, s = H, t = 0;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (p[(j * W + i) * 4 + 3] > 20) { a = Math.min(a, i); b = Math.max(b, i); s = Math.min(s, j); t = Math.max(t, j); }
  if (b <= a || t <= s) throw new Error("La imagen del logo está vacía");
  if (a === 0 && s === 0 && b === W - 1 && t === H - 1 && p[3] > 250 && p[(W * H - 1) * 4 + 3] > 250) throw new Error("La imagen del logo tiene fondo. Usa un PNG o SVG con fondo transparente");
  const w = b - a + 1, h = t - s + 1, esc = 100 / h, copias: Record<string, HTMLCanvasElement> = {};
  const de = (color: string) => {
    if (!copias[color]) {
      const n = document.createElement("canvas"); n.width = w; n.height = h;
      const q = n.getContext("2d")!;
      q.drawImage(lienzo, -a, -s); q.globalCompositeOperation = "source-in"; q.fillStyle = color; q.fillRect(0, 0, w, h);
      copias[color] = n;
    }
    return copias[color];
  };
  const n = 6, paso = w / n;
  return {
    w: w * esc, h: 100, base: 100,
    letras: Array.from({ length: n }, (_, i) => ({ x: i * paso * esc, w: paso * esc, cx: (i + 0.5) * paso * esc })),
    pinta: (c, color) => c.drawImage(de(color), 0, 0, w * esc, 100),
    pintaLetra: (c, i, color) => c.drawImage(de(color), i * paso, 0, paso, h, i * paso * esc, 0, paso * esc + 0.3, 100),
  };
};

export const cargaMarca = async (d: Datos) => {
  await Promise.all([cargaLetra(d.fuente), cargaLetra(d.fuenteFrase)]);
  return d.imagen ? deImagen(d.imagen) : deTexto(d);
};
