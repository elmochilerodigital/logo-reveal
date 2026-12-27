import { Animacion, avance, azar, fondo, frase, logo, mezcla, suave } from "../comun";

// FRANJAS: el logo llega cortado en diagonal, la cámara se mete entre los
// pedazos mientras fallan, y al salir todo encaja.
const GIRO = -0.3, N = 8;
export const franjas: Animacion = {
  ancho: 0.66, anchoVertical: 0.8,
  pinta: (e) => {
    const { c, d, f, W, H, w, h } = e;
    fondo(e, d.fondo);
    const zoom = 1 + 1.7 * (suave(avance(f, 17, 25)) - suave(avance(f, 39, 48)));
    const foco = mezcla(-0.3, 0.3, avance(f, 20, 44)) * w * (zoom - 1) / 1.7;
    const falla = f < 14 || (f >= 26 && f < 38) || (f >= 50 && f < 56);
    c.save();
    c.translate(W / 2, H / 2); c.scale(zoom, zoom); c.translate(-foco - W / 2, -H / 2);
    if (!falla) logo(e, d.tinta);
    else {
      const paso = Math.floor(f / 2), largo = w * 1.5, alto = (h + w * Math.abs(Math.sin(GIRO))) * 1.08, b = alto / N;
      const fuerza = f < 14 ? mezcla(0.42, 0.1, f / 14) : f < 38 ? 0.16 : 0.12;
      for (let i = 0; i < N; i++) {
        // al comienzo solo se ven algunas franjas
        if (f < 14 && azar("ve", i) > 0.25 + (f / 14) * 0.9) continue;
        const quieta = azar("q", paso, i) < 0.22, x = quieta ? 0 : (azar("x", paso, i) - 0.5) * 2 * fuerza * w;
        const color = !quieta && azar("g", paso, i) < 0.24 ? d.acento : d.tinta;
        c.save();
        c.translate(W / 2, H / 2); c.rotate(GIRO); c.translate(x, 0);
        c.beginPath(); c.rect(-largo, -alto / 2 + i * b, largo * 2, b + 0.5); c.clip();
        c.rotate(-GIRO); c.translate(-W / 2, -H / 2);
        logo(e, color);
        c.restore();
      }
    }
    c.restore();
    frase(e, d.tinta, 68);
  },
};
