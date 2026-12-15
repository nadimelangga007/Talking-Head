import React from "react";
import {
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BrollItem } from "../types";

export const BrollLayer: React.FC<{ items: BrollItem[] }> = ({ items }) => {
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
            {item.kind === "video" && item.src && (
              <OffthreadVideo
                src={staticFile(item.src)}
                muted
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            )}

            {item.kind === "image" && item.src && (
              <Img
                src={staticFile(item.src)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            )}

            {item.kind === "statCard" && (
              <StatCardScene item={item} durationInFrames={duration} />
            )}
          </Sequence>
        );
      })}
    </>
  );
};

const StatCardScene: React.FC<{
  item: BrollItem;
  durationInFrames: number;
}> = ({ item, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = item.accentColor ?? "#38BDF8";

  const bgScale = interpolate(frame, [0, durationInFrames], [1.08, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 6), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const statSpring = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 11, stiffness: 160 },
  });

  const captionSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  const barWidth = interpolate(
    spring({ frame: Math.max(0, frame - 7), fps }),
    [0, 1],
    [0, 260]
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: fadeOut,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: 64,
        fontFamily: "sans-serif",
        textAlign: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${bgScale})`,
          background:
            "radial-gradient(circle at 50% 35%, #1E293B 0%, #090D16 75%)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: "56px 48px",
          borderRadius: 32,
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: `2px solid ${accent}55`,
          boxShadow: `0 24px 70px rgba(0, 0, 0, 0.65), 0 0 40px ${accent}22`,
          maxWidth: 920,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {item.title && (
          <div
            style={{
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: accent,
              backgroundColor: `${accent}1A`,
              padding: "10px 24px",
              borderRadius: 999,
              marginBottom: 24,
              opacity: badgeSpring,
              transform: `translateY(${interpolate(badgeSpring, [0, 1], [18, 0])}px)`,
            }}
          >
            {item.title}
          </div>
        )}

        {item.statValue && (
          <div
            style={{
              fontSize: 104,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 1.05,
              letterSpacing: -1,
              textShadow: `0 6px 28px ${accent}66`,
              transform: `scale(${interpolate(statSpring, [0, 1], [0.65, 1])})`,
              opacity: statSpring,
            }}
          >
            {item.statValue}
          </div>
        )}

        <div
          style={{
            height: 6,
            width: barWidth,
            borderRadius: 999,
            backgroundColor: accent,
            margin: "28px 0 24px",
          }}
        />

        {item.caption && (
          <div
            style={{
              fontSize: 38,
              fontWeight: 600,
              color: "#E2E8F0",
              lineHeight: 1.3,
              maxWidth: 800,
              opacity: captionSpring,
              transform: `translateY(${interpolate(captionSpring, [0, 1], [20, 0])}px)`,
            }}
          >
            {item.caption}
          </div>
        )}
      </div>
    </div>
  );
};
