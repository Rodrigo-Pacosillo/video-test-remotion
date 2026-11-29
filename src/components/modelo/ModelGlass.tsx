import type {FC} from "react";
import {useLayout} from "../../layout";
import {theme} from "../../theme";
import {Glyph} from "./Glyph";
import {alpha, modelColors} from "./palette";

type Props = {
  /** Nivel 0–1 del indicador (vaso) del modelo. */
  fill: number;
  widthU?: number;
  heightU?: number;
  /** Marca el instante de vaciado: el vaso se resalta en rojo tenue. */
  draining?: boolean;
  dim?: boolean;
};

/**
 * El modelo como caja con un indicador de nivel. Empieza vacío, se llena al
 * procesar y se vacía al terminar: no conserva nada entre turnos.
 */
export const ModelGlass: FC<Props> = ({
  fill,
  widthU = 34,
  heightU = 44,
  draining = false,
  dim = false,
}) => {
  const {u, orientation} = useLayout();
  const width = orientation === "portrait" ? Math.min(widthU, 46) : widthU;
  const clamped = Math.max(0, Math.min(1, fill));
  const color = draining ? theme.colors.red : modelColors.assistant;

  return (
    <div
      style={{
        width: u * width,
        opacity: dim ? 0.5 : 1,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: u * heightU,
          borderRadius: u * 2.2,
          border: `${u * 0.28}px solid ${theme.colors.border}`,
          backgroundColor: theme.colors.surface,
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: u * 0.9,
            right: u * 0.9,
            bottom: u * 0.9,
            height: `calc(${clamped * 100}% - ${clamped > 0 ? u * 0.9 : 0}px)`,
            borderRadius: u * 1.2,
            backgroundColor: alpha(color, 0x55),
            border: `${u * 0.15}px solid ${alpha(color, 0xbb)}`,
            boxShadow: clamped > 0 ? `0 0 ${u * 2}px ${alpha(color, 0x44)}` : "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Glyph name="chip" sizeU={11} color={theme.colors.text2} opacity={0.9} />
        </div>
      </div>
    </div>
  );
};
