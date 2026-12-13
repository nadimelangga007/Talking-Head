import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SubtitleItem } from "../types";

export const Subtitle: React.FC<{ items: SubtitleItem[] }> = ({ items }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const active = items.find(
    (item) => currentSec >= item.startSec && currentSec <= item.endSec
  );

  if (!active) return null;

  const startFrame = Math.round(active.startSec * fps);
  const opacity = interpolate(frame - startFrame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame - startFrame, [0, 6], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const words = active.text.split(" ");

  return (
    <div
      style={{
        position: "absolute",
        bottom: 260,
        left: 60,
        right: 60,
        display: "flex",
        justifyContent: "center",
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(10, 12, 18, 0.72)",
          padding: "18px 28px",
          borderRadius: 18,
          maxWidth: 960,
          textAlign: "center",
          lineHeight: 1.25,
          fontSize: 46,
          fontWeight: 800,
          fontFamily: "sans-serif",
          color: "#FFFFFF",
        }}
      >
        {words.map((word, idx) => {
          const clean = word.replace(/[.,!?]/g, "").toLowerCase();
          const isHighlighted =
            active.highlightWord &&
            clean === active.highlightWord.toLowerCase();

          return (
            <span
              key={`${active.id}-${idx}`}
              style={{
                color: isHighlighted ? "#FACC15" : "#FFFFFF",
                marginRight: idx < words.length - 1 ? 12 : 0,
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};

