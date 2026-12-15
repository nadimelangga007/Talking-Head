import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  OffthreadBuffer,
  continueRender,
  delayRender,
  staticFile,
} from "remotion";
import { TalkingHeadProps } from "./types";

export const TalkingHeadComposition: React.FC<TalkingHeadProps> = ({
  videoSrc,
}) => {
  const [renderHandle] = useState(() =>
    delayRender("Prepare TalkingHeadComposition")
  );

  useEffect(() => {
    continueRender(renderHandle);
  }, [renderHandle]);

  const resolvedVideoSrc =
    typeof videoSrc === "string" &&
    (videoSrc.startsWith("http://") || videoSrc.startsWith("https://"))
      ? videoSrc
      : staticFile(videoSrc || "video1.mp4");

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
      <OffthreadBuffer
        src={resolvedVideoSrc}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </AbsoluteFill>
  );
};
