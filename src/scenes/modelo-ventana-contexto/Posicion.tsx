import type {FC} from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {Background, Stage} from "../../components/core";
import {ContextWindow, CurvePlot, Glyph, TokenBlock, alpha, modelColors, type CurvePoint} from "../../components/modelo";
import {Icon} from "../../components/ui/Icon";
import {useLayout} from "../../layout";
import {theme} from "../../theme";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const U_CURVE: readonly CurvePoint[] = [
  {x: 0, y: 0.12},
  {x: 0.2, y: 0.3},
  {x: 0.4, y: 0.56},
  {x: 0.5, y: 0.64},
  {x: 0.6, y: 0.56},
  {x: 0.8, y: 0.3},
  {x: 1, y: 0.12},
];

const FLAT_CURVE: readonly CurvePoint[] = [
  {x: 0, y: 0.26},
  {x: 0.25, y: 0.36},
  {x: 0.5, y: 0.44},
  {x: 0.75, y: 0.36},
  {x: 1, y: 0.26},
];

const SLOTS = 15;

/** Escena 7 · No todo pesa igual: inicio, medio y final. */
export const PosicionScene: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const widthU = vertical ? 72 : 112;

  const anchor = interpolate(frame, [112, 132], [0, 1], clamp);
  const immediate = interpolate(frame, [184, 204], [0, 1], clamp);
  const weak = interpolate(frame, [400, 420], [0, 1], clamp);
  const recent = interpolate(frame, [458, 478], [0, 1], clamp);

  const blockX = interpolate(frame, [0, 120, 186, 400, 460], [8, 8, 88, 50, 50], clamp);
  const blockOpacity = interpolate(frame, [0, 110, 400, 440], [0.5, 1, 1, 0.3], clamp);

  return (
    <Background accent={modelColors.system}>
      <Stage>
        <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: u * 2.6}}>
          <div style={{position: "relative", width: u * widthU, height: u * (vertical ? 28 : 24)}}>
            <CurvePlot points={U_CURVE} color={modelColors.system} strokeU={0.6} />
            <CurvePlot points={FLAT_CURVE} color={theme.colors.text2} strokeU={0.45} dashed opacity={recent * 0.75} />
            <div style={{position: "absolute", left: `${blockX}%`, bottom: 0, translate: "-50% 0", opacity: blockOpacity}}>
              <TokenBlock variant="signal" widthU={vertical ? 8 : 9} heightU={3.6} glow />
            </div>
          </div>

          <div style={{display: "flex", width: u * widthU, justifyContent: "space-between", alignItems: "center", color: theme.colors.text2}}>
            <div style={{opacity: anchor, color: modelColors.system}}>
              <Glyph name="anchor" sizeU={7} />
            </div>
            <div style={{opacity: immediate, color: modelColors.assistant}}>
              <Icon name="arrow-right" size={u * 7} />
            </div>
          </div>

          <div style={{position: "relative", width: u * widthU}}>
            <ContextWindow widthU={widthU} heightU={vertical ? 16 : 14}>
              {Array.from({length: SLOTS}).map((_, index) => {
                const zone = index < 5 ? "start" : index > 9 ? "end" : "middle";
                const variant = zone === "start" ? "system" : zone === "end" ? "assistant" : "neutral";
                return <TokenBlock key={index} variant={variant} heightU={vertical ? 10 : 9} dim={zone === "middle"} style={{opacity: zone === "middle" ? 0.5 - 0.2 * weak : 0.95}} />;
              })}
              <div style={{position: "absolute", left: "33%", top: 0, bottom: 0, width: u * 0.14, backgroundColor: alpha(theme.colors.text, 0x44)}} />
              <div style={{position: "absolute", left: "66%", top: 0, bottom: 0, width: u * 0.14, backgroundColor: alpha(theme.colors.text, 0x44)}} />
              <div style={{position: "absolute", left: "33%", right: "34%", top: 0, bottom: 0, backgroundColor: alpha(theme.colors.bg, 0x77 * weak)}} />
            </ContextWindow>
          </div>
        </div>
      </Stage>
    </Background>
  );
};
