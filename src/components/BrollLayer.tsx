
import React from "react";
import {
  Img,
  OffthreadVideo,
  Sequence,
  staticFile,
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
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(160deg, #0F172A 0%, #1E293B 100%)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: 64,
                  color: "#FFFFFF",
                  fontFamily: "sans-serif",
                  textAlign: "center",
                }}
              >
                {item.title && (
                  <div
                    style={{
                      fontSize: 34,
                      fontWeight: 700,
                      color: "#94A3B8",
                      marginBottom: 20,
                    }}
                  >
                    {item.title}
                  </div>
                )}
                {item.statValue && (
                  <div
                    style={{
                      fontSize: 112,
                      fontWeight: 900,
                      color: "#38BDF8",
                      lineHeight: 1.05,
                      marginBottom: 24,
                    }}
                  >
                    {item.statValue}
                  </div>
                )}
                {item.caption && (
                  <div
                    style={{
                      fontSize: 38,
                      fontWeight: 600,
                      color: "#E2E8F0",
                      maxWidth: 860,
                    }}
                  >
                    {item.caption}
                  </div>
                )}
              </div>
            )}
          </Sequence>
        );
      })}
    </>
  );
};
