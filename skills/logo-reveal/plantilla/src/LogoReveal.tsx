import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, cancelRender, continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import { animaciones } from "./animaciones";
import { CUADROS, Datos, Marca } from "./comun";
import { cargaMarca } from "./marca";

export const LogoReveal: React.FC<Datos & { animacion: string }> = ({ animacion, ...d }) => {
  const { width: W, height: H, fps } = useVideoConfig(), f = Math.min(CUADROS - 1, (useCurrentFrame() * 30) / fps);
  const lienzo = useRef<HTMLCanvasElement>(null), [m, setM] = useState<Marca | null>(null), [espera] = useState(() => delayRender("Cargando el logo"));
  const llave = JSON.stringify(d);
  useEffect(() => { cargaMarca(d).then(setM).catch(cancelRender); }, [llave]); // eslint-disable-line
  useLayoutEffect(() => {
    if (!m || !lienzo.current) return;
    const a = animaciones[animacion], vertical = H > W, c = lienzo.current.getContext("2d")!;
    // un logo muy alto se limita por la altura
    const w = Math.min(W * (d.ancho ?? (vertical ? a.anchoVertical : a.ancho)), (H * (vertical ? 0.3 : 0.36) * m.w) / m.h), k = w / m.w, h = m.h * k;
    c.setTransform(1, 0, 0, 1, 0, 0);
    a.pinta({ c, f, W, H, vertical, m, d, w, h, k, px: (W - w) / 2, py: (H - h) / 2 });
    continueRender(espera);
  });
  return <AbsoluteFill><canvas ref={lienzo} width={W} height={H} /></AbsoluteFill>;
};
