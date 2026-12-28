# Logo reveal

Cinco animaciones para presentar tu logo, hechas con Claude. Escribes una línea y te queda un video listo para subir.

## Instalar

```bash
npx skills add elmochilerodigital/logo-reveal
```

Necesitas [Claude Code](https://claude.com/claude-code) y [Node.js](https://nodejs.org) 18 o más nuevo.

## Usar

Abre Claude Code y escribe la que quieras:

```text
/logo-reveal glitch
/logo-reveal focus
/logo-reveal pixel
/logo-reveal bounce
/logo-reveal dots
```

También puedes escribir "quiero mi logo animado" y Claude te guía paso a paso. Tu video queda en la carpeta `logo-reveal/videos`. El primero tarda unos 4 minutos porque instala lo necesario.

| Animación | Qué hace |
|---|---|
| **Glitch** | Un efecto de TV |
| **Focus** | Una revelación tipo reflector |
| **Pixel** | Un armado en partículas |
| **Bounce** | Un toque divertido |
| **Dots** | Un cierre elegante |

También puedes decirlo todo de una:

```text
/logo-reveal bounce para mi heladería Bombo, fondo verde lima, letra verde oscura, vertical
```

## Usar tu logo

Cuando Claude te pregunte por tu marca, arrastra el archivo de tu logo al chat.

- Tiene que ser PNG o SVG con fondo transparente
- Sale de un solo color, el que tú elijas
- En Bounce y Dots se ve mejor el nombre escrito, porque se mueven letra por letra

Si no tienes el archivo, dile el nombre de tu marca y Claude busca una letra que le vaya.

## Traer las animaciones nuevas

```bash
npx skills update logo-reveal
```

## Licencia

El código es libre, con licencia MIT. Úsalo en tus videos y en los de tus clientes.

Funciona sobre [Remotion](https://www.remotion.dev), que es gratis para personas y empresas de hasta 3 personas. Las empresas más grandes necesitan [su licencia](https://www.remotion.dev/license).

Las letras incluidas, Unbounded y Manrope, tienen licencia SIL Open Font License.

Hecho por [IA Nomads](https://ianomads.com).
