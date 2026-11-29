import type {FC} from "react";
import {AbsoluteFill, Easing, Sequence, interpolate, spring, useCurrentFrame} from "remotion";
import {Background, Logo, Node, PromptBar, Stage, Text} from "../../components/core";
import {LogoCarousel, type CarouselItem} from "../../components/LogoCarousel";
import {useLayout} from "../../layout";
import {theme} from "../../theme";
import modelFamilies from "../../../data/recorrido-de-un-prompt/fixtures/model-families.json";

const PROMPT = "agrega login con Google a mi app";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const pieces = [
  {label: "modelo", icon: "spark" as const},
  {label: "harness", icon: "loop" as const},
  {label: "contexto", icon: "file" as const},
  {label: "MCP", icon: "plug" as const},
  {label: "hooks", icon: "bolt" as const},
  {label: "plugins", icon: "package" as const},
];

const SummaryBeat: FC = () => {
  const frame = useCurrentFrame();
  const {u, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const first = pieces.slice(0, vertical ? 4 : 6);
  const second = pieces.slice(4);
  const showSecond = vertical && frame > 110;

  return (
    <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: u * 5}}>
      <div style={{width: vertical ? "100%" : "72%"}}>
        <PromptBar text={PROMPT} minHeightU={14} />
      </div>

      {vertical ? (
        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: u * 4, width: "100%"}}>
          {(showSecond ? second : first).map((piece, index) => (
            <Node key={piece.label} label={piece.label} icon={piece.icon} active={index === 0} dim={!showSecond && index > 0} heightU={14} iconU={6} />
          ))}
        </div>
      ) : (
        <div style={{display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: u * 4, width: "100%"}}>
          {first.map((piece, index) => (
            <Node key={piece.label} label={piece.label} icon={piece.icon} active={index === 0} dim={index > 0} heightU={14} iconU={6} />
          ))}
        </div>
      )}
    </div>
  );
};

const ModelGrid: FC<{columns: number; gapU: number}> = ({columns, gapU}) => {
  const {u} = useLayout();
  return (
    <div style={{display: "grid", gridTemplateColumns: `repeat(${columns}, auto)`, gap: u * gapU, justifyItems: "center", alignItems: "start"}}>
      {(modelFamilies as CarouselItem[]).map((item) => (
        <div key={item.file} style={{display: "flex", flexDirection: "column", alignItems: "center", gap: u * 0.8}}>
          <Logo file={item.file} name={item.name} sizeU={16} showName={false} />
          <Text token="caption" color={theme.colors.text2}>{item.name}</Text>
        </div>
      ))}
    </div>
  );
};

/**
 * Puente hacia la sección del modelo (7.4 s de narración).
 * El carrusel frena justo cuando la voz dice "el modelo" y se resuelve en la
 * familia completa de 8 modelos.
 */
const ModelIntro: FC = () => {
  const frame = useCurrentFrame();
  const {u, fps, orientation} = useLayout();
  const vertical = orientation === "portrait";
  const items = modelFamilies as CarouselItem[];

  const chipU = vertical ? 14 : 16;
  const gapU = vertical ? 5 : 6;
  const travel = items.length * 2 * (chipU + gapU);

  const scroll =
    frame <= 150
      ? interpolate(frame, [9, 150], [0, 0.78], clamp)
      : interpolate(frame, [150, 177], [0.78, 1], {...clamp, easing: Easing.out(Easing.quad)});

  const offsetU = scroll * travel;

  const title = spring({frame, fps, config: {damping: 200, mass: 0.8, stiffness: 90}});
  const settle = interpolate(frame, [166, 180], [0, 1], clamp);
  const titleScale = 1 - 0.18 * settle;
  const titleShift = 2.2 * settle;
  const gridShift = 4 * (1 - settle);

  const containerW = vertical ? 72 : 120;
  const containerH = vertical ? 88 : 46;

  return (
    <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: u * 4}}>
      <Text
        token="display"
        align="center"
        style={{
          scale: String(titleScale),
          translate: `0 ${u * titleShift}px`,
          opacity: 0.6 + 0.4 * title,
        }}
      >
        MODELS
      </Text>

      <div style={{position: "relative", width: u * containerW, height: u * containerH}}>
        <div style={{position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: u * 2, opacity: 1 - settle}}>
          {Array.from({length: vertical ? 3 : 2}).map((_, row) => (
            <LogoCarousel
              key={row}
              items={items}
              widthU={containerW}
              chipU={chipU}
              gapU={gapU}
              offsetU={row === 0 ? offsetU : row === 1 ? -offsetU * 0.84 + 30 : offsetU * 0.92 + 70}
              opacity={row === 0 ? 1 : row === 1 ? 0.72 : 0.5}
            />
          ))}
        </div>

        <div style={{position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: settle, translate: `0 ${u * gridShift}px`}}>
          <ModelGrid columns={vertical ? 2 : 4} gapU={vertical ? 2.5 : 6} />
        </div>
      </div>
    </div>
  );
};

export const CierreScene: FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={189}>
      <Background accent="#38BDF8"><Stage><SummaryBeat /></Stage></Background>
    </Sequence>
    <Sequence from={189} durationInFrames={222}>
      <Background accent="#38BDF8"><Stage><ModelIntro /></Stage></Background>
    </Sequence>
  </AbsoluteFill>
);
