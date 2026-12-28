import { Animacion, azar, fondo, frase, logo, tramo } from "../comun";

// GLITCH: el logo se corta en franjas que se corren y se voltean, la cámara se
// aleja a una pared de copias y vuelve a una sola. Los golpes van a saltos.
type Franja = [corre: number, volteada: 0 | 1, acento: 0 | 1]; // corre en partes del ancho del logo
const GOLPES: Franja[][] = [
  [[0.079, 1, 0], [-0.059, 1, 0], [0.111, 1, 0], [-0.022, 0, 0], [0.121, 1, 1], [-0.113, 0, 0]],
  [[0.107, 1, 1], [-0.087, 0, 0], [0, 0, 0], [0.121, 0, 0], [-0.045, 0, 1], [0, 0, 1]],
  [[0, 0, 0], [-0.028, 0, 0], [0.069, 1, 0], [-0.083, 1, 0], [-0.038, 0, 0], [0.047, 1, 1]],
  [[0, 0, 0], [-0.168, 1, 0], [0, 0, 0], [-0.113, 1, 0], [0.162, 0, 0], [0.006, 1, 1]],
  [[0, 0, 0], [0, 0, 0], [0.164, 1, 0], [0.004, 1, 0], [-0.067, 0, 1], [-0.067, 1, 0]],
  [[-0.13, 1, 0], [-0.144, 0, 0], [0.02, 1, 1], [0.136, 0, 1], [-0.04, 0, 0], [0.095, 0, 1]],
];
const SOLO = [6, 8, 10, 58, 60, 62], PARED = [28, 30, 32, 36, 38, 40]; // cuadros de cada golpe
const CAMARA = [0, 0.006, 0.028, 0.086, 0.241, 0.739, 0.887, 0.949, 0.983, 0.994, 1];
const golpe = (lista: number[], f: number) => lista.findIndex((c) => f >= c && f < c + 2);
const viaje = (f: number, desde: number) => tramo(f, CAMARA.map((_, i) => desde + i), CAMARA);

export const glitch: Animacion = {
  ancho: 0.66, anchoVertical: 0.8,
  pinta: (e) => {
    const { c, d, f, W, H, w, h, px, py, vertical } = e;
    const zoom = 1 - 0.706 * (viaje(f, 16) - viaje(f, 44)), solo = golpe(SOLO, f), pared = golpe(PARED, f);
    const alto = h * 1.16, b = alto / 6, y0 = py + (h - alto) / 2;
    const pieza = (franjas: Franja[] | null) => {
      if (!franjas) return logo(e, d.tinta);
      franjas.forEach(([corre, volteada, acento], i) => {
        const y = y0 + i * b;
        c.save();
        c.translate(corre * w, 0);
        c.beginPath(); c.rect(px - w, y, w * 3, b); c.clip();
        if (volteada) { c.translate(0, 2 * y + b); c.scale(1, -1); }
        logo(e, acento ? d.acento : d.tinta);
        c.restore();
      });
    };
    fondo(e, d.fondo);
    c.save();
    c.translate(W / 2, H / 2); c.scale(zoom, zoom); c.translate(-W / 2, -H / 2);
    for (const fila of vertical ? [-2, -1, 0, 1, 2] : [-1, 0, 1]) for (const col of [-1, 0, 1]) {
      const centro = !fila && !col;
      if (!centro && zoom === 1) continue;
      const copia = (): Franja[] => Array.from({ length: 6 }, (_, i) => {
        const r = (q: string) => azar(q, pared, `${fila},${col}`, i);
        return [r("q") < 0.2 ? 0 : (r("x") - 0.5) * 0.34, r("v") < 0.5 ? 1 : 0, 0];
      });
      c.save();
      c.translate(col * W * 1.095, fila * H * (vertical ? 0.62 : 1.04));
      pieza(pared >= 0 ? copia() : centro && solo >= 0 ? GOLPES[solo] : null);
      c.restore();
    }
    c.restore();
    frase(e, d.tinta, 71);
  },
};
