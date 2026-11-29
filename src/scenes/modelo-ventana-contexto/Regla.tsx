import type {FC} from "react";
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame} from "remotion";
import {Background, Stage, Text} from "../../components/core";
import {ContextWindow, Glyph, TokenBlock, alpha, modelColors} from "../../components/modelo";
import {useLayout} from "../../layout";
import {theme} from "../../theme";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

/** La falsa regla: una sola conversación, un solo bloque, tachada. */
const FakeRuleBeat: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const appear = spring({frame, fps: 30, config: {damping: 200, mass: 0.8, stiffness: 80}});
  const strike = interpolate(frame, [38, 66], [0, 1], clamp);
  const fade = interpolate(frame, [112, 132], [1, 0.25], clamp);

  return (
    <div style={{width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", opacity: appear * fade}}>
      <div style={{position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: u * 3}}>
        <div style={{display: "flex", alignItems: "center", gap: u * 1, color: theme.colors.text2}}>
          <Text token="label" mono>1</Text>
          <Glyph name="bubble" sizeU={5} />
        </div>
        <ContextWindow widthU={vertical ? 64 : 96} heightU={vertical ? 24 : 30}>
          <TokenBlock variant="neutral" heightU={vertical ? 18 : 22} style={{opacity: 0.7}} />
        </ContextWindow>
        <div style={{position: "absolute", top: "36%", color: theme.colors.red, opacity: 0.6 + 0.4 * strike}}>
          <Glyph name="slash" sizeU={22} strokeWidth={1.4} />
        </div>
        <div
          style={{
            position: "absolute",
            top: "62%",
            left: "18%",
            height: u * 0.6,
            width: `${strike * 64}%`,
            backgroundColor: theme.colors.red,
            borderRadius: u * 0.3,
          }}
        />
      </div>
    </div>
  );
};

const RealRuleBeat: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const appear = spring({frame, fps: 30, config: {damping: 200, mass: 0.8, stiffness: 80}});
  const widthU = vertical ? 72 : 112;

  return (
    <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: u * 3, opacity: appear}}>
      <div style={{display: "flex", width: u * widthU, justifyContent: "space-between", paddingLeft: u * 6, paddingRight: u * 24}}>
        <div style={{color: modelColors.signal}}>
          <Glyph name="spark" sizeU={6} />
        </div>
        <div style={{color: theme.colors.red}}>
          <Glyph name="weight" sizeU={6} />
        </div>
      </div>
      <ContextWindow widthU={widthU} heightU={vertical ? 18 : 20}>
        {Array.from({length: 10}).map((_, index) => {
          const signal = index < 6;
          return (
            <TokenBlock
              key={index}
              variant={signal ? "signal" : "stale"}
              heightU={vertical ? 13 : 14}
              glow={signal}
              striped={!signal}
              dim={!signal}
              style={{opacity: signal ? 0.95 : 0.5}}
            />
          );
        })}
      </ContextWindow>
    </div>
  );
};

const CutBeat: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const appear = spring({frame, fps: 30, config: {damping: 200, mass: 0.8, stiffness: 80}});
  const cut = interpolate(frame, [36, 66], [0, 1], clamp);
  const moved = interpolate(frame, [70, 110], [0, 1], clamp);
  const question = interpolate(frame, [108, 130], [0, 1], clamp);
  const widthU = vertical ? 68 : 104;

  return (
    <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: u * 5, opacity: appear}}>
      <div style={{position: "relative", width: u * widthU}}>
        <div style={{display: "flex", gap: u * (0.4 + cut * 6)}}>
          {Array.from({length: 6}).map((_, index) => {
            const rightHalf = index >= 3;
            return (
              <TokenBlock
                key={index}
                variant={index % 2 === 0 ? "user" : "assistant"}
                heightU={16}
                style={{opacity: rightHalf ? 1 - moved : 1}}
              />
            );
          })}
        </div>
        <div style={{position: "absolute", left: "50%", top: -u * 9, translate: "-50% 0", opacity: frame > 30 && frame < 78 ? 1 : 0, color: theme.colors.text}}>
          <Glyph name="scissors" sizeU={9} />
        </div>
      </div>

      <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: u * 1}}>
        <div style={{width: 0, height: u * 6, borderLeft: `${u * 0.2}px dashed ${alpha(theme.colors.amber, 0.8)}`, opacity: question}} />
        <ContextWindow widthU={widthU} heightU={16}>
          {Array.from({length: 3}).map((_, index) => (
            <TokenBlock key={index} variant="neutral" heightU={11} style={{opacity: 0.6 * moved}} />
          ))}
        </ContextWindow>
        <div style={{color: theme.colors.amber, opacity: question}}>
          <Glyph name="question" sizeU={5.4} />
        </div>
      </div>
    </div>
  );
};

