---
name: logo-reveal
description: Crea un video corto que presenta el logo o el nombre de una marca con una de cinco animaciones (glitch, focus, pixel, bounce, dots). Úsala cuando alguien escriba /logo-reveal seguido del nombre de una animación, o pida animar su logo, hacer una intro o un cierre con su logo, o un logo reveal.
argument-hint: glitch | focus | pixel | bounce | dots
---

# Logo reveal

La persona pidió: $ARGUMENTS

Al final recibe un video MP4 de 3,5 segundos, sin sonido, con el logo de su marca animado.

## Las animaciones

| Nombre | Qué se ve |
|---|---|
| glitch | Efecto de TV con falla. El logo se corta en franjas, se multiplica en una pared de copias y queda limpio |
| focus | Una luz recorre el logo, lo descubre y llena la pantalla |
| pixel | Partículas sueltas se juntan, forman el logo y al final cambian los colores |
| bounce | Las letras caen, se aplastan y rebotan. Una pelota remata como punto final |
| dots | Un aro partido se vuelve puntos y cada punto abre una letra |

Si pidió una que no está, dile cuáles hay.

## La conversación

Ve por pasos, con un mensaje corto en cada uno. Sáltate todo lo que la persona ya haya dicho. Habla en su idioma y sin términos técnicos.

**Paso 1. La animación.** Si no dijo cuál, pregunta cuál le gusta y muestra las cinco numeradas, cada una con pocas palabras: Glitch, efecto de TV. Focus, revelación tipo reflector. Pixel, armado en partículas. Bounce, toque divertido. Dots, cierre elegante.

**Paso 2. La marca.** Pregunta cómo mostrarla:

- Con su logo: que arrastre el archivo a este chat. Tiene que ser PNG o SVG con fondo transparente
- Con el nombre escrito: que diga el nombre y tú buscas la letra. En bounce y dots recomienda esta opción, porque se mueven letra por letra

**Paso 3. Lo demás.** Pregunta estas tres cosas juntas:

1. Qué colores usa. Si no sabe, los propones tú
2. Si quiere una frase corta debajo. Es opcional
3. Vertical para reels e historias, horizontal para YouTube, o cuadrado

Si ya dio alguna, pregunta solo las que falten antes de crear el video. Si usa su logo, avísale aquí que va a salir de un solo color.

**Paso 4. El video.** Dile que lo estás creando y que la primera vez tarda unos 4 minutos. Al terminar, dale la ruta del video y pregúntale si le cambia algo. Para cambiar algo se corre otra vez el script con los datos nuevos.

Si prefiere no elegir, usa vertical, sin frase, y colores que vayan con su negocio. El color de la letra tiene que leerse bien sobre el fondo.

## Si algo pasa con el logo

- **Pegó una captura o una imagen sin archivo.** Pídele que arrastre el archivo original. Si no lo tiene, ofrécele usar el nombre escrito
- **Es JPG o tiene fondo.** El script lo rechaza. Dile que busque la versión PNG o SVG transparente, que suele tenerla quien le diseñó el logo, u ofrécele usar el nombre escrito
- **Pidió bounce o dots con logo.** Esas dos mueven letra por letra. Con una imagen parten el logo en pedazos, así que recomiéndale el nombre escrito y deja que decida

## Cómo hacer el video

Corre el script desde la carpeta de trabajo de la persona. `CARPETA` es la carpeta donde está este archivo.

```bash
node "CARPETA/scripts/crear.mjs" --animacion glitch --nombre "Vinilo" --frase "Tienda de discos" --fondo "#bb76ff" --tinta "#3b1d6b" --acento "#d6f382" --letra "Unbounded" --formato vertical
```

| Opción | Para qué |
|---|---|
| `--animacion` | Una de las cinco. Obligatoria |
| `--nombre` | El nombre de la marca. Obligatorio si no hay imagen |
| `--imagen` | Ruta del logo, en lugar del nombre |
| `--frase` | La frase de abajo |
| `--fondo` | Color del fondo, en formato `#rrggbb` |
| `--tinta` | Color del nombre, del logo en imagen y de la frase |
| `--acento` | Color de los detalles: destellos de glitch y pelota de bounce |
| `--letra` | Cualquier letra de Google Fonts. Escoge una gruesa que vaya con la marca |
| `--formato` | `vertical`, `horizontal`, `cuadrado` o `todos` |

La primera vez instala lo que necesita, así que dale al comando hasta 10 minutos. Necesita Node.js 18 o más nuevo; si no lo tiene, se baja de https://nodejs.org

Los videos quedan en `logo-reveal/videos`, y el script imprime la ruta de cada uno.

## Si pide cambiar el movimiento

El código queda en `logo-reveal/src/animaciones`, un archivo por animación. Edita esa copia, nunca la de la skill, y corre el script con `--conservar` para que no reemplace los cambios.
