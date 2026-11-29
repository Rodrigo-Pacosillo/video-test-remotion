import type {FC} from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {Background, Stage} from "../../components/core";
import {ContextWindow, Glyph, TokenBlock, alpha, modelColors} from "../../components/modelo";
import {useLayout} from "../../layout";
import {theme} from "../../theme";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const UserScreen: FC<{appear: number; blocks: number; vertical: boolean}> = ({appear, blocks, vertical}) => {
  const {u} = useLayout();
  return (
    <div style={{display: "flex", flexDirection: "column", gap: u * 0.9, width: u * (vertical ? 46 : 30), opacity: appear}}>
      <div style={{display: "flex", alignItems: "center", gap: u * 0.8, color: theme.colors.text2}}>
        <Glyph name="person" sizeU={4.2} />
        <Glyph name="eye" sizeU={4.2} />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: u * 0.5,
          padding: u * 1.1,
          borderRadius: u * 1.1,
          border: `${u * 0.18}px solid ${theme.colors.border}`,
          backgroundColor: theme.colors.surface,
        }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((index) => (
          <TokenBlock key={index} variant="assistant" heightU={vertical ? 3.4 : 2.8} style={{opacity: blocks}} />
        ))}
      </div>
    </div>
  );
};

/**
 * Escena 2 · La ventana de contexto y cómo se llena.
 * Sin etiquetas: el contenedor, el color y el icono de ojo tachado explican
 * entrada, salida, razonamiento invisible y tope.
 */
export const VentanaScene: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";

  const windowWidth = vertical ? 72 : 112;
  const blockWidth = vertical ? 4.2 : 8.4;
  const reasoningWidth = vertical ? 3.4 : 6.4;
  const greenCount = vertical ? 5 : 4;
  const orangeCount = vertical ? 4 : 3;
  const reasoningCount = 3;

  const appearAt = (index: number) => interpolate(frame, [64 + index * 6, 76 + index * 6], [0, 1], clamp);
  const orangeAt = (index: number) => interpolate(frame, [212 + index * 6, 224 + index * 6], [0, 1], clamp);
  const reasoningAt = (index: number) => interpolate(frame, [398 + index * 7, 412 + index * 7], [0, 1], clamp);

  const screenAppear = interpolate(frame, [0, 18], [0.7, 1], clamp);
  const screenBlocks = interpolate(frame, [430, 452], [0, 1], clamp);
  const reasoningKey = interpolate(frame, [424, 440], [0, 1], clamp);
  const capAppear = interpolate(frame, [638, 656], [0, 1], clamp);

  return (
    <Background accent={modelColors.system}>
      <Stage>
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: vertical ? "column" : "row",
            alignItems: "center",
            justifyContent: "center",
            gap: u * (vertical ? 3.5 : 4),
          }}
        >
          <div style={{display: "flex", flexDirection: "column", gap: u * 2.6, width: u * windowWidth}}>
            <ContextWindow widthU={windowWidth} heightU={vertical ? 30 : 34}>
              {Array.from({length: greenCount}).map((_, index) => (
                <TokenBlock
                  key={`g${index}`}
                  variant="user"
                  widthU={blockWidth}
                  heightU={vertical ? 24 : 28}
                  style={{opacity: appearAt(index), translate: `0 ${(1 - appearAt(index)) * u * 2}px`}}
                />
              ))}
              {Array.from({length: reasoningCount}).map((_, index) => {
                if (frame < 392) return null;
                const local = reasoningAt(index);
                return (
                  <TokenBlock
                    key={`r${index}`}
                    variant="reasoning"
                    dashed
                    widthU={reasoningWidth}
                    heightU={vertical ? 24 : 28}
                    style={{opacity: 0.85 * local}}
                  />
                );
              })}
              {Array.from({length: orangeCount}).map((_, index) => (
                <TokenBlock
                  key={`o${index}`}
                  variant="assistant"
                  widthU={blockWidth}
                  heightU={vertical ? 24 : 28}
                  style={{opacity: orangeAt(index), translate: `0 ${(1 - orangeAt(index)) * u * 2}px`}}
                />
              ))}
              <div style={{flex: 1, position: "relative", display: "flex", alignItems: "center", justifyContent: "flex-start"}}>
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: u * 0.22,
                    backgroundColor: alpha(theme.colors.red, 0xcc),
                    opacity: capAppear,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: u * 2.2,
                    height: u * 0.18,
                    backgroundColor: alpha(theme.colors.red, 0xcc),
                    opacity: capAppear,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    bottom: 0,
                    width: u * 2.2,
                    height: u * 0.18,
                    backgroundColor: alpha(theme.colors.red, 0xcc),
                    opacity: capAppear,
                  }}
                />
              </div>
            </ContextWindow>

            <div style={{display: "flex", alignItems: "center", gap: u * 1.2, opacity: reasoningKey, color: theme.colors.text2}}>
              <TokenBlock variant="reasoning" dashed widthU={5} heightU={5} />
              <Glyph name="eyeOff" sizeU={5} />
            </div>
          </div>

          <UserScreen appear={screenAppear} blocks={screenBlocks} vertical={vertical} />
        </div>
      </Stage>
    </Background>
  );
};
