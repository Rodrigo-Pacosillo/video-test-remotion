import type {FC} from "react";
import {useLayout} from "../../layout";
import {alpha, modelColors, type TokenVariant} from "./palette";

export type CostSegment = {variant: TokenVariant; weight: number; dim?: boolean};

type Props = {
  /** Bloques que componen el costo; los repetidos van atenuados. */
  segments: readonly CostSegment[];
  /** Proporción visible de la barra (0–1) para animar el crecimiento. */
  scale: number;
  heightU?: number;
  /** Ancho máximo de la barra al 100 %. */
  maxWidthU?: number;
  appear?: number;
};

/**
 * Barra de costo compuesta por los mismos bloques que la conversación. Deja
 * ver qué parte es historial repetido y qué parte es nueva.
 */
export const CostBar: FC<Props> = ({segments, scale, heightU = 3.4, maxWidthU = 90, appear = 1}) => {
  const {u, orientation} = useLayout();
  const maxWidth = orientation === "portrait" ? Math.min(maxWidthU, 72) : maxWidthU;

  return (
    <div
      style={{
        width: u * maxWidth * Math.max(0, Math.min(1, scale)),
        height: u * heightU,
        display: "flex",
        gap: u * 0.18,
        opacity: appear,
        boxSizing: "border-box",
      }}
    >
      {segments.map((segment, index) => {
        const color = modelColors[segment.variant];
        return (
          <div
            key={index}
            style={{
              flex: segment.weight,
              minWidth: 0,
              borderRadius: u * 0.35,
              backgroundColor: alpha(color, segment.dim ? 0x2e : 0x88),
              border: `${u * 0.12}px solid ${alpha(color, segment.dim ? 0x55 : 0xcc)}`,
              opacity: segment.dim ? 0.55 : 1,
            }}
          />
        );
      })}
    </div>
  );
};