const BalanceBeat: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const appear = spring({frame, fps: 30, config: {damping: 200, mass: 0.8, stiffness: 80}});
  const slide = interpolate(frame, [20, 120], [0.1, 0.86], clamp);
  const fade = interpolate(frame, [146, 163], [1, 0], clamp);
  const widthU = vertical ? 66 : 96;

  return (
    <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: u * 4, opacity: appear * fade}}>
      <div style={{display: "flex", gap: u * 0.5, width: u * widthU, justifyContent: "center"}}>
        {Array.from({length: 10}).map((_, index) => (
          <TokenBlock
            key={index}
            variant={index < 6 ? "signal" : "stale"}
            heightU={11}
            dim={index >= 6}
            style={{opacity: slide * 1.2 > index / 10 ? 1 : 0.15}}
          />
        ))}
      </div>

      <div style={{position: "relative", width: u * widthU}}>
        <div
          style={{
            height: u * 9,
            borderRadius: u * 4.5,
            background: `linear-gradient(90deg, ${alpha(modelColors.signal, 0xcc)}, ${alpha(theme.colors.amber, 0xbb)}, ${alpha(theme.colors.red, 0xcc)})`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: `${slide * 100}%`,
            top: "50%",
            translate: "-50% -50%",
            width: u * 8,
            height: u * 8,
            borderRadius: "50%",
            border: `${u * 0.5}px solid ${theme.colors.text}`,
            backgroundColor: theme.colors.bg,
          }}
        />
        <div style={{position: "absolute", left: `${0.62 * 100}%`, top: -u * 2, bottom: -u * 2, width: u * 0.18, backgroundColor: alpha(theme.colors.text, 0.7)}} />
      </div>

      <div style={{display: "flex", width: u * widthU, justifyContent: "space-between"}}>
        <div style={{color: modelColors.signal}}>
          <Glyph name="spark" sizeU={6} />
        </div>
        <div style={{color: theme.colors.red}}>
          <Glyph name="weight" sizeU={6} />
        </div>
      </div>
    </div>
  );
};

export const ReglaScene: FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <Sequence durationInFrames={135}>
        <Background accent={theme.colors.red}>
          <Stage>
            <FakeRuleBeat />
          </Stage>
        </Background>
      </Sequence>
      <Sequence from={135} durationInFrames={107}>
        <Background accent={modelColors.signal}>
          <Stage>
            <RealRuleBeat />
          </Stage>
        </Background>
      </Sequence>
      <Sequence from={242} durationInFrames={133}>
        <Background accent={theme.colors.amber}>
          <Stage>
            <CutBeat />
          </Stage>
        </Background>
      </Sequence>
      <Sequence from={375} durationInFrames={163}>
        <Background accent={modelColors.signal}>
          <Stage>
            <BalanceBeat />
          </Stage>
        </Background>
      </Sequence>
      <AbsoluteFill style={{backgroundColor: theme.colors.bg, opacity: interpolate(frame, [520, 538], [0, 1], clamp)}} />
    </AbsoluteFill>
  );
};
