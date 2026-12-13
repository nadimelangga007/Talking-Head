import React from "react";
import {
  AbsoluteFill,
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

  const activeSeg = speakerSegments.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec
  );

  const scale = activeSeg?.scale ?? 1.15;
  const tx = activeSeg?.translateX ?? 0;
  const ty = activeSeg?.translateY ?? 0;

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

