import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { COLORS, CUTS, HEIGHT, WIDTH } from "./theme";

// Manga-style radial speed lines.
export const SpeedLines: React.FC<{ opacity?: number; color?: string }> = ({
  opacity = 0.18,
  color = "255,255,255",
}) => {
  const frame = useCurrentFrame();
  const size = 3000;
  return (
    <AbsoluteFill style={{ overflow: "hidden", opacity }}>
      <div
        style={{
          position: "absolute",
          width: size,
          height: size,
          left: (WIDTH - size) / 2,
          top: (HEIGHT - size) / 2,
          background: `repeating-conic-gradient(from 0deg, rgba(${color},1) 0deg 1.1deg, transparent 1.1deg 6.5deg)`,
          transform: `rotate(${frame * 0.25}deg)`,
          maskImage: "radial-gradient(circle, transparent 18%, black 42%)",
          WebkitMaskImage: "radial-gradient(circle, transparent 18%, black 42%)",
        }}
      />
    </AbsoluteFill>
  );
};

// Comic halftone dots fading towards the centre.
export const Halftone: React.FC<{ opacity?: number }> = ({ opacity = 0.22 }) => (
  <AbsoluteFill
    style={{
      opacity,
      backgroundImage: "radial-gradient(circle, rgba(255,255,255,1) 2.2px, transparent 2.8px)",
      backgroundSize: "18px 18px",
      maskImage: "radial-gradient(ellipse at center, transparent 35%, black 95%)",
      WebkitMaskImage: "radial-gradient(ellipse at center, transparent 35%, black 95%)",
    }}
  />
);

// Full-bleed shop photo with a slow Ken Burns move.
export const Photo: React.FC<{
  src: string;
  from: number;
  to: number;
  scale?: [number, number];
  x?: [number, number];
  y?: [number, number];
  style?: React.CSSProperties;
}> = ({ src, from, to, scale = [1.1, 1.25], x = [0, 0], y = [0, 0], style }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* Full height, natural width (landscape photos overflow sideways), so a pan never shows an edge. */}
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          height: "100%",
          width: "auto",
          maxWidth: "none", // Tailwind's preflight caps images at 100% width
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) translate(${interpolate(p, [0, 1], x)}px, ${interpolate(p, [0, 1], y)}px) scale(${interpolate(p, [0, 1], scale)})`,
          ...style,
        }}
      />
    </AbsoluteFill>
  );
};

// Three skewed colour bands sweeping across the screen to hide each cut.
export const Wipes: React.FC = () => {
  const frame = useCurrentFrame();
  const bands = [COLORS.yellow, COLORS.white, COLORS.blue];
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {CUTS.map((cut) =>
        bands.map((color, i) => {
          const start = cut - 10 + i * 2;
          const x = interpolate(frame, [start, start + 18], [-1.6, 1.6], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          if (x <= -1.6 || x >= 1.6) return null;
          return (
            <div
              key={`${cut}-${i}`}
              style={{
                position: "absolute",
                top: -200,
                bottom: -200,
                width: WIDTH * 1.1,
                left: x * WIDTH,
                background: color,
                transform: "skewX(-14deg)",
                boxShadow: "0 0 60px rgba(0,0,0,0.35)",
              }}
            />
          );
        }),
      )}
    </AbsoluteFill>
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background: "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.45) 100%)",
    }}
  />
);
