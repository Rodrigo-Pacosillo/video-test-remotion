import type {FC} from "react";
import {AbsoluteFill, Sequence, staticFile} from "remotion";
import {Audio} from "@remotion/media";
import {CheckModeContext} from "../components/core";
import {theme} from "../theme";
import {TokensScene} from "../scenes/modelo-ventana-contexto/Tokens";
import {VentanaScene} from "../scenes/modelo-ventana-contexto/Ventana";
import {MemoriaScene} from "../scenes/modelo-ventana-contexto/Memoria";
import {CostoScene} from "../scenes/modelo-ventana-contexto/Costo";
import {DegradacionScene} from "../scenes/modelo-ventana-contexto/Degradacion";
import {AtencionScene} from "../scenes/modelo-ventana-contexto/Atencion";
import {PosicionScene} from "../scenes/modelo-ventana-contexto/Posicion";
import {ObsoletoScene} from "../scenes/modelo-ventana-contexto/Obsoleto";
import {ReglaScene} from "../scenes/modelo-ventana-contexto/Regla";

type Scene = {from: number; duration: number; Component: FC};

/**
 * La sección sigue los párrafos narrados: cada escena empieza donde la voz
 * cambia de idea. Los tiempos salen de `words.json`, no de una proporción.
 */
const SCENES: Scene[] = [
  {from: 0, duration: 594, Component: TokensScene},
  {from: 594, duration: 737, Component: VentanaScene},
  {from: 1331, duration: 554, Component: MemoriaScene},
  {from: 1885, duration: 1407, Component: CostoScene},
  {from: 3292, duration: 301, Component: DegradacionScene},
  {from: 3593, duration: 761, Component: AtencionScene},
  {from: 4354, duration: 645, Component: PosicionScene},
  {from: 4999, duration: 760, Component: ObsoletoScene},
  {from: 5759, duration: 538, Component: ReglaScene},
];

export const MODELO_DURATION_IN_FRAMES = 6297;

type Props = {
  checkMode?: boolean;
};

/** Sección "El modelo": una sola línea de tiempo para 16:9 y 9:16. */
export const ModeloVentanaContexto: FC<Props> = ({checkMode = false}) => {
  return (
    <CheckModeContext.Provider value={checkMode}>
      <AbsoluteFill style={{backgroundColor: theme.colors.bg}}>
        <Audio src={staticFile("audio/modelo.wav")} />
        {SCENES.map((scene, index) => (
          <Sequence key={index} from={scene.from} durationInFrames={scene.duration}>
            <scene.Component />
          </Sequence>
        ))}
      </AbsoluteFill>
    </CheckModeContext.Provider>
  );
};
