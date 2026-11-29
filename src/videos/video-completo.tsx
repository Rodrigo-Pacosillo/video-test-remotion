import type {FC} from "react";
import {AbsoluteFill, Sequence} from "remotion";
import {theme} from "../theme";
import {RECORRIDO_DURATION_IN_FRAMES, RecorridoDeUnPrompt} from "./recorrido-de-un-prompt";
import {MODELO_DURATION_IN_FRAMES, ModeloVentanaContexto} from "./modelo-ventana-contexto";

type Section = {
  id: string;
  Component: FC<{checkMode?: boolean}>;
  duration: number;
};

/**
 * Video completo: las secciones se apilan en orden. Cada una conserva su audio
 * y su propia línea de tiempo; agregar una sección nueva es sumar una entrada.
 */
const SECTIONS: Section[] = [
  {id: "recorrido-de-un-prompt", Component: RecorridoDeUnPrompt, duration: RECORRIDO_DURATION_IN_FRAMES},
  {id: "modelo-ventana-contexto", Component: ModeloVentanaContexto, duration: MODELO_DURATION_IN_FRAMES},
];

export const VIDEO_COMPLETO_DURATION_IN_FRAMES = SECTIONS.reduce((total, section) => total + section.duration, 0);

export const VideoCompleto: FC<{checkMode?: boolean}> = ({checkMode = false}) => {
  let offset = 0;

  return (
    <AbsoluteFill style={{backgroundColor: theme.colors.bg}}>
      {SECTIONS.map((section) => {
        const from = offset;
        offset += section.duration;
        return (
          <Sequence key={section.id} from={from} durationInFrames={section.duration}>
            <section.Component checkMode={checkMode} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
