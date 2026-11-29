import type {FC} from "react";
import {useLayout} from "../layout";
import {Logo} from "./core/Logo";

export type CarouselItem = {file: string; name: string};

type Props = {
  items: readonly CarouselItem[];
  /** Ancho visible del carrusel en unidades `u`. */
  widthU: number;
  /** Tamaño del chip de logo en unidades `u`. */
  chipU: number;
  /** Separación entre chips en unidades `u`. */
  gapU: number;
  /** Desplazamiento acumulado en unidades `u` (lo calcula la escena). */
  offsetU: number;
  opacity?: number;
};

/**
 * Cinturón de logos que se desplaza en horizontal. El chip del centro se ve
 * más grande y opaco; los bordes se desvanecen con una máscara. Sin CSS
 * transitions: todo depende de `offsetU`.
 */
export const LogoCarousel: FC<Props> = ({items, widthU, chipU, gapU, offsetU, opacity = 1}) => {
  const {u} = useLayout();
  const step = chipU + gapU;
  const total = items.length * step;
  const shifted = ((offsetU % total) + total) % total;
  const center = widthU / 2;
  const strip = [...items, ...items, ...items];
  const mask = "linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%)";

  return (
    <div
      style={{
        position: "relative",
        width: u * widthU,
        height: u * (chipU + 5),
        overflow: "hidden",
        opacity,
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    >
      {strip.map((item, index) => {
        const x = index * step - shifted + step / 2;
        if (x < -step || x > widthU + step) return null;
        const t = Math.min(1, Math.abs(x - center) / center);
        return (
          <div
            key={`${item.file}-${index}`}
            style={{
              position: "absolute",
              left: u * x,
              top: "50%",
              translate: "-50% -50%",
              scale: String(1 - 0.16 * t),
              opacity: 1 - 0.7 * t,
            }}
          >
            <Logo file={item.file} name={item.name} sizeU={chipU} showName={false} />
          </div>
        );
      })}
    </div>
  );
};
