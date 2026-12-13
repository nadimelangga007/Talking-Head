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
            <IconInner item={item} />
          </Sequence>
        );
      })}
    </>
  );
};

const IconInner: React.FC<{ item: IconOverlayItem }> = ({ item }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const size = item.size ?? 110;

  const popProgress = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  let scale = interpolate(popProgress, [0, 1], [0.2, 1]);
  let translateY = 0;

  if (item.animation === "slideUp") {
    translateY = interpolate(popProgress, [0, 1], [60, 0]);
    scale = 1;
  } else if (item.animation === "bounce") {
    translateY = -Math.abs(Math.sin((frame / fps) * Math.PI * 3)) * 24;
  } else if (item.animation === "pulse") {
    scale = 1 + Math.sin((frame / fps) * Math.PI * 4) * 0.08;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: item.x - size / 2,
        top: item.y - size / 2,
        width: size + 36,
        height: size + 36,
        borderRadius: 999,
        backgroundColor: "rgba(15, 23, 42, 0.85)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${translateY}px) scale(${scale})`,
        boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
      }}
    >
      <SvgGlyph name={item.iconName} size={size * 0.65} />
    </div>
  );
};

