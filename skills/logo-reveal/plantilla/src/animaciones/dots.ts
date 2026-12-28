import { Animacion, fondo, frase, frena, tramo } from "../comun";

// DOTS: un aro partido se encoge en puntos, los puntos se forman en fila y
// cada uno abre una letra.
export const dots: Animacion = {
  ancho: 0.56, anchoVertical: 0.76,
  pinta: (e) => {
    const { c, d, f, W, H, m, w, h, k, px, py } = e, n = m.letras.length, u = w / 174, grosor = 5.4 * u, vuelta = Math.PI * 2;
    const giro = (g: number) => (tramo(g, [0, 36], [0, 190], frena) * Math.PI) / 180;
    const R = tramo(f, [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 26], [52.5, 52, 50, 46, 39.5, 34, 25.5, 19, 14.5, 11.5, 9.2, 8, 7.4]) * u;
    fondo(e, d.fondo);
    c.fillStyle = c.strokeStyle = d.tinta; c.lineWidth = grosor; c.lineCap = "round";
    if (f < 34) {
      const arco = (tramo(f, [0, 4, 8, 10, 12, 14, 16, 18], [0.76, 0.74, 0.66, 0.58, 0.47, 0.34, 0.16, 0]) * vuelta) / n;
      for (let i = 0; i < n; i++) {
        const a = giro(f) + (i * vuelta) / n - Math.PI / 2;
        c.beginPath(); c.arc(W / 2, H / 2, R, a - arco / 2, a + arco / 2 + 0.001); c.stroke();
      }
    } else {
      // cada punto va a la letra que le queda más cerca, para que no se crucen
      const puntos = Array.from({ length: n }, (_, i) => { const a = giro(33) + (i * vuelta) / n; return { x: W / 2 + Math.sin(a) * R, y: H / 2 - Math.cos(a) * R }; }).sort((a, b) => a.x - b.x);
      const T = [34, 36, 38, 40, 42, 44, 46, 48, 50], va = tramo(f, T, [0, 0.1, 0.34, 0.75, 0.86, 0.94, 0.98, 0.995, 1]), zig = tramo(f, T, [0, 0.35, 0.95, 1, 0.65, 0.32, 0.14, 0.05, 0]) * 13 * u;
      m.letras.forEach((l, j) => {
        const mx = px + l.cx * k, my = H / 2, t = f - 51 - (j * 14) / Math.max(1, n - 1), abre = tramo(t, [0, 5], [0, Math.max(h * 0.95, l.w * k)], frena), punto = (grosor / 2) * tramo(t, [1, 6], [1, 0]);
        if (abre > 0) {
          c.save();
          if (t < 5) { c.beginPath(); c.arc(mx, my, abre, 0, vuelta); c.clip(); }
          c.translate(px, py); c.scale(k, k); m.pintaLetra(c, j, d.tinta);
          c.restore();
        }
        c.fillStyle = d.tinta;
        if (punto > 0.1) { c.beginPath(); c.arc(puntos[j].x + (mx - puntos[j].x) * va, puntos[j].y + (my - puntos[j].y) * va + (j % 2 ? -1 : 1) * zig, punto, 0, vuelta); c.fill(); }
      });
    }
    frase(e, d.tinta, 80);
  },
};
