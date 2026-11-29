import type {FC} from "react";
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame} from "remotion";
import {Background, Stage, Text} from "../../components/core";
import {CostBar, Glyph, TokenBlock, alpha, modelColors, type CostSegment} from "../../components/modelo";
import {Icon} from "../../components/ui/Icon";
import {useLayout} from "../../layout";
import {theme} from "../../theme";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const BARS: {segments: readonly CostSegment[]; scale: number}[] = [
  {
    segments: [
      {variant: "user", weight: 1},
      {variant: "assistant", weight: 1},
    ],
    scale: 0.34,
  },
  {
    segments: [
      {variant: "user", weight: 1, dim: true},
      {variant: "assistant", weight: 1, dim: true},
      {variant: "user", weight: 1},
      {variant: "assistant", weight: 1},
    ],
    scale: 0.62,
  },
  {
    segments: [
      {variant: "user", weight: 1, dim: true},
      {variant: "assistant", weight: 1, dim: true},
      {variant: "user", weight: 1, dim: true},
      {variant: "assistant", weight: 1, dim: true},
      {variant: "user", weight: 1},
      {variant: "assistant", weight: 1},
    ],
    scale: 0.92,
  },
];

const CostBeat: FC = () => {
  const frame = useCurrentFrame();
  const {u, fps, orientation} = useLayout();
  const vertical = orientation === "portrait";

  return (
    <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: u * (vertical ? 7 : 6)}}>
      {BARS.map((bar, index) => {
        const enter = spring({frame: frame - index * 34, fps, config: {damping: 200, mass: 0.7, stiffness: 90}});
        return (
          <div key={index} style={{display: "flex", alignItems: "center", gap: u * 2, opacity: enter, width: u * (vertical ? 72 : 110)}}>
            <CostBar segments={bar.segments} scale={bar.scale * enter} maxWidthU={vertical ? 46 : 92} heightU={vertical ? 10 : 9} />
            <div style={{display: "flex", gap: u * 0.4, color: modelColors.signal}}>
              {Array.from({length: index + 1}).map((_, bill) => (
                <Glyph key={bill} name="bill" sizeU={5.4} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Clock: FC<{progress: number; active: boolean}> = ({progress, active}) => {
  const {u} = useLayout();
  const angle = interpolate(progress, [0, 1], [0, 300], clamp);
  return (
    <svg width={u * 12} height={u * 12} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" fill="none" stroke={active ? theme.colors.amber : theme.colors.border} strokeWidth="1.6" />
      <line
        x1="12"
        y1="12"
        x2={12 + 6 * Math.sin((angle * Math.PI) / 180)}
        y2={12 - 6 * Math.cos((angle * Math.PI) / 180)}
        stroke={active ? theme.colors.amber : theme.colors.text2}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
};

const CacheBeat: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";

  const expiring = frame >= 272;
  const edited = frame >= 330;
  const clockProgress = interpolate(frame, [230, 300], [0, 1], clamp);
  const coin = interpolate(frame, [168, 190], [0, 1], clamp);

  const blockWidth = vertical ? 8.6 : 13.5;
  const cacheBlocks = [0, 1, 2, 3];

  return (
    <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: u * 3.4}}>
      <Clock progress={clockProgress} active={expiring} />

      <div style={{position: "relative", display: "flex", gap: u * 0.4}}>
        {cacheBlocks.map((index) => (
          <TokenBlock
            key={`c${index}`}
            variant="cache"
            widthU={blockWidth}
            heightU={vertical ? 18 : 20}
            dashed={edited && index > 0}
            style={{
              opacity: edited && index > 0 ? 0.4 : expiring ? 0.6 : 1,
              backgroundColor: index === 0 && edited ? alpha(theme.colors.red, 0x33) : undefined,
              borderColor: index === 0 && edited ? alpha(theme.colors.red, 0xcc) : undefined,
            }}
          />
        ))}
        <TokenBlock variant="user" widthU={blockWidth} heightU={vertical ? 18 : 20} glow />
        <TokenBlock variant="assistant" widthU={blockWidth} heightU={vertical ? 18 : 20} glow />
        {edited ? (
          <div style={{position: "absolute", left: u * 2, top: -u * 7, color: theme.colors.red}}>
            <Icon name="pencil" size={u * 5} />
          </div>
        ) : null}
      </div>

      <div style={{display: "flex", alignItems: "center", gap: u * 1.2, opacity: coin, color: modelColors.cache}}>
        <Glyph name="coin" sizeU={5.4} />
        <TokenBlock variant="cache" widthU={vertical ? 5 : 6} heightU={4} style={{opacity: 0.75}} />
      </div>
    </div>
  );
};

const StairTriangle: FC<{
  rows: number;
  rowHeightU: number;
  lastRowWidthU: number;
  color: string;
  progress?: number;
}> = ({rows, rowHeightU, lastRowWidthU, color, progress = 1}) => {
  const {u} = useLayout();
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        gap: u * 0.16,
        width: u * lastRowWidthU,
        height: u * rows * rowHeightU,
      }}
    >
      {Array.from({length: rows}).map((_, index) => {
        const visible = (index + 1) / rows <= progress + 0.001;
        return (
          <div
            key={index}
            style={{
              width: `${((index + 1) / rows) * 100}%`,
              height: u * (rowHeightU - 0.16),
              borderRadius: u * 0.14,
              backgroundColor: alpha(color, 0x55),
              border: `${u * 0.08}px solid ${alpha(color, 0xbb)}`,
              opacity: visible ? 1 : 0,
            }}
          />
        );
      })}
    </div>
  );
};

const CountTag: FC<{value: string; color: string; opacity?: number}> = ({value, color, opacity = 1}) => {
  const {u} = useLayout();
  return (
    <div style={{display: "flex", alignItems: "center", gap: u * 0.8, opacity, color}}>
      <Text token="label" mono>{value}</Text>
      <Glyph name="bubble" sizeU={4.2} />
    </div>
  );
};

const ScaleBeat: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const appear = spring({frame, fps: 30, config: {damping: 200, mass: 0.8, stiffness: 80}});
  const label20 = interpolate(frame, [286, 304], [0, 1], clamp);
  const label40 = interpolate(frame, [200, 220], [0, 1], clamp);
  const arrow = interpolate(frame, [300, 322], [0, 1], clamp);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: vertical ? "column" : "row",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: u * (vertical ? 5 : 9),
        opacity: appear,
      }}
    >
      <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: u * 1.4}}>
        <StairTriangle rows={20} rowHeightU={vertical ? 0.9 : 1.3} lastRowWidthU={vertical ? 34 : 38} color={modelColors.user} progress={frame / 60} />
        <CountTag value="20" color={theme.colors.text2} opacity={label20} />
      </div>
      <div style={{display: "flex", alignItems: "center", justifyContent: "center", opacity: arrow, paddingBottom: vertical ? u * 6 : u * 10}}>
        <div style={{rotate: vertical ? "90deg" : "0deg", color: modelColors.assistant}}>
          <Glyph name="doubleArrow" sizeU={7} />
        </div>
      </div>
      <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: u * 1.4}}>
        <StairTriangle rows={40} rowHeightU={vertical ? 0.9 : 1.3} lastRowWidthU={vertical ? 62 : 76} color={theme.colors.red} progress={frame / 100} />
        <CountTag value="40" color={theme.colors.text2} opacity={label40} />
      </div>
    </div>
  );
};

