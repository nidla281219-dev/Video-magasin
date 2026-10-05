import { loadFont } from "@remotion/fonts";
import { spring, staticFile } from "remotion";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

// Scene starts (frames). Each cut is hidden behind a colour wipe.
export const A = 0;
export const B = 90;
export const C = 190;
export const D = 320;
export const E = 395;
export const DURATION = 480;
export const CUTS = [B, C, D, E];

export const COLORS = {
  blue: "#1E9BE0", // Cash'ngo brand blue
  blueDeep: "#0B2A5B",
  navy: "#071A3A",
  yellow: "#FFD200",
  orange: "#FF7A1A",
  white: "#FFFFFF",
};

export const DISPLAY = "Anton";
export const SANS = "Montserrat";

loadFont({ family: DISPLAY, url: staticFile("fonts/anton-latin-400-normal.woff2"), weight: "400" });
loadFont({ family: SANS, url: staticFile("fonts/montserrat-latin-600-normal.woff2"), weight: "600" });
loadFont({ family: SANS, url: staticFile("fonts/montserrat-latin-800-normal.woff2"), weight: "800" });

export const slam = (frame: number, at: number) =>
  spring({ frame: frame - at, fps: FPS, config: { damping: 11, stiffness: 180, mass: 0.7 } });

// Small decaying camera shake after an impact at frame `at`.
export const shake = (frame: number, at: number, strength = 14) => {
  const t = frame - at;
  if (t < 0 || t > 12) return "translate(0px, 0px)";
  const k = strength * (1 - t / 12);
  return `translate(${Math.sin(t * 2.7) * k}px, ${Math.cos(t * 3.3) * k}px)`;
};
