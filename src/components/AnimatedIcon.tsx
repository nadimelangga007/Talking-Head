import React from "react";
import {
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { IconOverlayItem } from "../types";

const SvgGlyph: React.FC<{ name: IconOverlayItem["iconName"]; size: number }> = ({
  name,
  size,
}) => {
  if (name === "bolt") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="#FACC15">
        <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
      </svg>
    );
  }
  if (name === "chart") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="#22C55E">
        <path d="M4 19h16v2H4v-2zm2-4h3v3H6v-3zm5-5h3v8h-3v-8zm5-6h3v14h-3V4z" />
      </svg>
    );
  }
  if (name === "check") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="#38BDF8">
        <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#F472B6">
      <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
    </svg>
  );
};

export const AnimatedIcon: React.FC<{ items: IconOverlayItem[] }> = ({
  items,
}) => {
  const { fps } = useVideoConfig();

  return (
    <>
      {items.map((item) => {
        const from = Math.max(0, Math.round(item.startSec * fps));
        const duration = Math.max(
          1,
          Math.round((item.endSec - item.startSec) * fps)
        );

        return (
          <Sequence key={item.id} from={from} durationInFrames={duration}>
            <IconInner item={item} durationInFrames={duration} />
          </Sequence>
        );
      })}
    </>
  );
};

const IconInner: React.FC<{
  item: IconOverlayItem;
  durationInFrames: number;
}> = ({ item, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const size = item.size ?? 116;

  const enter = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 170 },
  });

  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 5), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  let scale = interpolate(enter, [0, 1], [0.3, 1]);
  let translateY = interpolate(enter, [0, 1], [24, 0]);
  let rotateDeg = interpolate(enter, [0, 1], [-14, 0]);

  if (item.animation === "slideUp") {
    translateY = interpolate(enter, [0, 1], [80, 0]);
    scale = interpolate(enter, [0, 1], [0.85, 1]);
    rotateDeg = 0;
  } else if (item.animation === "bounce") {
    translateY =
      interpolate(enter, [0, 1], [40, 0]) -
      Math.abs(Math.sin((frame / fps) * Math.PI * 3.5)) * 28;
    rotateDeg = Math.sin((frame / fps) * Math.PI * 3.5) * 10;
  } else if (item.animation === "pulse") {
    scale =
      interpolate(enter, [0, 1], [0.5, 1]) +
      Math.sin((frame / fps) * Math.PI * 4) * 0.12;
    rotateDeg = Math.sin((frame / fps) * Math.PI * 2) * 8;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: item.x - size / 2,
        top: item.y - size / 2,
        opacity: fadeOut,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotateDeg}deg)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: size + 36,
          height: size + 36,
          borderRadius: 999,
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: "2px solid rgba(255, 255, 255, 0.18)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 16px 36px rgba(0, 0, 0, 0.45)",
        }}
      >
        <SvgGlyph name={item.iconName} size={size * 0.65} />
      </div>

      {item.label && (
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            color: "#F8FAFC",
            fontFamily: "sans-serif",
            fontSize: 24,
            fontWeight: 800,
            padding: "6px 16px",
            borderRadius: 999,
            whiteSpace: "nowrap",
            boxShadow: "0 8px 20px rgba(0, 0, 0, 0.35)",
          }}
        >
          {item.label}
        </div>
      )}
    </div>
  );
};
