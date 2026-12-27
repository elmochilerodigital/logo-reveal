import { Animacion, avance, fondo, frase, logo, mezcla, onda, suave } from "../comun";

// FOCO: un reflector colgado se prende, barre el nombre como un péndulo,
// se centra y su luz llena la pantalla.
export const foco: Animacion = {
  ancho: 0.6, anchoVertical: 0.74,
  pinta: (e) => {
    const { c, d, f, W, H, w, h } = e;
    fondo(e, d.tinta);
    const prende = f < 3 ? 0 : f < 5 ? 1 : f < 7 ? 0 : 1;
    if (!prende) return;
    const a = w * 0.44, x = W / 2 + (f < 27 ? mezcla(-a, a, onda(avance(f, 8, 27))) : f < 42 ? mezcla(a, -a * 0.5, onda(avance(f, 27, 42))) : mezcla(-a * 0.5, 0, onda(avance(f, 42, 51))));
    const y = H / 2 - Math.abs(x - W / 2) * 0.09;
    const junta = 1 - 0.16 * onda(avance(f, 48, 53)), abre = suave(avance(f, 53, 66));
    const r0 = Math.max(h * 0.95, w * 0.2), rx = r0 * junta + abre * Math.hypot(W, H) * 1.05, ry = r0 * 0.86 * junta + abre * Math.hypot(W, H) * 1.05;
    // el haz de luz
    const ox = W / 2, oy = -H * 0.06, giro = Math.atan2(y - oy, x - ox) - Math.PI / 2, boca = r0 * 0.12;
    c.save();
    c.globalAlpha = 0.17 * (1 - avance(f, 53, 58)); c.fillStyle = d.fondo;
    c.beginPath();
    c.moveTo(ox - Math.cos(giro) * boca, oy - Math.sin(giro) * boca); c.lineTo(ox + Math.cos(giro) * boca, oy + Math.sin(giro) * boca);
    c.lineTo(x + r0 * junta, y); c.lineTo(x - r0 * junta, y); c.closePath(); c.fill();
    c.restore();
    // solo se ve lo que toca la luz
    c.save();
    c.beginPath(); c.ellipse(x, y, rx, ry, giro * 0.5, 0, Math.PI * 2); c.clip();
    fondo(e, d.fondo); logo(e, d.tinta);
    c.restore();
    frase(e, d.tinta, 72);
  },
};
