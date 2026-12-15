import React from "react";
import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TalkingHeadProps } from "./types";
import { BrollLayer } from "./components/BrollLayer";
import { AnimatedIcon } from "./components/AnimatedIcon";
import { Subtitle } from "./components/Subtitle";

export const TalkingHeadComposition: React.FC<TalkingHeadProps> = ({
  videoSrc,
  speakerSegments = [],
  brolls,
  icons,
  subtitles,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeIndex = speakerSegments.findIndex(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec
  );

  const activeSeg =
    activeIndex >= 0
      ? speakerSegments[activeIndex]
      : speakerSegments[speakerSegments.length - 1];

  const prevSeg = activeIndex > 0 ? speakerSegments[activeIndex - 1] : activeSeg;

  const targetScale = activeSeg?.scale ?? 1.12;
  const targetTx = activeSeg?.translateX ?? 0;
  const targetTy = activeSeg?.translateY ?? 0;

  const prevScale = prevSeg?.scale ?? targetScale;
  const prevTx = prevSeg?.translateX ?? targetTx;
  const prevTy = prevSeg?.translateY ?? targetTy;

  const segStartFrame = activeSeg ? Math.round(activeSeg.startSec * fps) : 0;
  const blendFrames = 8;

  const scale = interpolate(
    frame,
    [segStartFrame, segStartFrame + blendFrames],
    [prevScale, targetScale],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tx = interpolate(
    frame,
    [segStartFrame, segStartFrame + blendFrames],
    [prevTx, targetTx],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const ty = interpolate(
    frame,
    [segStartFrame, segStartFrame + blendFrames],
    [prevTy, targetTy],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translate(${tx}px, ${ty}px)`,
          transformOrigin: "center center",
        }}
      >
        <OffthreadVideo
          src={staticFile(videoSrc)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      <BrollLayer items={brolls} />
      <AnimatedIcon items={icons} />
      <Subtitle items={subtitles} />
    </AbsoluteFill>
  );
};
