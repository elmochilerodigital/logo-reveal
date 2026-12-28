import { Animacion, azar, fondo, frase, logo, suave, tramo } from "../comun";

// PIXEL: partículas sueltas se estiran, se juntan donde va el nombre y lo
// destapan. Al final los colores se cambian.
export const pixel: Animacion = {
  ancho: 0.62, anchoVertical: 0.8,
  pinta: (e) => {
    const { c, d, f, W, H, w, h, px, py, vertical } = e;
    const total = vertical ? 78 : 55, columnas = vertical ? 7 : 9, filas = Math.ceil(total / columnas), lado0 = W * (vertical ? 0.024 : 0.0145);
    const cambia = f >= 72, color = cambia ? d.fondo : d.tinta;
    fondo(e, cambia ? d.tinta : d.fondo);
    c.fillStyle = color;
    for (let i = 0; i < total; i++) {
      const s = (q: string) => azar("px", i, q), ini = 24 + s("t") * 5, dur = 14 + s("d") * 5;
      const x0 = W * (0.06 + (0.88 * ((i % columnas) + 0.1 + s("x") * 0.8)) / columnas), y0 = H * (0.08 + (0.84 * (Math.floor(i / columnas) + 0.1 + s("y") * 0.8)) / filas);
      const x1 = px + w * (0.04 + 0.42 * s("fx")), y1 = py + h * (0.1 + 0.8 * s("fy"));
      const en = (g: number) => { const t = suave(tramo(g, [ini, ini + dur], [0, 1])), va = Math.min(g, ini) * W * 0.0006 * (s("v") - 0.5); return { t, x: (x0 + va) * (1 - t) + x1 * t, y: (y0 - va) * (1 - t) + y1 * t }; };
      const a = en(f - 1), b = en(f), lado = lado0 * tramo(b.t, [0.7, 1], [1, 0]);
      const largo = lado + Math.min(Math.abs(b.x - a.x) * 0.75, W * 0.1) * (lado / lado0);
      if (lado > 0.3) c.fillRect(b.x - largo / 2, b.y - lado / 2, largo, lado);
    }
    c.save();
    c.beginPath(); c.rect(px - 4, 0, 4 + tramo(f, [38, 60], [-4, w * 1.02]), H); c.clip();
    logo(e, color);
    c.restore();
    frase(e, color, 79);
  },
};
