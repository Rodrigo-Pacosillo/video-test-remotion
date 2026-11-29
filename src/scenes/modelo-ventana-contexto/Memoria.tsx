import type {FC} from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {Background, Stage} from "../../components/core";
import {ModelGlass, TokenBlock, modelColors} from "../../components/modelo";
import {useLayout} from "../../layout";
import conversation from "../../../data/modelo-ventana-contexto/fixtures/conversation.json";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const TURNS = [
  {fillUp: [110, 135], hold: [135, 160], drain: [160, 182]},
  {fillUp: [260, 282], hold: [282, 290], drain: [290, 315]},
  {fillUp: [390, 405], hold: [405, 414], drain: [414, 434]},
] as const;

const PACKETS = [
  {from: 70, to: 110, count: 1},
  {from: 215, to: 260, count: 3},
  {from: 360, to: 390, count: 5},
] as const;

const visibleCountAt = (frame: number) => {
  if (frame < 190) return frame >= 140 ? 2 : 1;
  if (frame < 345) return frame >= 290 ? 4 : frame >= 195 ? 3 : 2;
  return frame >= 415 ? 6 : frame >= 348 ? 5 : 4;
};

const fillAt = (frame: number) => {
  for (const turn of TURNS) {
    const [upStart, upEnd] = turn.fillUp;
    const [holdStart, holdEnd] = turn.hold;
    const [downStart, downEnd] = turn.drain;
    if (frame >= upStart && frame < upEnd) {
      return interpolate(frame, [upStart, upEnd], [0, 1], clamp);
    }
    if (frame >= holdStart && frame < holdEnd) return 1;
    if (frame >= downStart && frame < downEnd) {
      return interpolate(frame, [downStart, downEnd], [1, 0], clamp);
    }
  }
  return 0;
};

const StackList: FC<{count: number; widthU: number; heightU: number; opacity?: number}> = ({
  count,
  widthU,
  heightU,
  opacity = 1,
}) => {
  const {u} = useLayout();
  return (
    <div style={{display: "flex", flexDirection: "column", gap: u * 0.5, width: u * widthU, opacity}}>
      {conversation.slice(0, count).map((item, index) => (
        <TokenBlock
          key={index}
          variant={item.role === "user" ? "user" : "assistant"}
          text={item.text}
          widthU={widthU}
          heightU={heightU}
          fontSize="caption"
          style={{justifyContent: "flex-start", paddingLeft: u * 0.9, paddingRight: u * 0.9}}
        />
      ))}
    </div>
  );
};

/**
 * Escena 3 · El modelo no recuerda nada.
 * La pila completa viaja en cada turno; el vaso se llena, responde y queda
 * igual de vacío que al principio.
 */
export const MemoriaScene: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";

  const stackWidth = vertical ? 64 : 52;
  const stackHeight = vertical ? 4.6 : 5;
  const modelWidth = vertical ? 40 : 34;
  const modelHeight = vertical ? 30 : 38;

  const stackLeft = vertical ? 5 : 4;
  const stackTop = vertical ? 66 : 20;
  const modelLeft = vertical ? (74 - modelWidth) / 2 : 104;
  const modelTop = vertical ? 12 : 22;

  const travelX = modelLeft - stackLeft;
  const travelY = modelTop + modelHeight / 2 - (stackTop + 14);

  const packet = PACKETS.find((item) => frame >= item.from && frame <= item.to);
  const packetProgress = packet ? interpolate(frame, [packet.from, packet.to], [0, 1], clamp) : 0;
  const packetOpacity = packet ? 0.62 : 0;

  const draining = TURNS.some((turn) => frame >= turn.drain[0] && frame < turn.drain[1]);

  return (
    <Background accent={modelColors.assistant}>
      <Stage>
        <div style={{position: "relative", width: "100%", height: "100%"}}>
          <div style={{position: "absolute", left: u * stackLeft, top: u * stackTop, width: u * stackWidth}}>
            <StackList count={visibleCountAt(frame)} widthU={stackWidth} heightU={stackHeight} />
            {packet ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  translate: `${travelX * packetProgress * u}px ${travelY * packetProgress * u}px`,
                  opacity: packetOpacity,
                  zIndex: 2,
                }}
              >
                <StackList count={packet.count} widthU={stackWidth} heightU={stackHeight} />
              </div>
            ) : null}
          </div>

          <div style={{position: "absolute", left: u * modelLeft, top: u * modelTop}}>
            <ModelGlass fill={fillAt(frame)} widthU={modelWidth} heightU={modelHeight} draining={draining} />
          </div>
        </div>
      </Stage>
    </Background>
  );
};
