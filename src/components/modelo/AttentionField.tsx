import type {FC} from "react";
import {useLayout} from "../../layout";
import {modelColors} from "./palette";

export type AttentionPoint = {x: number; y: number};

type Props = {
  /** Puntos destino en coordenadas 0–100 del contenedor. */
  targets: readonly AttentionPoint[];
  /** Grosor relativo de las líneas (0–1). */
  strength: number;
  color?: string;
  opacity?: number;
  center?: AttentionPoint;
};

/**
 * Reparto de atención: líneas desde el token central hacia los demás. Con
 * pocos bloques son gruesas; con miles se vuelven niebla.
 */
export const AttentionField: FC<Props> = ({
  targets,
  strength,
  color = modelColors.system,
  opacity = 0.55,
  center = {x: 50, y: 50},
}) => {
  const {u} = useLayout();

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none"}}
    >
      {targets.map((target, index) => (
        <line
          key={index}
          x1={center.x}
          y1={center.y}
          x2={target.x}
          y2={target.y}
          stroke={color}
          strokeWidth={Math.max(u * 0.06, u * 0.5 * strength)}
          strokeLinecap="round"
          opacity={opacity}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
};
