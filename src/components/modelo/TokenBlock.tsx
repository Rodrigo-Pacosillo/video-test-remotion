import type {CSSProperties, FC, ReactNode} from "react";
import {useLayout} from "../../layout";
import {theme} from "../../theme";
import {alpha, modelColors, type TokenVariant} from "./palette";

type Props = {
  /** Origen del bloque: define relleno, borde y textura. */
  variant?: TokenVariant;
  /** Contenido breve del token; sin texto queda como bloque abstracto. */
  text?: string;
  /** Ancho fijo en unidades `u`; si se omite, ocupa el espacio flexible. */
  widthU?: number;
  /** Alto en unidades `u`. */
  heightU?: number;
  /** Peso dentro de un contenedor flex. */
  flex?: number;
  /** Borde más marcado y leve brillo. */
  active?: boolean;
  /** Fuera de foco: se atenúa como el resto de la escena. */
  dim?: boolean;
  /** Borde punteado: contenido que ocupa espacio pero no se ve. */
  dashed?: boolean;
  /** Rayas diagonales: contenido obsoleto. */
  striped?: boolean;
  /** Brillo suave: señal útil. */
  glow?: boolean;
  /** Texto monoespaciado explícito. */
  mono?: boolean;
  /** Tamaño del texto interior. */
  fontSize?: "caption" | "code";
  style?: CSSProperties;
  children?: ReactNode;
};

/**
 * Bloque = token. Es la unidad visual de toda la sección: se reutiliza como
 * mensaje, respuesta, razonamiento, contenido obsoleto, caché o señal.
 */
export const TokenBlock: FC<Props> = ({
  variant = "neutral",
  text,
  widthU,
  heightU = 5,
  flex,
  active = false,
  dim = false,
  dashed = false,
  striped = false,
  glow = false,
  mono = false,
  fontSize = "code",
  style,
  children,
}) => {
  const {u} = useLayout();
  const color = modelColors[variant];
  const isNeutral = variant === "neutral";
  const sizeU = fontSize === "caption" ? theme.text.caption : theme.text.codeMin;

  return (
    <div
      style={{
        flex: flex ?? (widthU ? undefined : 1),
        width: widthU ? u * widthU : undefined,
        height: u * heightU,
        minWidth: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: `0 ${u * 0.5}px`,
        borderRadius: u * 0.55,
        backgroundColor: isNeutral ? theme.colors.surface2 : alpha(color, active ? 0x5a : 0x3c),
        border: `${u * 0.16}px ${dashed ? "dashed" : "solid"} ${alpha(color, active ? 0xff : 0xaa)}`,
        backgroundImage: striped
          ? `repeating-linear-gradient(135deg, ${alpha(color, 0x40)} 0 ${u * 0.3}px, transparent ${u * 0.3}px ${u * 0.75}px)`
          : undefined,
        boxShadow: glow ? `0 0 ${u * 1.6}px ${alpha(color, 0x66)}` : "none",
        opacity: dim ? 0.45 : 1,
        overflow: "hidden",
        boxSizing: "border-box",
        ...style,
      }}
    >
      {children ?? (text ? (
        <span
          style={{
            fontFamily: mono || fontSize === "code" ? theme.fonts.mono : theme.fonts.sans,
            fontSize: u * sizeU,
            fontWeight: 600,
            color: isNeutral ? theme.colors.text2 : theme.colors.text,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            lineHeight: 1,
          }}
        >
          {text}
        </span>
      ) : null)}
    </div>
  );
};
