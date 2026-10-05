import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Vignette, Wipes } from "./Fx";
import { Banners, EndCard, Hook, Mangas, Price } from "./Scenes";
import { A, B, C, D, DURATION, E } from "./theme";

const SCENES = [
  { from: A, to: B, Comp: Hook },
  { from: B, to: C, Comp: Price },
  { from: C, to: D, Comp: Mangas },
  { from: D, to: E, Comp: Banners },
  { from: E, to: DURATION, Comp: EndCard },
];

export const PopPromo: React.FC = () => (
  <AbsoluteFill style={{ background: "#071A3A" }}>
    {SCENES.map(({ from, to, Comp }) => (
      <Sequence key={from} from={from} durationInFrames={to - from}>
        <Comp />
      </Sequence>
    ))}
    <Vignette />
    <Wipes />
  </AbsoluteFill>
);
