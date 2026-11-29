import type {FC} from "react";
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame} from "remotion";
import {Background, Stage, Text} from "../../components/core";
import {TokenBlock, Glyph, alpha, modelColors} from "../../components/modelo";
import {useLayout} from "../../layout";
import {theme} from "../../theme";
import tokens from "../../../data/modelo-ventana-contexto/fixtures/tokens.json";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const blockWidth = (segment: string, charU = 2.1) => Math.max(3.2, segment.length * charU + 1.5);

const PhraseStrip: FC<{sweep: number; sweepOpacity: number; widthU: number; vertical: boolean}> = ({sweep, sweepOpacity, widthU, vertical}) => {
  const {u} = useLayout();
  return (
    <div
      style={{
        position: "relative",
        width: u * widthU,
        padding: `${u * 2.1}px ${u * 2}px`,
        borderRadius: u * 1.2,
        border: `${u * 0.18}px solid ${theme.colors.border}`,
        backgroundColor: theme.colors.surface,
        boxSizing: "border-box",
      }}
    >
      <Text token={vertical ? "caption" : "code"} mono align="center">{tokens.phrase}</Text>
      <div
        style={{
          position: "absolute",
          left: `calc(${sweep * 100}% - ${u * 0.12}px)`,
          top: u * 0.8,
          bottom: u * 0.8,
          width: u * 0.24,
          borderRadius: u * 0.2,
          backgroundColor: theme.colors.text,
          opacity: sweepOpacity,
          boxShadow: `0 0 ${u * 1.8}px ${alpha(theme.colors.text, 0x88)}`,
        }}
      />
    </div>
  );
};

const TokenRow: FC<{
  segments: readonly string[];
  ids: readonly number[];
  split: number;
  showIds: boolean;
  heightU: number;
}> = ({segments, ids, split, showIds, heightU}) => {
  const {u} = useLayout();
  return (
    <div style={{display: "flex", alignItems: "flex-start", justifyContent: "center", gap: u * 0.5 * split}}>
      {segments.map((segment, index) => (
        <div key={index} style={{display: "flex", flexDirection: "column", alignItems: "center", gap: u * 0.6}}>
          <TokenBlock
            variant="system"
            text={segment.trim()}
            widthU={blockWidth(segment)}
            heightU={heightU}
            style={{
              padding: `0 ${u * 0.55 * split}px`,
              backgroundColor: alpha(modelColors.system, (index % 2 === 0 ? 0x34 : 0x1c) * split),
              borderColor: alpha(modelColors.system, 0xaa * split),
            }}
          />
          {showIds ? <Text token="caption" color={theme.colors.text2} mono style={{opacity: 0.7 * split}}>{ids[index]}</Text> : null}
        </div>
      ))}
    </div>
  );
};

const TokenList: FC<{segments: readonly string[]; ids: readonly number[]; split: number; showIds: boolean}> = ({
  segments,
  ids,
  split,
  showIds,
}) => {
  const {u} = useLayout();
  return (
    <div style={{display: "flex", flexDirection: "column", gap: u * 0.7, width: "100%"}}>
      {segments.map((segment, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            alignItems: "center",
            gap: u * 1,
            paddingLeft: u * 1.6 * split,
            opacity: 0.55 + 0.45 * split,
          }}
        >
          <TokenBlock
            variant="system"
            widthU={56}
            heightU={8}
            style={{backgroundColor: alpha(modelColors.system, (index % 2 === 0 ? 0x34 : 0x1c) * split), borderColor: alpha(modelColors.system, 0xaa * split), justifyContent: "flex-start", paddingLeft: u * 1.4}}
          >
            <Text token="code" mono>{segment.trim()}</Text>
          </TokenBlock>
          {showIds ? <Text token="caption" color={theme.colors.text2} mono style={{opacity: 0.7}}>{ids[index]}</Text> : null}
        </div>
      ))}
    </div>
  );
};

const Counter: FC<{value: number; opacity: number}> = ({value, opacity}) => {
  const {u} = useLayout();
  return (
    <div style={{display: "flex", alignItems: "center", gap: u * 0.9, opacity}}>
      <div
        style={{
          width: u * 1.9,
          height: u * 1.9,
          borderRadius: u * 0.35,
          backgroundColor: alpha(modelColors.system, 0x88),
          border: `${u * 0.12}px solid ${alpha(modelColors.system, 0xcc)}`,
        }}
      />
      <Text token="label" mono>≈ {value}</Text>
    </div>
  );
};

const SplitBeat: FC = () => {
  const frame = useCurrentFrame();
  const {u, fps, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const split = spring({frame: frame - 12, fps, config: {damping: 200, mass: 0.7, stiffness: 90}});
  const counter = Math.round(interpolate(frame, [16, 34], [0, tokens.tokenizers[0].segments.length], clamp));
  const sweep = interpolate(frame, [6, 32], [0, 1], clamp);
  const sweepOpacity = interpolate(frame, [6, 30, 38], [0, 0.85, 0], clamp);
  const counterOpacity = interpolate(frame, [24, 40], [0, 1], clamp);

  return (
    <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: u * (vertical ? 3 : 2.6)}}>
      <PhraseStrip sweep={sweep} sweepOpacity={sweepOpacity} widthU={vertical ? 72 : 88} vertical={vertical} />
      <div style={{width: u * 0.22, height: u * 2.4, backgroundColor: theme.colors.border}} />
      {vertical ? (
        <TokenList segments={tokens.tokenizers[0].segments} ids={tokens.tokenizers[0].ids} split={split} showIds={frame > 22} />
      ) : (
        <TokenRow segments={tokens.tokenizers[0].segments} ids={tokens.tokenizers[0].ids} split={split} showIds={frame > 22} heightU={9} />
      )}
      <Counter value={counter} opacity={counterOpacity} />
    </div>
  );
};

