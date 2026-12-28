import { Animacion, azar, fondo, frase, frena, logo, tramo } from "../comun";

// FOCUS: una luz cruza la pantalla, descubre el nombre a pedazos y al final
// lo inunda todo.
const T = [2, 4, 6, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 24, 26, 28];
const X = [-117, -114, -106, -91, -64, -44, -21, 3, 26, 45, 61, 73, 83, 91, 98, 108, 114, 118, 120];
export const focus: Animacion = {
  ancho: 0.56, anchoVertical: 0.7,
  pinta: (e) => {
    const { c, d, f, W, H, m, w, h, k, px, py } = e, u = w / 163, R = 34 * u, tope = Math.min(120 * u, W / 2 - R - W * 0.025);
    const recorta = (circulos: [number, number, number][], dibuja: () => void) => {
      c.save(); c.beginPath();
      for (const [x, y, r] of circulos) if (r > 0) { c.moveTo(x + r, y); c.arc(x, y, r, 0, Math.PI * 2); }
      c.clip(); dibuja(); c.restore();
    };
    fondo(e, d.tinta);
    // cada letra se queda a medias donde pasó la luz y luego se completa
    if (f >= 37) logo(e, d.fondo);
    else recorta(m.letras.flatMap((l, i) => {
      const x = px + l.cx * k, pasa = tramo(((x - W / 2) / tope) * 120, X, T) + 2, s = (q: string) => azar("foco", i, q) - 0.5;
      return [
        [x + s("a") * 10 * u, py + h * (0.35 + s("b") * 0.5), tramo(f, [pasa, pasa + 3], [0, (14 + s("c") * 6) * u], frena)],
        [x + s("d") * 22 * u, py + h * (0.72 + s("e") * 0.4), tramo(f, [22 + (i % 3) * 3, 29 + (i % 3) * 2], [0, 15 * u], frena)],
        [x, py + h / 2, tramo(f, [31, 36], [0, Math.max(h * 1.1, l.w * k)])],
      ] as [number, number, number][];
    }), () => logo(e, d.fondo));
    const fx = px + w - 5 * u, fy = py + h - 7 * u, lejos = Math.hypot(Math.max(fx, W - fx), Math.max(fy, H - fy)) * 1.02;
    recorta([
      [W / 2 + (tramo(f, T, X) / 120) * tope, H / 2 + tramo(f, [4, 11, 14, 20, 28], [0, 4, -1, -12, -13]) * u, R * tramo(f, [2, 3, 4, 6, 28, 30, 32, 33], [0, 0.12, 0.74, 1, 1, 0.88, 0.04, 0])],
      [fx, fy, f < 48 ? 0 : tramo(f, [48, 50, 52, 54, 56, 57.5], [u, 14 * u, 48 * u, Math.max(118 * u, lejos * 0.42), Math.max(118 * u, lejos * 0.85), lejos])],
    ], () => { fondo(e, d.fondo); logo(e, d.tinta); });
    frase(e, d.tinta, 70);
  },
};
