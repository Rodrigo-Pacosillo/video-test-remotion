import type {FC} from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {Background, Stage} from "../../components/core";
import {ContextWindow, CurvePlot, Glyph, TokenBlock, alpha, modelColors, type CurvePoint} from "../../components/modelo";
import {useLayout} from "../../layout";
import {theme} from "../../theme";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const QUALITY: readonly CurvePoint[] = [
  {x: 0, y: 0.1},
  {x: 0.22, y: 0.12},
  {x: 0.4, y: 0.24},
  {x: 0.58, y: 0.42},
  {x: 0.78, y: 0.58},
  {x: 1, y: 0.68},
];

const SLOTS = 12;
const MARKER = 0.55;

/** Escena 5 · Se degrada bastante antes de llenarse. */
export const DegradacionScene: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const widthU = vertical ? 72 : 112;

  const fill = interpolate(frame, [10, 220], [0.08, MARKER], clamp);
  const cabe = interpolate(frame, [150, 170], [0, 1], clamp);
  const rinde = interpolate(frame, [208, 228], [0, 1], clamp);
  const markerX = MARKER * 100;

  return (
    <Background accent={theme.colors.amber}>
      <Stage>
        <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: u * 3.4}}>
          <div style={{position: "relative", width: u * widthU, height: u * (vertical ? 32 : 30)}}>
            <CurvePlot points={QUALITY} color={theme.colors.amber} strokeU={0.6} />
            <div style={{position: "absolute", left: 0, top: 0, color: theme.colors.text2, opacity: 0.55}}>
              <Glyph name="gauge" sizeU={5.4} />
            </div>
            <div
              style={{
                position: "absolute",
                left: `${markerX}%`,
                top: 0,
                bottom: 0,
                width: u * 0.16,
                borderLeft: `${u * 0.16}px dashed ${alpha(theme.colors.text, 0x66)}`,
              }}
            />
            <div style={{position: "absolute", left: `${markerX + 1.5}%`, top: "34%", display: "flex", alignItems: "center", gap: u * 0.7, opacity: rinde, color: theme.colors.amber}}>
              <Glyph name="arrowDown" sizeU={5} />
            </div>
          </div>

          <ContextWindow widthU={widthU} heightU={vertical ? 16 : 14}>
            {Array.from({length: SLOTS}).map((_, index) => {
              const threshold = (index + 0.5) / SLOTS;
              const visible = threshold <= fill;
              return <TokenBlock key={index} variant={index % 2 === 0 ? "user" : "assistant"} heightU={vertical ? 10 : 9} style={{opacity: visible ? 1 : 0}} />;
            })}
          </ContextWindow>

          <div style={{display: "flex", alignItems: "center", gap: u * 4}}>
            <div style={{color: modelColors.user, opacity: cabe}}>
              <Glyph name="check" sizeU={7} />
            </div>
            <div style={{color: theme.colors.amber, opacity: rinde}}>
              <Glyph name="arrowDown" sizeU={7} />
            </div>
          </div>
        </div>
      </Stage>
    </Background>
  );
};
