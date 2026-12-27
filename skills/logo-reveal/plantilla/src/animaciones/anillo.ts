import { Animacion, avance, fondo, frase, frena, mezcla, suave } from "../comun";

// ANILLO: se dibuja un aro, las letras giran montadas en él y el aro se
// desenrolla hasta dejar el nombre en línea recta.
export const anillo: Animacion = {
  ancho: 0.62, anchoVertical: 0.78,
  pinta: (e) => {
    const { c, d, f, W, H, m, w, h, k } = e;
    fondo(e, d.fondo);
    const R = (w * 1.12) / (Math.PI * 2), abre = suave(avance(f, 34, 60)), K = (1 - abre) / R;
    const giro = mezcla(-Math.PI * 1.7, 0, frena(avance(f, 0, 50)));
    const linea = e.py + m.base * k, cima = mezcla(H / 2 - R, linea, abre), grosor = Math.max(2, W * 0.006);
    // punto de la curva a una distancia s del centro del nombre
    const en = (s: number) => (K < 1e-6 ? { x: s, y: 0, a: 0 } : { x: Math.sin(K * s) / K, y: (1 - Math.cos(K * s)) / K, a: K * s });
    c.save();
    c.translate(W / 2, cima);
    const g = giro * (1 - abre);
    c.translate(0, R); c.rotate(g); c.translate(0, -R);
    const nace = suave(avance(f, 0, 18)), muere = suave(avance(f, 56, 68)), media = Math.PI * R * nace * (1 - muere), aire = h * 0.14;
    if (media > 0.5) {
      c.strokeStyle = d.acento; c.lineWidth = grosor; c.lineCap = "round"; c.beginPath();
      for (let i = 0; i <= 120; i++) { const p = en(mezcla(-media, media, i / 120)), q = aire; const X = p.x - Math.sin(p.a) * q, Y = p.y + Math.cos(p.a) * q; if (i) c.lineTo(X, Y); else c.moveTo(X, Y); }
      c.stroke();
    }
    m.letras.forEach((l, i) => {
      const s = frena(avance(f, 9 + (i / m.letras.length) * 13, 17 + (i / m.letras.length) * 13));
      if (s <= 0) return;
      const p = en((l.cx - m.w / 2) * k);
      c.save();
      c.translate(p.x, p.y); c.rotate(p.a); c.scale(s, s); c.scale(k, k); c.translate(-l.cx, -m.base);
      m.pintaLetra(c, i, d.tinta);
      c.restore();
    });
    c.restore();
    frase(e, d.tinta, 72);
  },
};
