import type {FC} from "react";
import {spring, useCurrentFrame, useVideoConfig} from "remotion";
import {Background, PackageBox, Stage} from "../../components/core";
import {HeroTemplate} from "../../templates";

export const PluginsScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Un solo pop al instalar y luego quieto: nunca un pulso en bucle.
  const install = frame < 150 ? 0 : spring({frame: frame - 150, fps, config: {damping: 14, stiffness: 120}});

  return (
    <Background accent="#38BDF8">
      <Stage>
        <HeroTemplate>
          <PackageBox
            items={[
              {label: "skill", icon: "lock"},
              {label: "MCP", icon: "plug"},
              {label: "hooks", icon: "bolt"},
            ]}
            install={install}
          />
        </HeroTemplate>
      </Stage>
    </Background>
  );
};
