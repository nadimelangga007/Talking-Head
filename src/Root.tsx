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
    { startSec: 25, endSec: 29, scale: 1.04, translateX: 0, translateY: 0 },
    { startSec: 29, endSec: 33.14, scale: 1.16, translateX: 0, translateY: 20 },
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
      startSec: 30.5,
      endSec: 33.14,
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
  subtitles: [
    { id: "s1", startSec: 0, endSec: 1.1, text: "Ketika kamu lahir", highlightWord: "lahir" },
    { id: "s2", startSec: 1.1, endSec: 2.6, text: "dan kamu sudah mendapatkan", highlightWord: "mendapatkan" },
    { id: "s3", startSec: 2.6, endSec: 3.9, text: "anugerah hidup sehat", highlightWord: "sehat" },
    { id: "s4", startSec: 3.9, endSec: 5.5, text: "tanpa ada kelainan apapun", highlightWord: "kelainan" },
    { id: "s5", startSec: 5.5, endSec: 7.4, text: "tidak ada kelainan genetik", highlightWord: "genetik" },
    { id: "s6", startSec: 7.4, endSec: 9.5, text: "kamu harusnya bersyukur", highlightWord: "bersyukur" },
    { id: "s7", startSec: 9.6, endSec: 10.7, text: "Karena di luar sana", highlightWord: "luar" },
    { id: "s8", startSec: 10.7, endSec: 12.4, text: "banyak orang yang kurang beruntung", highlightWord: "beruntung" },
    { id: "s9", startSec: 12.4, endSec: 13.6, text: "dan mendapatkan sesuatu", highlightWord: "sesuatu" },
    { id: "s10", startSec: 13.6, endSec: 14.8, text: "yang enggak kamu dapatin", highlightWord: "dapatin" },
    { id: "s11", startSec: 14.8, endSec: 16.4, text: "Dan harusnya cara untuk mensyukuri", highlightWord: "mensyukuri" },
    { id: "s12", startSec: 16.4, endSec: 17.5, text: "ketika kita punya badan", highlightWord: "badan" },
    { id: "s13", startSec: 17.5, endSec: 18.5, text: "yang sehat bugar", highlightWord: "bugar" },
    { id: "s14", startSec: 18.5, endSec: 20, text: "adalah dengan olahraga", highlightWord: "olahraga" },
    { id: "s15", startSec: 20, endSec: 21.3, text: "Karena di luar sana pun", highlightWord: "sana" },
    { id: "s16", startSec: 21.3, endSec: 22.7, text: "yang mendapatkan keterbatasan", highlightWord: "keterbatasan" },
    { id: "s17", startSec: 22.7, endSec: 23.7, text: "di dalam tubuhnya", highlightWord: "tubuhnya" },
    { id: "s18", startSec: 23.7, endSec: 25.3, text: "itu juga tetap niat hidup", highlightWord: "hidup" },
    { id: "s19", startSec: 25.3, endSec: 26.3, text: "Nah masak kita", highlightWord: "kita" },
    { id: "s20", startSec: 26.3, endSec: 27.5, text: "yang sehat dan bugar", highlightWord: "sehat" },
    { id: "s21", startSec: 27.5, endSec: 29, text: "tidak mau menjaga", highlightWord: "menjaga" },
    { id: "s22", startSec: 29, endSec: 30, text: "Nah itu yang menurutku", highlightWord: "menurutku" },
    { id: "s23", startSec: 30, endSec: 31.1, text: "adalah alasan pertama", highlightWord: "pertama" },
    { id: "s24", startSec: 31.1, endSec: 33.14, text: "kenapa aku berhenti merokok", highlightWord: "merokok" },
  ],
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
