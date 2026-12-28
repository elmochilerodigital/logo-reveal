import { Animacion } from "../comun";
import { bounce } from "./bounce";
import { dots } from "./dots";
import { focus } from "./focus";
import { glitch } from "./glitch";
import { pixel } from "./pixel";

// Para sumar una animación: crea su archivo y agrégala aquí. El nombre es el
// que la gente escribe después de /logo-reveal.
export const animaciones: Record<string, Animacion> = { glitch, focus, pixel, bounce, dots };