const CompareBeat: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const appear = spring({frame, fps: 30, config: {damping: 200, mass: 0.8, stiffness: 80}});
  const shortLabel = interpolate(frame, [112, 132], [0, 1], clamp);

  return (
    <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: u * 3, opacity: appear}}>
      <div style={{display: "flex", flexDirection: vertical ? "column" : "row", alignItems: "flex-end", justifyContent: "center", gap: u * (vertical ? 4 : 9)}}>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: u * 1.2}}>
          <StairTriangle rows={20} rowHeightU={vertical ? 1.1 : 1.4} lastRowWidthU={vertical ? 40 : 40} color={theme.colors.red} progress={frame / 50} />
          <CountTag value="1" color={theme.colors.text2} />
        </div>
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: u * 1.2, opacity: shortLabel}}>
          <div style={{display: "grid", gridTemplateColumns: "repeat(5, auto)", gap: u * 1.1}}>
            {Array.from({length: 10}).map((_, index) => (
              <StairTriangle key={index} rows={3} rowHeightU={vertical ? 1.1 : 1.4} lastRowWidthU={vertical ? 7 : 7} color={modelColors.signal} progress={1} />
            ))}
          </div>
          <CountTag value="10" color={modelColors.signal} />
        </div>
      </div>

      <div style={{display: "flex", flexDirection: "column", gap: u * 0.8, width: u * (vertical ? 60 : 96)}}>
        <div style={{display: "flex", alignItems: "center", gap: u * 1.2}}>
          <div style={{height: u * 3, flex: 2.1, borderRadius: u * 0.4, backgroundColor: alpha(theme.colors.red, 0x88)}} />
        </div>
        <div style={{display: "flex", alignItems: "center", gap: u * 1.2}}>
          <div style={{height: u * 3, flex: 0.6, borderRadius: u * 0.4, backgroundColor: alpha(modelColors.signal, 0x88)}} />
        </div>
      </div>
    </div>
  );
};

export const CostoScene: FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={350}>
      <Background accent={modelColors.assistant}>
        <Stage>
          <CostBeat />
        </Stage>
      </Background>
    </Sequence>
    <Sequence from={350} durationInFrames={420}>
      <Background accent={modelColors.cache}>
        <Stage>
          <CacheBeat />
        </Stage>
      </Background>
    </Sequence>
    <Sequence from={770} durationInFrames={340}>
      <Background accent={theme.colors.red}>
        <Stage>
          <ScaleBeat />
        </Stage>
      </Background>
    </Sequence>
    <Sequence from={1110} durationInFrames={297}>
      <Background accent={modelColors.signal}>
        <Stage>
          <CompareBeat />
        </Stage>
      </Background>
    </Sequence>
  </AbsoluteFill>
);
