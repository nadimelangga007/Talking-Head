import React from "react";
import { Composition } from "remotion";
import { TalkingHeadComposition } from "./TalkingHeadComposition";
import { TalkingHeadProps } from "./types";

const initialProps: TalkingHeadProps = {
  videoSrc: "video.mp4",
  fps: 30,
  speakerSegments: [
    { startSec: 0, endSec: 33, scale: 1.15, translateX: 0, translateY: 0 },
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
        durationInFrames={990} // 33 detik * 30 fps
        fps={30}
        width={1080}
        height={1920}
        defaultProps={initialProps}
      />
    </>
  );
};
