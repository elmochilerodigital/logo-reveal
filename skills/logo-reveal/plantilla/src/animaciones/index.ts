import { Animacion } from "../comun";
import { anillo } from "./anillo";
import { foco } from "./foco";
import { franjas } from "./franjas";
import { pixel } from "./pixel";
import { rebote } from "./rebote";

// Para sumar una animación: crea su archivo y agrégala aquí. El nombre es el
// que la gente escribe después de /logo-reveal.
export const animaciones: Record<string, Animacion> = { franjas, foco, pixel, rebote, anillo };
