import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  OffthreadBuffer,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SubtitleItem, TalkingHeadProps } from "./types";

export const TalkingHeadComposition: React.FC<TalkingHeadProps> = ({
  videoSrc,
  fps = 30,
  speakerSegments = [],
  brolls = [],
  icons = [],
  subtitles = [],
}) => {
  const frame = useCurrentFrame();
  const { fps: configFps } = useVideoConfig();
  const effectiveFps = configFps || fps || 30;
  const currentSec = frame / effectiveFps;

  const [externalSubtitles, setExternalSubtitles] = useState<SubtitleItem[]>([]);
  const [renderHandle] = useState(() =>
    delayRender("Load subtitles.json for TalkingHeadComposition")
  );

  useEffect(() => {
    let active = true;

    fetch(staticFile("subtitles.json"))
      .then((res) => {
        if (!res.ok) return [];
        return res.json();
      })
      .then((data) => {
        if (active && Array.isArray(data)) {
          setExternalSubtitles(data);
        }
        continueRender(renderHandle);
      })
      .catch(() => {
        if (active) {
          setExternalSubtitles([]);
        }
        continueRender(renderHandle);
      });

    return () => {
      active = false;
    };
  }, [renderHandle]);

  const safeExternal = Array.isArray(externalSubtitles) ? externalSubtitles : [];
  const safePropsSubtitles = Array.isArray(subtitles) ? subtitles : [];
  const activeSubtitles =
    safeExternal.length > 0 ? safeExternal : safePropsSubtitles;

  const safeSegments = Array.isArray(speakerSegments) ? speakerSegments : [];
  const activeSegment =
    safeSegments.find(
      (seg) =>
        seg &&
        typeof seg.startSec === "number" &&
        typeof seg.endSec === "number" &&
        currentSec >= seg.startSec &&
        currentSec <= seg.endSec
    ) || null;

  const scale = typeof activeSegment?.scale === "number" ? activeSegment.scale : 1;
  const translateX =
    typeof activeSegment?.translateX === "number" ? activeSegment.translateX : 0;
  const translateY =
    typeof activeSegment?.translateY === "number" ? activeSegment.translateY : 0;

  const safeBrolls = Array.isArray(brolls) ? brolls : [];
  const activeBrolls = safeBrolls.filter(
    (item) =>
      item &&
      typeof item.startSec === "number" &&
      typeof item.endSec === "number" &&
      currentSec >= item.startSec &&
      currentSec <= item.endSec
  );

  const safeIcons = Array.isArray(icons) ? icons : [];
  const activeIcons = safeIcons.filter(
    (item) =>
      item &&
      typeof item.startSec === "number" &&
      typeof item.endSec === "number" &&
      currentSec >= item.startSec &&
      currentSec <= item.endSec
  );

  const activeSubtitle =
    activeSubtitles.find(
      (sub) =>
        sub &&
        typeof sub.startSec === "number" &&
        typeof sub.endSec === "number" &&
        currentSec >= sub.startSec &&
        currentSec <= sub.endSec
    ) || null;

  const resolvedVideoSrc =
    typeof videoSrc === "string" &&
    (videoSrc.startsWith("http://") || videoSrc.startsWith("https://"))
      ? videoSrc
      : staticFile(videoSrc || "video1.mp4");

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translate3d(${translateX}px, ${translateY}px, 0)`,
          transformOrigin: "center center",
        }}
      >
        <OffthreadBuffer
          src={resolvedVideoSrc}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      {activeBrolls.map((broll, idx) => {
        const opacity = interpolate(
          currentSec,
          [
            broll.startSec,
            Math.max(broll.startSec + 0.05, Math.min(broll.endSec, broll.startSec + 0.25)),
          ],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        return (
          <div
            key={broll.id || `broll-${idx}`}
            style={{
              position: "absolute",
              top: 160,
              left: 64,
              right: 64,
              padding: "24px 28px",
              borderRadius: 20,
              backgroundColor: "rgba(15, 23, 42, 0.88)",
              borderLeft: `8px solid ${broll.accentColor || "#38BDF8"}`,
              color: "#FFFFFF",
              opacity,
            }}
          >
            {broll.title != null && (
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 1.2,
                  color: broll.accentColor || "#38BDF8",
                  marginBottom: 6,
                }}
              >
                {String(broll.title)}
              </div>
            )}
            {broll.statValue != null && (
              <div
                style={{
                  fontSize: 44,
                  fontWeight: 800,
                  lineHeight: 1.1,
                  marginBottom: 8,
                }}
              >
                {String(broll.statValue)}
              </div>
            )}
            {broll.caption != null && (
              <div style={{ fontSize: 26, color: "#E2E8F0" }}>
                {String(broll.caption)}
              </div>
            )}
          </div>
        );
      })}

      {activeIcons.map((icon, idx) => {
        const popScale = interpolate(
          currentSec,
          [
            icon.startSec,
            Math.max(icon.startSec + 0.05, Math.min(icon.endSec, icon.startSec + 0.2)),
          ],
          [0.5, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        const iconText = icon.label ?? icon.iconName ?? "";

        return (
          <div
            key={icon.id || `icon-${idx}`}
            style={{
              position: "absolute",
              left: typeof icon.x === "number" ? icon.x : 540,
              top: typeof icon.y === "number" ? icon.y : 260,
              transform: `translate(-50%, -50%) scale(${popScale})`,
              padding: "12px 22px",
              borderRadius: 999,
              backgroundColor: "rgba(255, 255, 255, 0.92)",
              color: "#0F172A",
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            {String(iconText)}
          </div>
        );
      })}

      {activeSubtitle && activeSubtitle.text != null && (
        <div
          style={{
            position: "absolute",
            bottom: 220,
            left: 60,
            right: 60,
            textAlign: "center",
            padding: "16px 24px",
            borderRadius: 16,
            backgroundColor: "rgba(0, 0, 0, 0.72)",
          }}
        >
          <span
            style={{
              fontSize: 42,
              fontWeight: 800,
              lineHeight: 1.25,
              color: "#FFFFFF",
            }}
          >
            {String(activeSubtitle.text)}
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};
