import React from "react";
import { Composition } from "remotion";
import { TalkingHeadComposition } from "./TalkingHeadComposition";
import { TalkingHeadProps } from "./types";

const initialProps: TalkingHeadProps = {
  videoSrc: "video1.mp4",
  fps: 30,
  speakerSegments: [],
  brolls: [],
  icons: [],
  subtitles: [],
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TalkingHead"
        component={TalkingHeadComposition}
        durationInFrames={890}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={initialProps}
      />
    </>
  );
};
