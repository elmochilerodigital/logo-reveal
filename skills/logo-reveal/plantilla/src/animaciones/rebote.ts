import { Animacion, avance, fondo, frase, frena, mezcla } from "../comun";

// REBOTE: una pelota salta por la pantalla y cada golpe hace brotar una letra.
// Al final se queda como el punto del nombre.
const brote = (t: number) => (t <= 0 ? 0 : t < 3 ? mezcla(0, 1.28, frena(t / 3)) : 1 + 0.28 * Math.exp(-(t - 3) / 3.6) * Math.cos((t - 3) * 0.95));
export const rebote: Animacion = {
  ancho: 0.6, anchoVertical: 0.74,
  pinta: (e) => {
    const { c, d, f, H, m, w, h, k } = e;
    fondo(e, d.fondo);
    const n = m.letras.length, r = Math.min(h * 0.15, w * 0.045), paso = Math.min(7.5, 42 / n), ini = 9;
    const px = e.px - r * 1.35, piso = e.py + m.base * k, golpe = (i: number) => ini + i * paso;
    m.letras.forEach((l, i) => {
      const s = brote(f - golpe(i));
      if (s <= 0) return;
      const cx = px + l.cx * k;
      c.save();
      c.translate(cx, piso); c.scale(1 + (1 - s) * 0.45, s); c.translate(-cx, -piso);
      c.translate(px, e.py); c.scale(k, k); m.pintaLetra(c, i, d.tinta);
      c.restore();
    });
    // recorrido de la pelota: entra, un golpe por letra y dos botes para acomodarse
    const fin = px + w + r * 1.7, ult = golpe(n - 1), alto = h * (paso < 5 ? 1.55 : 1.9);
    const puntos = [...m.letras.map((l, i) => ({ t: golpe(i), x: px + l.cx * k })), { t: ult + 8, x: fin }, { t: ult + 15, x: fin }, { t: ult + 19, x: fin }];
    const altos = [...m.letras.slice(1).map(() => alto), h * 1.7, h * 0.55, h * 0.15];
    let x = fin, y = 0, cerca = 99;
    if (f < ini) { const t = f / ini; x = mezcla(puntos[0].x - w * 0.22, puntos[0].x, t); y = (1 - t * t) * (H / 2 + h + r * 3); }
    else for (let i = 0; i < puntos.length - 1; i++) if (f >= puntos[i].t && f < puntos[i + 1].t) { const t = avance(f, puntos[i].t, puntos[i + 1].t); x = mezcla(puntos[i].x, puntos[i + 1].x, t); y = altos[i] * 4 * t * (1 - t); }
    puntos.forEach((p) => { if (p.t < ult + 18) cerca = Math.min(cerca, Math.abs(f - p.t)); });
    const s = 1 - 0.42 * Math.max(0, 1 - cerca / 1.3);
    c.fillStyle = d.acento; c.beginPath();
    c.ellipse(x, piso - y - r * s, r * (1 + (1 - s) * 0.8), r * s, 0, 0, Math.PI * 2); c.fill();
    frase(e, d.tinta, 72);
  },
};