const TokenizerBeat: FC = () => {
  const frame = useCurrentFrame();
  const {u, fps, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const pulse = interpolate(frame, [92, 108, 126], [1, 1.12, 1], clamp);

  return (
    <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: u * (vertical ? 4.4 : 3.2)}}>
      {tokens.tokenizers.map((tokenizer, index) => {
        const enter = spring({frame: frame - index * 13, fps, config: {damping: 200, mass: 0.7, stiffness: 110}});
        const hot = index === 2;
        return (
          <div
            key={tokenizer.id}
            style={{
              display: "flex",
              flexDirection: vertical ? "column" : "row",
              alignItems: vertical ? "flex-start" : "center",
              gap: u * (vertical ? 1.2 : 2.6),
              width: u * (vertical ? 72 : 112),
              opacity: enter,
              translate: `0 ${(1 - enter) * u * 2}px`,
            }}
          >
            <div style={{display: "flex", alignItems: "baseline", justifyContent: "space-between", width: vertical ? "100%" : undefined}}>
              <Text token="label" color={hot ? modelColors.assistant : theme.colors.text2} style={{width: vertical ? undefined : u * 14}}>
                {tokenizer.name}
              </Text>
              {vertical ? (
                <Text token="label" mono color={hot ? theme.colors.text : theme.colors.text2} style={{scale: String(hot ? pulse : 1)}}>
                  {`≈${tokenizer.segments.length}`}
                </Text>
              ) : null}
            </div>
            <div style={{display: "flex", flexWrap: vertical ? "wrap" : "nowrap", justifyContent: vertical ? "center" : "flex-start", gap: u * 0.3, flex: 1, minWidth: 0}}>
              {tokenizer.segments.map((segment, segmentIndex) => (
                <TokenBlock
                  key={segmentIndex}
                  variant="system"
                  text={segment.trim()}
                  widthU={blockWidth(segment, 2.15)}
                  heightU={vertical ? 10 : 5.8}
                  fontSize="caption"
                  style={{backgroundColor: alpha(modelColors.system, segmentIndex % 2 === 0 ? 0x30 : 0x1a), padding: `0 ${u * 0.3}px`}}
                />
              ))}
            </div>
            {vertical ? null : (
              <Text
                token="label"
                mono
                color={hot ? theme.colors.text : theme.colors.text2}
                style={{width: u * 8, textAlign: "right", scale: String(hot ? pulse : 1)}}
              >
                {`≈${tokenizer.segments.length}`}
              </Text>
            )}
          </div>
        );
      })}
    </div>
  );
};

const RulerBeat: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const stretch = interpolate(frame, [0, 42], [0.16, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const espacio = interpolate(frame, [30, 44], [0, 1], clamp);
  const costo = interpolate(frame, [52, 66], [0, 1], clamp);
  const lengthU = vertical ? 72 : 96;

  return (
    <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: u * 2.4}}>
      <div style={{display: "flex", gap: u * 0.4, width: u * lengthU, justifyContent: "center"}}>
        {tokens.tokenizers[0].segments.map((segment, index) => (
          <TokenBlock
            key={index}
            variant="system"
            text={segment.trim()}
            widthU={blockWidth(segment, 1.9)}
            heightU={vertical ? 10 : 9}
            fontSize="caption"            style={{backgroundColor: alpha(modelColors.system, index % 2 === 0 ? 0x30 : 0x1a)}}
          />
        ))}
      </div>

      <div
        style={{
          width: u * lengthU,
          height: u * (vertical ? 34 : 26),
          borderRadius: u * 0.9,
          border: `${u * 0.2}px solid ${alpha(modelColors.system, 0xbb)}`,
          backgroundColor: alpha(modelColors.system, 0x24),
          backgroundImage: `repeating-linear-gradient(90deg, ${alpha(theme.colors.text, 0x66)} 0 ${u * 0.18}px, transparent ${u * 0.18}px ${u * 2.6}px)`,
          scale: `${stretch} 1`,
          boxSizing: "border-box",
        }}
      />

      <div style={{display: "flex", width: u * lengthU, justifyContent: "space-between", alignItems: "center"}}>
        <Glyph name="expand" sizeU={5.4} color={modelColors.system} opacity={espacio} />
        <Glyph name="coin" sizeU={5.4} color={modelColors.assistant} opacity={costo} />
      </div>
    </div>
  );
};

export const TokensScene: FC = () => {
  const {orientation} = useLayout();
  const vertical = orientation === "portrait";

  return (
    <AbsoluteFill>
      <Sequence durationInFrames={330}>
        <Background accent={modelColors.system}>
          <Stage focus={vertical ? undefined : {x: 0.08, y: 0.22, w: 0.84, h: 0.6}}>
            <SplitBeat />
          </Stage>
        </Background>
      </Sequence>
      <Sequence from={330} durationInFrames={165}>
        <Background accent={modelColors.system}>
          <Stage focus={vertical ? undefined : {x: 0.12, y: 0.14, w: 0.76, h: 0.7}}>
            <TokenizerBeat />
          </Stage>
        </Background>
      </Sequence>
      <Sequence from={495} durationInFrames={99}>
        <Background accent={modelColors.system}>
          <Stage focus={vertical ? undefined : {x: 0.08, y: 0.16, w: 0.84, h: 0.68}}>
            <RulerBeat />
          </Stage>
        </Background>
      </Sequence>
    </AbsoluteFill>
  );
};
