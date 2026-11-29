import type {CSSProperties, FC, ReactNode} from "react";
import {useLayout} from "../../layout";
import {theme} from "../../theme";
import {Text} from "../core";

type Props = {
  /** Etiqueta del contenedor (máx. 3 palabras). */
  label?: string;
  /** Cifra de capacidad; se acompaña siempre de "ilustrativo". */
  capacity?: string;
  /** Fuerza el ancho; por defecto 130u en horizontal y 72u en vertical. */
  widthU?: number;
  /** Alto interior del contenedor en unidades `u`. */
  heightU?: number;
  /** Opacidad global (entradas y transiciones). */
  appear?: number;
  style?: CSSProperties;
  children: ReactNode;
};

/**
 * Ventana de contexto: contenedor con borde donde entran y conviven los
 * bloques. No usa chrome de ventana/terminal (regla L-014).
 */
export const ContextWindow: FC<Props> = ({
  label,
  capacity,
  widthU,
  heightU = 12,
  appear = 1,
  style,
  children,
}) => {
  const {u, orientation} = useLayout();
  const width = widthU ?? (orientation === "portrait" ? 72 : 130);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: u * 1.1,
        width: u * width,
        opacity: appear,
        boxSizing: "border-box",
        ...style,
      }}
    >
      {label || capacity ? (
        <div style={{display: "flex", flexDirection: orientation === "portrait" ? "column" : "row", alignItems: orientation === "portrait" ? "flex-start" : "baseline", justifyContent: "space-between", gap: u * 0.8}}>
          {label ? <Text token="label" color={theme.colors.text2}>{label}</Text> : <span />}
          {capacity ? (
            <div style={{display: "flex", alignItems: "baseline", gap: u * 0.8}}>
              <Text token="caption" color={theme.colors.text2}>{capacity}</Text>
              <Text token="caption" color={theme.colors.text2} style={{opacity: 0.7}}>ilustrativo</Text>
            </div>
          ) : null}
        </div>
      ) : null}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "stretch",
          gap: u * 0.34,
          height: u * heightU,
          padding: u * 1.1,
          borderRadius: u * 1.3,
          border: `${u * 0.22}px solid ${theme.colors.border}`,
          backgroundColor: "rgba(9,13,18,0.72)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
};
