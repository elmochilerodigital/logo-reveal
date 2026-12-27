import React from "react";
import { Composition, registerRoot } from "remotion";
import datos from "../logo.json";
import { animaciones } from "./animaciones";
import { CUADROS } from "./comun";
import { LogoReveal } from "./LogoReveal";

const FORMATOS = { horizontal: [1920, 1080], vertical: [1080, 1920], cuadrado: [1080, 1080] };
registerRoot(() => <>
  {Object.keys(animaciones).flatMap((animacion) => Object.entries(FORMATOS).map(([formato, [w, h]]) => (
    <Composition key={animacion + formato} id={`${animacion}-${formato}`} component={LogoReveal as any} width={w} height={h} fps={30} durationInFrames={CUADROS} defaultProps={{ ...datos, animacion }} />
  )))}
</>);
