import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Halftone, Photo, SpeedLines } from "./Fx";
import { COLORS, DISPLAY, SANS, shake, slam } from "./theme";

const display = (size: number, color: string = COLORS.white): React.CSSProperties => ({
  fontFamily: DISPLAY,
  fontSize: size,
  lineHeight: 0.92,
  color,
  textTransform: "uppercase",
  letterSpacing: 1,
});

const SlamWord: React.FC<{
  at: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  rotate?: number;
}> = ({ at, children, style, rotate = 0 }) => {
  const frame = useCurrentFrame();
  const s = slam(frame, at);
  return (
    <div
      style={{
        opacity: Math.min(1, s * 2),
        transform: `scale(${interpolate(s, [0, 1], [2.2, 1])}) rotate(${rotate}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const LogoChip: React.FC<{ width: number }> = ({ width }) => (
  <div
    style={{
      width,
      padding: width * 0.05,
      background: "#fff",
      borderRadius: width * 0.06,
      boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
    }}
  >
    <Img src={staticFile("cashngo-logo.jpg")} style={{ width: "100%", display: "block" }} />
  </div>
);

// ---------- A: hook ----------
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const logo = slam(frame, 2);
  return (
    <AbsoluteFill style={{ transform: shake(frame, 30) }}>
      <Photo src="pop/wall.jpg" from={0} to={95} scale={[1.15, 1.3]} x={[0, -60]} />
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(7,26,58,0.92) 0%, rgba(11,42,91,0.55) 45%, rgba(7,26,58,0.95) 100%)`,
        }}
      />
      <SpeedLines opacity={0.16} />
      <Halftone opacity={0.18} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 250 }}>
        <div style={{ transform: `scale(${logo})` }}>
          <LogoChip width={380} />
        </div>
        <div style={{ height: 120 }} />
        <SlamWord at={10} style={display(250)}>
          Large
        </SlamWord>
        <SlamWord at={17} style={display(250)}>
          choix
        </SlamWord>
        <div style={{ height: 30 }} />
        <SlamWord at={26} rotate={-4}>
          <div
            style={{
              ...display(260, COLORS.blueDeep),
              background: COLORS.yellow,
              padding: "10px 46px 0",
              boxShadow: `14px 14px 0 ${COLORS.blue}`,
            }}
          >
            de Pop !
          </div>
        </SlamWord>
        <div style={{ height: 70 }} />
        <SlamWord at={44}>
          <div
            style={{
              fontFamily: SANS,
              fontWeight: 800,
              fontSize: 40,
              color: COLORS.white,
              letterSpacing: 3,
              textAlign: "center",
            }}
          >
            NARUTO · ONE PIECE · MARVEL
            <br />
            <span style={{ color: COLORS.yellow }}>& BIEN PLUS ENCORE</span>
          </div>
        </SlamWord>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- B: price ----------
const starPoints = (spikes: number, inner: number) =>
  new Array(spikes * 2)
    .fill(0)
    .map((_, i) => {
      const r = i % 2 === 0 ? 50 : 50 * inner;
      const a = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
      return `${50 + Math.cos(a) * r}% ${50 + Math.sin(a) * r}%`;
    })
    .join(", ");

export const Price: React.FC = () => {
  const frame = useCurrentFrame();
  const badge = slam(frame, 28);
  const wobble = Math.sin(frame / 6) * 3;
  return (
    <AbsoluteFill style={{ transform: shake(frame, 34, 18) }}>
      <Photo src="pop/naruto-pops.jpg" from={0} to={105} scale={[1.05, 1.12]} x={[600, -600]} />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,26,58,0.9) 0%, rgba(7,26,58,0.25) 38%, rgba(7,26,58,0.15) 60%, rgba(7,26,58,0.85) 100%)",
        }}
      />
      <Halftone opacity={0.15} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 260 }}>
        <SlamWord at={4} style={{ ...display(230), textShadow: `10px 10px 0 ${COLORS.blue}` }}>
          À bons
        </SlamWord>
        <SlamWord at={11} rotate={-3}>
          <div
            style={{
              ...display(250, COLORS.blueDeep),
              background: COLORS.yellow,
              padding: "10px 50px 0",
              boxShadow: `14px 14px 0 ${COLORS.blue}`,
            }}
          >
            prix
          </div>
        </SlamWord>
      </AbsoluteFill>
      {/* Price sticker */}
      <div
        style={{
          position: "absolute",
          right: 70,
          top: 1080,
          width: 470,
          height: 470,
          transform: `scale(${badge}) rotate(${interpolate(badge, [0, 1], [-120, -10]) + wobble}deg)`,
          filter: "drop-shadow(0 25px 40px rgba(0,0,0,0.55))",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: COLORS.orange,
            clipPath: `polygon(${starPoints(18, 0.86)})`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 34,
            borderRadius: "50%",
            background: COLORS.yellow,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: `6px dashed ${COLORS.blueDeep}`,
          }}
        >
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 38, color: COLORS.blueDeep, letterSpacing: 4 }}>
            LA POP
          </div>
          <div style={{ ...display(170, COLORS.blueDeep), lineHeight: 1 }}>12.-</div>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 38, color: COLORS.blueDeep, letterSpacing: 6 }}>
            CHF
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- C: mangas ----------
const MANGAS = [
  "pop/manga-fairytail.jpg",
  "pop/manga-overlord.jpg",
  "pop/manga-blackbutler.jpg",
  "pop/manga-onepiece.jpg",
  "pop/manga-naruto.jpg",
];
// Final fan layout (index 2 = centre, drawn last).
const FAN = [
  { x: -300, y: 60, r: -16 },
  { x: -150, y: 15, r: -8 },
  { x: 300, y: 60, r: 16 },
  { x: 150, y: 15, r: 8 },
  { x: 0, y: 0, r: 0 },
];

