import { Animacion, avance, azar, Escena, fondo, frase, frena, logo, Marca } from "../comun";

// PIXEL: el logo aparece en cuadros enormes que se afinan en cuatro pasadas
// hasta quedar nítido, y el fondo se voltea cuadro por cuadro.
const FILAS = [4, 7, 13, 24];
type Celda = { x: number; y: number };
const memoria = new WeakMap<Marca, Celda[][]>();
const celdas = (m: Marca) => {
  const ya = memoria.get(m);
  if (ya) return ya;
  const s = 4, W = Math.ceil(m.w * s), H = Math.ceil(m.h * s), l = document.createElement("canvas");
  l.width = W; l.height = H;
  const c = l.getContext("2d", { willReadFrequently: true })!;
  c.scale(s, s); m.pinta(c, "#000");
  const p = c.getImageData(0, 0, W, H).data;
  const todo = FILAS.map((n) => {
    const q = H / n, r: Celda[] = [];
    for (let y = 0; y < n; y++) for (let x = 0; x * q < W; x++) {
      let suma = 0, van = 0;
      for (let j = Math.floor(y * q); j < Math.min(H, (y + 1) * q); j += 2) for (let i = Math.floor(x * q); i < Math.min(W, (x + 1) * q); i += 2) { suma += p[(j * W + i) * 4 + 3]; van++; }
      if (van && suma / van / 255 > 0.45) r.push({ x, y });
    }
    return r;
  });
  memoria.set(m, todo);
  return todo;
};
const pintaCeldas = (e: Escena, nivel: number, ve: (x: number, y: number) => boolean, escala: (c: Celda) => number) => {
  const { c, h, px, py, d } = e, q = h / FILAS[nivel], hueco = q * 0.05;
  c.fillStyle = d.tinta;
  for (const z of celdas(e.m)[nivel]) {
    if (!ve((z.x + 0.5) * q, (z.y + 0.5) * q)) continue;
    const s = escala(z), l = (q - hueco) * s;
    if (l > 0) c.fillRect(px + (z.x + 0.5) * q - l / 2, py + (z.y + 0.5) * q - l / 2, l, l);
  }
};
export const pixel: Animacion = {
  ancho: 0.66, anchoVertical: 0.8,
  pinta: (e) => {
    const { c, d, f, W, H, w, h } = e;
    fondo(e, d.fondo);
    const cambios = [15, 25, 34, 43], dura = 7;
    const n = cambios.filter((x) => f >= x).length, t = n ? avance(f, cambios[n - 1], cambios[n - 1] + dura) : 1;
    // cada pasada barre de izquierda a derecha con el borde dentado
    const corte = (y: number) => t * w * 1.35 - w * 0.25 * azar("b", n, Math.floor((y / h) * 9));
    const nace = (z: Celda) => { const r = frena(avance(f, azar("n", z.x, z.y) * 9, azar("n", z.x, z.y) * 9 + 5)); return r * (1 + 0.25 * Math.sin(Math.PI * r)); };
    if (n === 0) pintaCeldas(e, 0, () => true, nace);
    else {
      if (t < 1) pintaCeldas(e, n - 1, (x, y) => x >= corte(y), () => 1);
      if (n < 4) pintaCeldas(e, n, (x, y) => t >= 1 || x < corte(y), () => 1);
      else {
        c.save();
        if (t < 1) { c.beginPath(); for (let i = 0; i < 9; i++) c.rect(e.px - 2, e.py + (i * h) / 9 - 0.5, Math.max(0, corte(((i + 0.5) * h) / 9) + 2), h / 9 + 1); c.clip(); }
        logo(e, d.tinta); c.restore();
      }
    }
    const v = avance(f, 60, 76);
    if (v > 0) {
      const lado = Math.min(W, H) / 9, cols = Math.ceil(W / lado), filas = Math.ceil(H / lado);
      c.save(); c.beginPath();
      for (let y = 0; y < filas; y++) for (let x = 0; x < cols; x++) {
        const orden = ((x + y) / (cols + filas)) * 0.6 + azar("v", x, y) * 0.12, s = frena(avance(v, orden, orden + 0.25)) * (lado + 1);
        if (s > 0) c.rect((x + 0.5) * lado - s / 2, (y + 0.5) * lado - s / 2, s, s);
      }
      c.clip(); fondo(e, d.tinta); logo(e, d.fondo); c.restore();
    }
    frase(e, d.fondo, 80);
  },
};
