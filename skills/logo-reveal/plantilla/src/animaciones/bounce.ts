import { Animacion, fondo, frase, tramo } from "../comun";

// BOUNCE: las letras caen, se aplastan y se acomodan. Una pelota de color
// remata como punto final.
const T = [-4, -2, 0, 2, 4, 5.2, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 29, 32, 35];
const Y = [-105, -90, -71, -46, -15, 0, 10, 23, 22, 14, 4, -2, -5, -4, -2, 0, 1, 2, 1, 0];
const TP = [31, 32, 34, 36, 38, 40, 42, 44, 46, 48, 49, 50, 52, 54, 56, 58, 60, 61.5, 62.5, 64, 66, 68, 70, 72, 74];
const YP = [-73, -73, -71, -67, -61, -54, -44, -32, -19, -3, 4, -8, -18, -24, -25, -21, -12, 1, 3, -1, -4, -6, -4, -1, 0];
export const bounce: Animacion = {
  ancho: 0.56, anchoVertical: 0.74,
  pinta: (e) => {
    const { c, d, f, W, H, m, w, h, k, py } = e, u = w / 163, r = 6.7 * u, px = (W - w - r * 2.6) / 2, piso = py + h;
    const demora = 20 / Math.max(1, m.letras.length - 1), caida = Math.max(1, (H / 2 + h * 0.7) / (90 * u));
    fondo(e, d.fondo);
    m.letras.forEach((l, i) => {
      const t = f - i * demora, o = tramo(t, T, Y), sy = tramo(t, [4.5, 6, 8, 10, 12, 14, 16], [1, 0.85, 0.65, 0.65, 0.79, 0.93, 1]);
      c.save();
      c.translate(px + l.cx * k, piso + (o < 0 && t < 5.2 ? o * caida : o) * u); c.scale(1 + (1 - sy) * 1.15, sy);
      c.scale(k, k); c.translate(-l.cx, -m.h);
      m.pintaLetra(c, i, d.tinta);
      c.restore();
    });
    if (f >= 31) {
      const ap = tramo(f, [47.5, 49, 50.5, 60.5, 62, 63.5], [1, 0.7, 1, 1, 0.55, 1]), nace = tramo(f, [30, 33], [0, 1]);
      c.fillStyle = d.acento; c.beginPath();
      c.ellipse(px + w + r * 1.7, piso - r + tramo(f, TP, YP) * u + (1 - ap) * r, r * (1 + (1 - ap) * 0.7) * nace, r * ap * nace, 0, 0, Math.PI * 2);
      c.fill();
    }
    c.save(); c.globalAlpha = tramo(f, [48, 49, 52, 55], [0, 0.16, 0.14, 0]); fondo(e, d.acento); c.restore();
    frase(e, d.tinta, 65);
  },
};