export const Mangas: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 60%, ${COLORS.blue} 0%, ${COLORS.blueDeep} 55%, ${COLORS.navy} 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 860,
          left: 0,
          whiteSpace: "nowrap",
          ...display(520, "transparent"),
          WebkitTextStroke: "3px rgba(255,255,255,0.12)",
          transform: `translateX(${-200 - frame * 6}px)`,
        }}
      >
        MANGAS MANGAS MANGAS
      </div>
      <SpeedLines opacity={0.12} />
      <Halftone opacity={0.2} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 250 }}>
        <SlamWord at={2}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 52, letterSpacing: 10, color: COLORS.yellow }}>
            ET AUSSI
          </div>
        </SlamWord>
        <div style={{ height: 14 }} />
        <SlamWord at={8} style={{ ...display(200), textShadow: `10px 10px 0 ${COLORS.navy}` }}>
          des mangas
        </SlamWord>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 540, top: 1150 }}>
        {MANGAS.map((src, i) => {
          const s = slam(frame, 18 + i * 7);
          const f = FAN[i];
          const sway = Math.sin((frame + i * 20) / 22) * 1.5;
          return (
            <div
              key={src}
              style={{
                position: "absolute",
                width: 460,
                height: 640,
                left: -230,
                top: -320,
                transform: `translate(${f.x * s}px, ${f.y + interpolate(s, [0, 1], [1300, 0])}px) rotate(${interpolate(s, [0, 1], [f.r * 3, f.r]) + sway}deg)`,
                borderRadius: 18,
                overflow: "hidden",
                border: "9px solid #fff",
                boxShadow: "0 30px 60px rgba(0,0,0,0.55)",
                background: "#222",
              }}
            >
              <Img
                src={staticFile(src)}
                style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.45)" }}
              />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- D: scrolling banners ----------
const Band: React.FC<{
  text: string;
  bg: string;
  color: string;
  top: number;
  speed: number;
  rotate: number;
}> = ({ text, bg, color, top, speed, rotate }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: -400,
        right: -400,
        top,
        height: 190,
        background: bg,
        transform: `rotate(${rotate}deg)`,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
      }}
    >
      <div
        style={{
          ...display(140, color),
          whiteSpace: "nowrap",
          transform: `translateX(${speed > 0 ? -1200 + frame * speed : frame * speed}px)`,
          paddingTop: 10,
        }}
      >
        {new Array(6).fill(text).join("  ★  ")}
      </div>
    </div>
  );
};

export const Banners: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ transform: shake(frame, 4, 10) }}>
      <Photo src="pop/wall.jpg" from={0} to={80} scale={[1.35, 1.45]} x={[-250, -150]} y={[300, 250]} />
      <AbsoluteFill style={{ background: "rgba(7,26,58,0.55)" }} />
      <Band text="POP" bg={COLORS.yellow} color={COLORS.blueDeep} top={430} speed={-9} rotate={-8} />
      <Band text="MANGAS" bg={COLORS.blue} color={COLORS.white} top={860} speed={9} rotate={6} />
      <Band text="FIGURINES" bg={COLORS.white} color={COLORS.blueDeep} top={1290} speed={-9} rotate={-6} />
    </AbsoluteFill>
  );
};

// ---------- E: end card ----------
const Polaroid: React.FC<{
  src: string;
  at: number;
  style: React.CSSProperties;
  rotate: number;
}> = ({ src, at, style, rotate }) => {
  const frame = useCurrentFrame();
  const s = slam(frame, at);
  return (
    <div
      style={{
        position: "absolute",
        width: 430,
        height: 330,
        padding: 12,
        background: "#fff",
        boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
        transform: `scale(${s}) rotate(${rotate + Math.sin(frame / 25) * 1.5}deg)`,
        ...style,
      }}
    >
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
};

export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const cta = slam(frame, 26);
  const pulse = 1 + Math.max(0, Math.sin((frame - 40) / 5)) * 0.04 * (frame > 40 ? 1 : 0);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 40%, ${COLORS.blue} 0%, ${COLORS.blueDeep} 60%, ${COLORS.navy} 100%)`,
        transform: shake(frame, 6, 12),
      }}
    >
      <SpeedLines opacity={0.14} />
      <Halftone opacity={0.2} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 300 }}>
        <SlamWord at={2}>
          <LogoChip width={720} />
        </SlamWord>
        <div style={{ height: 70 }} />
        <SlamWord at={14} style={{ ...display(150), textShadow: `8px 8px 0 ${COLORS.navy}` }}>
          cashngo<span style={{ color: COLORS.yellow }}>.ch</span>
        </SlamWord>
        <div style={{ height: 60 }} />
        <div
          style={{
            transform: `scale(${cta * pulse}) rotate(-2deg)`,
            ...display(92, COLORS.blueDeep),
            background: COLORS.yellow,
            padding: "26px 60px 18px",
            borderRadius: 22,
            boxShadow: `10px 10px 0 ${COLORS.navy}`,
          }}
        >
          Passez en magasin !
        </div>
      </AbsoluteFill>
      <Polaroid src="pop/naruto-pops.jpg" at={34} rotate={-8} style={{ left: 40, top: 1160 }} />
      <Polaroid src="pop/wall.jpg" at={40} rotate={7} style={{ right: 40, top: 1210 }} />
    </AbsoluteFill>
  );
};
