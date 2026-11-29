import type {FC} from "react";
import {interpolate, random, useCurrentFrame} from "remotion";
import {Background, Stage, Text} from "../../components/core";
import {AttentionField, Glyph, TokenBlock, alpha, modelColors, type AttentionPoint} from "../../components/modelo";
import {useLayout} from "../../layout";
import {theme} from "../../theme";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const SPARSE: readonly AttentionPoint[] = Array.from({length: 8}).map((_, index) => {
  const angle = (index / 8) * Math.PI * 2 - Math.PI / 2;
  return {x: 50 + Math.cos(angle) * 41, y: 50 + Math.sin(angle) * 36};
});

const DENSE: readonly AttentionPoint[] = Array.from({length: 144}).map((_, index) => {
  const column = index % 16;
  const row = Math.floor(index / 16);
  return {
    x: ((column + 0.5) / 16) * 100 + (random(index * 3 + 1) - 0.5) * 3,
    y: ((row + 0.5) / 9) * 100 + (random(index * 3 + 2) - 0.5) * 3,
  };
});

/** Escena 6 · La atención se diluye. */
export const AtencionScene: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";

  const dense = interpolate(frame, [238, 330], [0, 1], clamp);
  const sparseOpacity = 1 - dense;
  const strength = interpolate(frame, [0, 330, 470], [1, 0.55, 0.06], clamp);
  const huge = interpolate(frame, [236, 258], [0, 1], clamp);
  const instruction = interpolate(frame, [300, 322], [0, 1], clamp);
  const zoom = interpolate(frame, [560, 620], [0, 1], clamp);

  const fieldWidth = vertical ? 72 : 120;
  const fieldHeight = vertical ? 62 : 54;

  const focus = {
    x: 0.36 * zoom,
    y: 0.28 * zoom,
    w: 1 - 0.5 * zoom,
    h: 1 - 0.5 * zoom,
  };

  return (
    <Background accent={modelColors.system}>
      <Stage focus={focus}>
        <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
          <div style={{position: "relative", width: u * fieldWidth, height: u * fieldHeight}}>
            {dense < 1 ? (
              <div style={{position: "absolute", inset: 0, opacity: sparseOpacity}}>
                <AttentionField targets={SPARSE} strength={strength} center={{x: 50, y: 50}} opacity={0.55} />
                {SPARSE.map((point, index) => (
                  <div key={index} style={{position: "absolute", left: `${point.x}%`, top: `${point.y}%`, translate: "-50% -50%"}}>
                    <TokenBlock variant={index % 3 === 0 ? "user" : "assistant"} widthU={vertical ? 10 : 13} heightU={6} dim={index > 2} />
                  </div>
                ))}
              </div>
            ) : null}

            <div style={{position: "absolute", inset: 0, opacity: dense}}>
              <AttentionField targets={DENSE.filter((_, index) => index % 4 === 0)} strength={strength} center={{x: 50, y: 50}} opacity={0.18} />
              {DENSE.map((point, index) => (
                <div
                  key={index}
                  style={{
                    position: "absolute",
                    left: `${point.x}%`,
                    top: `${point.y}%`,
                    width: u * (vertical ? 1.5 : 1.3),
                    height: u * (vertical ? 1.5 : 1.3),
                    translate: "-50% -50%",
                    borderRadius: u * 0.18,
                    backgroundColor: alpha(index % 5 === 0 ? modelColors.assistant : theme.colors.text2, 0x55),
                  }}
                />
              ))}
            </div>

            <div style={{position: "absolute", left: "50%", top: "50%", translate: "-50% -50%"}}>
              <TokenBlock variant="user" widthU={vertical ? 15 : 17} heightU={7} glow />
            </div>

            <div style={{position: "absolute", left: "64%", top: "58%", opacity: instruction, display: "flex", flexDirection: "column", alignItems: "center", gap: u * 1}}>
              <div style={{color: modelColors.signal}}>
                <Glyph name="spark" sizeU={5} />
              </div>
              <TokenBlock variant="user" widthU={vertical ? 13 : 15} heightU={5.4} glow />
            </div>

            <div style={{position: "absolute", right: 0, bottom: 0, opacity: huge * (1 - zoom)}}>
              <Text token="label" mono color={theme.colors.text2}>200k</Text>
            </div>
          </div>
        </div>
      </Stage>
    </Background>
  );
};
