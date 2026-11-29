import type {FC} from "react";
import {useLayout} from "../../layout";

export type CurvePoint = {x: number; y: number};

type Props = {
  /** Puntos normalizados (0–1); y crece hacia abajo, como en SVG. */
  points: readonly CurvePoint[];
  color: string;
  /** Trazo discontinuo para la curva de referencia. */
  dashed?: boolean;
  strokeU?: number;
  opacity?: number;
};

const smoothPath = (points: readonly CurvePoint[]) => {
  if (points.length < 2) return "";
  let path = `M ${points[0].x * 100} ${points[0].y * 100}`;
  for (let index = 0; index < points.length - 1; index++) {
    const previous = points[Math.max(0, index - 1)];
    const current = points[index];
    const next = points[index + 1];
    const after = points[Math.min(points.length - 1, index + 2)];
    const control1 = {
      x: current.x + (next.x - previous.x) / 6,
      y: current.y + (next.y - previous.y) / 6,
    };
    const control2 = {
      x: next.x - (after.x - current.x) / 6,
      y: next.y - (after.y - current.y) / 6,
    };
    path += ` C ${control1.x * 100} ${control1.y * 100}, ${control2.x * 100} ${control2.y * 100}, ${next.x * 100} ${next.y * 100}`;
  }
  return path;
};

/** Curva ilustrativa (calidad o uso efectivo). Sin ejes con cifras. */
export const CurvePlot: FC<Props> = ({points, color, dashed = false, strokeU = 0.5, opacity = 1}) => {
  const {u} = useLayout();

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none"}}
    >
      <path
        d={smoothPath(points)}
        fill="none"
        stroke={color}
        strokeWidth={u * strokeU}
        strokeLinecap="round"
        strokeDasharray={dashed ? `${u * 1.4} ${u * 1.1}` : undefined}
        opacity={opacity}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
};
