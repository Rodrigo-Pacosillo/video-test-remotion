import type {FC} from "react";
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame} from "remotion";
import {Background, Stage, Text} from "../../components/core";
import {ContextWindow, Glyph, TokenBlock, alpha, modelColors} from "../../components/modelo";
import {useLayout} from "../../layout";
import {theme} from "../../theme";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const MiniWindow: FC<{variant: "neutral" | "stale"; striped?: boolean; widthU: number}> = ({variant, striped, widthU}) => {
  const {u} = useLayout();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: u * 0.9,
        padding: u * 1.6,
        borderRadius: u * 1.2,
        border: `${u * 0.18}px solid ${theme.colors.border}`,
        backgroundColor: "rgba(9,13,18,0.7)",
        width: u * widthU,
        boxSizing: "border-box",
      }}
    >
      {Array.from({length: 8}).map((_, index) => (
        <TokenBlock key={index} variant={variant} striped={striped} heightU={9} dim={variant === "neutral"} />
      ))}
    </div>
  );
};

const DistractorBeat: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const appear = spring({frame, fps: 30, config: {damping: 200, mass: 0.8, stiffness: 80}});
  const left = interpolate(frame, [0, 30], [0.35, 1], clamp);

  return (
    <div style={{width: "100%", height: "100%", display: "flex", flexDirection: vertical ? "column" : "row", alignItems: "center", justifyContent: "center", gap: u * 5, opacity: appear}}>
      <div style={{opacity: left}}>
        <MiniWindow variant="neutral" widthU={vertical ? 62 : 60} />
      </div>
      <MiniWindow variant="stale" striped widthU={vertical ? 62 : 60} />
    </div>
  );
};

const FileCard: FC<{name: string; version?: string; bright?: boolean; heightU?: number; widthU?: number}> = ({name, version, bright, heightU = 5, widthU = 30}) => {
  const {u} = useLayout();
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: u * 0.8,
        padding: `${u * 0.9}px ${u * 1.1}px`,
        borderRadius: u * 0.8,
        border: `${u * 0.16}px solid ${alpha(bright ? modelColors.signal : theme.colors.border, 0xcc)}`,
        backgroundColor: theme.colors.surface,
        width: u * widthU,
        height: u * heightU,
        boxSizing: "border-box",
      }}
    >
      <Text token="caption" color={theme.colors.text}>{name}</Text>
      {version ? <Text token="caption" mono color={bright ? modelColors.signal : theme.colors.text2}>{version}</Text> : null}
    </div>
  );
};

const OpenLock: FC = () => {
  const {u} = useLayout();
  return (
    <svg width={u * 4.4} height={u * 4.4} viewBox="0 0 24 24">
      <rect x="5" y="11" width="14" height="9" rx="2" fill="none" stroke={theme.colors.red} strokeWidth="1.8" />
      <path d="M8 11V7a4 4 0 0 1 8 0" fill="none" stroke={theme.colors.red} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="3" y1="21" x2="21" y2="3" stroke={theme.colors.red} strokeWidth="1.6" />
    </svg>
  );
};

const ExamplesBeat: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const appear = spring({frame, fps: 30, config: {damping: 200, mass: 0.8, stiffness: 80}});
  const first = interpolate(frame, [30, 50], [0, 1], clamp);
  const second = interpolate(frame, [100, 120], [0, 1], clamp);
  const third = interpolate(frame, [190, 210], [0, 1], clamp);

  return (
    <div style={{width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", opacity: appear}}>
      <ContextWindow widthU={vertical ? 72 : 104} heightU={vertical ? 48 : 36}>
        <div style={{display: "flex", flexDirection: "column", justifyContent: "space-around", flex: 1, gap: u * 1.5}}>
          <div style={{display: "flex", alignItems: "center", gap: u * 1.6, opacity: first}}>
            <FileCard name="config.ts" version="v1" heightU={11} widthU={vertical ? 22 : 28} />
            <Text token="caption" color={theme.colors.text2}>→</Text>
            <FileCard name="config.ts" version="v3" bright heightU={11} widthU={vertical ? 22 : 28} />
          </div>
          <div style={{display: "flex", alignItems: "center", gap: u * 1.6, opacity: second}}>
            <div style={{position: "relative"}}>
              <FileCard name="A" heightU={11} widthU={vertical ? 21 : 26} />
              <div style={{position: "absolute", right: -u * 2.4, top: u * 2, color: theme.colors.red, rotate: "90deg"}}>
                <Glyph name="arrowDown" sizeU={4.4} />
              </div>
            </div>
            <FileCard name="B" bright heightU={11} widthU={vertical ? 21 : 26} />
          </div>
          <div style={{display: "flex", alignItems: "center", gap: u * 1.6, opacity: third}}>
            <FileCard name="X" heightU={11} widthU={vertical ? 30 : 32} />
            <OpenLock />
          </div>
        </div>
      </ContextWindow>
    </div>
  );
};

const DoubtBeat: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const appear = spring({frame, fps: 30, config: {damping: 200, mass: 0.8, stiffness: 80}});
  const lensX = interpolate(frame, [0, 30, 60, 90, 120, 150], [24, 76, 24, 76, 24, 50], clamp);
  const lensOpacity = interpolate(frame, [0, 20], [0, 1], clamp);
  const mark = interpolate(frame, [96, 118], [0, 1], clamp);

  return (
    <div style={{width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", opacity: appear}}>
      <div style={{position: "relative", display: "flex", gap: u * 7}}>
        <div style={{padding: u * 3, border: `${u * 0.2}px solid ${theme.colors.border}`, borderRadius: u * 1.2}}>
          <FileCard name="config.ts" version="v1" heightU={22} widthU={34} />
        </div>
        <div style={{padding: u * 3, border: `${u * 0.2}px solid ${theme.colors.border}`, borderRadius: u * 1.2}}>
          <FileCard name="config.ts" version="v3" bright heightU={22} widthU={34} />
        </div>
        <div
          style={{
            position: "absolute",
            left: `${lensX}%`,
            top: "50%",
            translate: "-50% -50%",
            width: u * (vertical ? 16 : 20),
            height: u * (vertical ? 16 : 20),
            borderRadius: "50%",
            border: `${u * 0.28}px solid ${alpha(theme.colors.text, 0xdd)}`,
            backgroundColor: alpha(theme.colors.text, 0x12),
            boxShadow: `0 0 ${u * 1.6}px ${alpha(theme.colors.text, 0x33)}`,
            opacity: lensOpacity,
          }}
        />
        <div style={{position: "absolute", left: "50%", top: -u * 7, translate: "-50% 0", opacity: mark, color: theme.colors.amber}}>
          <Glyph name="question" sizeU={6} />
        </div>
      </div>
    </div>
  );
};

export const ObsoletoScene: FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={287}>
      <Background accent={theme.colors.red}>
        <Stage>
          <DistractorBeat />
        </Stage>
      </Background>
    </Sequence>
    <Sequence from={287} durationInFrames={310}>
      <Background accent={theme.colors.red}>
        <Stage>
          <ExamplesBeat />
        </Stage>
      </Background>
    </Sequence>
    <Sequence from={597} durationInFrames={163}>
      <Background accent={theme.colors.red}>
        <Stage focus={{x: 0.14, y: 0.18, w: 0.72, h: 0.64}}>
          <DoubtBeat />
        </Stage>
      </Background>
    </Sequence>
  </AbsoluteFill>
);
