import React from "react";
import { Composition } from "remotion";
import { TalkingHeadComposition } from "./TalkingHeadComposition";
import { TalkingHeadProps } from "./types";

const initialProps: TalkingHeadProps = {
  videoSrc: "video1.mp4",
  fps: 30,
  speakerSegments: [
    { startSec: 0, endSec: 9.5, scale: 1.06, translateX: 0, translateY: 0 },
    { startSec: 9.5, endSec: 14, scale: 1.08, translateX: 0, translateY: 0 },
    { startSec: 14, endSec: 20, scale: 1.12, translateX: -50, translateY: 0 },
    { startSec: 20, endSec: 25, scale: 1.14, translateX: -40, translateY: 0 },
    { startSec: 25, endSec: 29.67, scale: 1.04, translateX: 0, translateY: 0 },
  ],
  brolls: [
    {
      id: "broll-1",
      startSec: 15.5,
      endSec: 18.5,
      kind: "statCard",
      title: "SYUKUR & GERAK",
      statValue: "OLAHRAGA",
      caption: "Badan sehat bugar dijaga dengan olahraga",
    },
    {
      id: "broll-2",
      startSec: 26.5,
      endSec: 29.5,
      kind: "statCard",
      title: "ALASAN #1",
      statValue: "STOP ROKOK",
      caption: "Alasan pertama berhenti merokok",
    },
  ],
  icons: [
    {
      id: "icon-1",
      startSec: 0.4,
      endSec: 3.5,
      iconName: "spark",
      animation: "pop",
      x: 830,
      y: 240,
      size: 130,
    },
    {
      id: "icon-2",
      startSec: 7.6,
      endSec: 9.5,
      iconName: "check",
      animation: "bounce",
      x: 150,
      y: 260,
      size: 130,
    },
    {
      id: "icon-3",
      startSec: 18.5,
      endSec: 20,
      iconName: "bolt",
      animation: "pop",
      x: 830,
      y: 260,
      size: 130,
    },
    {
      id: "icon-4",
      startSec: 21.3,
      endSec: 25,
      iconName: "chart",
      animation: "slideUp",
      x: 150,
      y: 260,
      size: 130,
    },
    {
      id: "icon-5",
      startSec: 27,
      endSec: 29,
      iconName: "spark",
      animation: "pulse",
      x: 830,
      y: 240,
      size: 130,
    },
  ],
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
