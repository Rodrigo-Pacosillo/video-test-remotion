import {theme} from "../../theme";

/**
 * Lenguaje de color de "La ventana de contexto". El mismo color significa lo
 * mismo en todos los beats: verde = lo que manda el usuario, naranja = lo que
 * genera el modelo, azul = caché, rojo = obsoleto.
 *
 * Los tonos propios de la metáfora (naranja, caché, señal) viven aquí y no en
 * `theme.ts` para no alterar el tema compartido del video anterior.
 */
export const modelColors = {
  system: theme.colors.cyan,
  user: theme.colors.green,
  assistant: "#FB923C",
  reasoning: "#FDBA74",
  cache: "#93C5FD",
  stale: theme.colors.red,
  signal: "#6EE7B7",
  neutral: theme.colors.surface2,
} as const;

export type TokenVariant = keyof typeof modelColors;

/** Color con alfa para rellenos suaves (0–255). */
export const alpha = (hex: string, value: number) =>
  `${hex}${Math.round(value).toString(16).padStart(2, "0")}`;
