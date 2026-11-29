import type {FC} from "react";
import {useLayout} from "../../layout";

export type GlyphName =
  | "person"
  | "eye"
  | "eyeOff"
  | "coin"
  | "bill"
  | "chip"
  | "anchor"
  | "weight"
  | "bubble"
  | "lens"
  | "check"
  | "arrowDown"
  | "doubleArrow"
  | "question"
  | "slash"
  | "spark"
  | "gauge"
  | "expand"
  | "scissors";

type Props = {
  name: GlyphName;
  /** Tamaño en unidades `u`. */
  sizeU?: number;
  color?: string;
  strokeWidth?: number;
  opacity?: number;
};

/**
 * Iconos de la metáfora visual. Sustituyen etiquetas en español para que la
 * sección se entienda sin leer y sobreviva a una traducción.
 */
export const Glyph: FC<Props> = ({name, sizeU = 5, color = "currentColor", strokeWidth = 1.8, opacity = 1}) => {
  const {u} = useLayout();
  const common = {
    fill: "none",
    stroke: color,
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg width={u * sizeU} height={u * sizeU} viewBox="0 0 24 24" style={{opacity}} aria-hidden="true">
      {name === "person" ? (
        <>
          <circle {...common} cx="12" cy="8" r="3.4" />
          <path {...common} d="M4.8 21c1.1-4.2 3.8-6.4 7.2-6.4s6.1 2.2 7.2 6.4" />
        </>
      ) : null}
      {name === "eye" ? (
        <>
          <path {...common} d="M2 12s3.5-6.6 10-6.6S22 12 22 12s-3.5 6.6-10 6.6S2 12 2 12Z" />
          <circle {...common} cx="12" cy="12" r="2.7" />
        </>
      ) : null}
      {name === "eyeOff" ? (
        <>
          <path {...common} d="M2 12s3.5-6.6 10-6.6S22 12 22 12s-3.5 6.6-10 6.6S2 12 2 12Z" />
          <circle {...common} cx="12" cy="12" r="2.7" />
          <line {...common} x1="4" y1="20" x2="20" y2="4" />
        </>
      ) : null}
      {name === "coin" ? (
        <>
          <circle {...common} cx="12" cy="12" r="8.2" />
          <circle {...common} cx="12" cy="12" r="3.6" />
        </>
      ) : null}
      {name === "bill" ? (
        <>
          <rect {...common} x="2.4" y="6.4" width="19.2" height="11.2" rx="1.6" />
          <circle {...common} cx="12" cy="12" r="2.5" />
          <path {...common} d="M6 9.5v5M18 9.5v5" />
        </>
      ) : null}
      {name === "chip" ? (
        <>
          <rect {...common} x="6.5" y="6.5" width="11" height="11" rx="2" />
          <rect {...common} x="10" y="10" width="4" height="4" rx="1" />
          <path {...common} d="M9 3v3.5M12 3v3.5M15 3v3.5M9 17.5V21M12 17.5V21M15 17.5V21M3 9h3.5M3 12h3.5M3 15h3.5M17.5 9H21M17.5 12H21M17.5 15H21" />
        </>
      ) : null}
      {name === "anchor" ? (
        <>
          <circle {...common} cx="12" cy="5.2" r="2.2" />
          <path {...common} d="M12 7.4V20M8.4 10h7.2M4.8 14.2c0 3.8 3.2 6.4 7.2 6.4s7.2-2.6 7.2-6.4" />
          <path {...common} d="M4.8 14.2 3 15.6M4.8 14.2 6.6 15.6M19.2 14.2 21 15.6M19.2 14.2 17.4 15.6" />
        </>
      ) : null}
      {name === "weight" ? (
        <>
          <path {...common} d="M9 7h6l1.4 3.2c2.1 1.2 3.6 3.5 3.6 6.3 0 3.6-3 5.5-8 5.5s-8-1.9-8-5.5c0-2.8 1.5-5.1 3.6-6.3L9 7Z" />
          <path {...common} d="M9.4 7a2.6 2.6 0 0 1 5.2 0" />
        </>
      ) : null}
      {name === "bubble" ? (
        <path {...common} d="M4 5h16a1.6 1.6 0 0 1 1.6 1.6v8.8A1.6 1.6 0 0 1 20 17H9.2L4.8 21v-4H4a1.6 1.6 0 0 1-1.6-1.6V6.6A1.6 1.6 0 0 1 4 5Z" />
      ) : null}
      {name === "lens" ? (
        <>
          <circle {...common} cx="10.4" cy="10.4" r="6.4" />
          <path {...common} d="M15.2 15.2 21 21" />
        </>
      ) : null}
      {name === "check" ? <path {...common} d="M5 12.5l4.2 4.2L19 6.5" /> : null}
      {name === "arrowDown" ? (
        <>
          <path {...common} d="M12 4v15" />
          <path {...common} d="M6 13.5 12 19.5l6-6" />
        </>
      ) : null}
      {name === "doubleArrow" ? (
        <>
          <path {...common} d="M3 12h7M7 9l3 3-3 3" />
          <path {...common} d="M12 12h9M18 9l3 3-3 3" />
        </>
      ) : null}
      {name === "question" ? (
        <>
          <path {...common} d="M9 9.2a3 3 0 1 1 4.3 2.8c-.9.5-1.3 1-1.3 2v.6" />
          <circle cx="12" cy="18.2" r="1.1" fill={color} />
        </>
      ) : null}
      {name === "slash" ? (
        <>
          <circle {...common} cx="12" cy="12" r="9" />
          <line {...common} x1="5.6" y1="18.4" x2="18.4" y2="5.6" />
        </>
      ) : null}
      {name === "spark" ? (
        <path {...common} d="M12 2.2l1.9 6.4 6.4 1.9-6.4 1.9L12 18.8l-1.9-6.4L3.7 10.5l6.4-1.9L12 2.2Z" />
      ) : null}
      {name === "gauge" ? (
        <>
          <path {...common} d="M3.8 17.4a8.6 8.6 0 1 1 16.4 0" />
          <path {...common} d="M12 17.4 16.2 12" />
          <circle cx="12" cy="17.4" r="1" fill={color} />
        </>
      ) : null}
      {name === "expand" ? (
        <path {...common} d="M9.5 4H4v5.5M14.5 4H20v5.5M9.5 20H4v-5.5M14.5 20H20v-5.5" />
      ) : null}
      {name === "scissors" ? (
        <>
          <circle {...common} cx="6.5" cy="18" r="2.5" />
          <circle {...common} cx="17.5" cy="18" r="2.5" />
          <path {...common} d="M8.2 16.2 20 3M15.8 16.2 4 3" />
        </>
      ) : null}
    </svg>
  );
};
