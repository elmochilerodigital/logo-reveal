import { interpolate, random } from "remotion";

/** Lo que cada persona cambia. Vive en logo.json. */
export type Datos = {
  /** El nombre de la marca. Se ignora si hay imagen. */
  texto: string;
  /** La frase pequeña de abajo. Vacía para no ponerla. */
  frase: string;
  fondo: string;
  tinta: string;
  acento: string;
  /** Archivos dentro de public */
  fuente: string;
  fuenteFrase: string;
  imagen?: string;
  /** Parte del ancho del video que ocupa el logo, de 0 a 1 */
  ancho?: number;
  /** Espacio entre letras para una letra de 100 px */
  espacio?: number;
};

export type Letra = { x: number; w: number; cx: number };
export type Marca = {
  w: number;
  h: number;
  /** Distancia de arriba del logo a la línea donde se apoyan las letras */
  base: number;
  letras: Letra[];
  pinta: (c: CanvasRenderingContext2D, color: string) => void;
  pintaLetra: (c: CanvasRenderingContext2D, i: number, color: string) => void;
};
/** Una animación es una función que pinta el cuadro f, de 0 a 104. */
export type Escena = { c: CanvasRenderingContext2D; f: number; W: number; H: number; vertical: boolean; m: Marca; d: Datos; w: number; h: number; k: number; px: number; py: number };
export type Animacion = { ancho: number; anchoVertical: number; pinta: (e: Escena) => void };

export const CUADROS = 105;
export const limita = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
/** Avance de 0 a 1 entre dos cuadros */
export const avance = (f: number, a: number, b: number) => limita((f - a) / (b - a));
/** Sigue una lista de valores, uno por cada cuadro de la lista xs */
export const tramo = (f: number, xs: number[], ys: number[], easing?: (n: number) => number) => interpolate(f, xs, ys, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });
export const mezcla = (a: number, b: number, t: number) => a + (b - a) * t;
export const frena = (t: number) => 1 - Math.pow(1 - t, 3);
export const suave = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const onda = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;
export const azar = (...x: (string | number)[]) => random(x.join("-"));

export const fondo = (e: Escena, color: string) => { e.c.fillStyle = color; e.c.fillRect(0, 0, e.W, e.H); };
/** Pinta el logo en su sitio final */
export const logo = (e: Escena, color: string) => { e.c.save(); e.c.translate(e.px, e.py); e.c.scale(e.k, e.k); e.m.pinta(e.c, color); e.c.restore(); };
/** La frase entra subiendo un poco */
export const frase = (e: Escena, color: string, desde: number) => {
  const { c, d, W, vertical } = e, t = frena(avance(e.f, desde, desde + 12));
  if (!d.frase || t <= 0) return;
  c.save();
  c.globalAlpha = t; c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "top";
  let s = W * (vertical ? 0.042 : 0.0195);
  c.font = `${s}px "${d.fuenteFrase}"`;
  s *= Math.min(1, (W * 0.86) / c.measureText(d.frase).width);
  c.font = `${s}px "${d.fuenteFrase}"`;
  c.fillText(d.frase, W / 2, e.py + e.h + W * (vertical ? 0.05 : 0.03) + (1 - t) * W * 0.012);
  c.restore();
};
