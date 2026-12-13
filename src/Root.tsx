import React from "react";
import { Composition } from "remotion";
import { TalkingHeadComposition } from "./TalkingHeadComposition";
import { TalkingHeadProps } from "./types";

const initialProps: TalkingHeadProps = {
  videoSrc: "raw-talking-head.mp4",
  fps: 30,
  speakerSegments: [
    { startSec: 0, endSec: 20, scale: 1.15, translateX: 0, translateY: 0 },
  ],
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
        durationInFrames={600} // sesuaikan: durasi video (detik) x 30
        fps={30}
        width={1080}
        height={1920}
        defaultProps={initialProps}
      />
    </>
  );
};

