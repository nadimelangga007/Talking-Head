export type IconAnimationType = "pop" | "slideUp" | "bounce" | "pulse";

export interface SubtitleItem {
  id: string;
  startSec: number;
  endSec: number;
  text: string;
  highlightWord?: string;
}

export interface BrollItem {
  id: string;
  startSec: number;
  endSec: number;
  kind: "video" | "image" | "statCard";
  src?: string; // nama file di public/, misal "broll-1.mp4"
  title?: string;
  statValue?: string;
  caption?: string;
  fullScreen?: boolean;
}

export interface IconOverlayItem {
  id: string;
  startSec: number;
  endSec: number;
  iconName: "bolt" | "chart" | "check" | "spark";
  animation: IconAnimationType;
  x: number; // px (0 - 1080)
  y: number; // px (0 - 1920)
  size?: number;
}

export interface SpeakerSegment {
  startSec: number;
  endSec: number;
  scale?: number;
  translateX?: number;
  translateY?: number;
}

export interface TalkingHeadProps {
  videoSrc: string;
  fps: number;
  speakerSegments?: SpeakerSegment[];
  brolls: BrollItem[];
  icons: IconOverlayItem[];
  subtitles: SubtitleItem[];
}

