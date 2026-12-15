import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const publicDir = path.resolve("public");
const outJsonPath = path.join(publicDir, "subtitles.json");
const tmpDir = path.resolve(".tmp-subs");

fs.mkdirSync(publicDir, { recursive: true });
fs.mkdirSync(tmpDir, { recursive: true });

const candidates = ["video1.mp4", "video.mp4"];
let videoFile = candidates.find((name) => fs.existsSync(path.join(publicDir, name)));

if (!videoFile) {
  const mp4s = fs
    .readdirSync(publicDir)
    .filter((f) => f.toLowerCase().endsWith(".mp4"))
    .sort();
  videoFile = mp4s[0];
}

if (!videoFile) {
  fs.writeFileSync(outJsonPath, "[]\n", "utf8");
  console.log("Tidak ada file .mp4 di public/, subtitles.json di-set ke []");
  process.exit(0);
}

const videoPath = path.join(publicDir, videoFile);
const wavPath = path.join(tmpDir, "audio.wav");

function parseTimestamp(ts) {
  // Format Whisper: HH:MM:SS,mmm atau MM:SS.mmm
  const clean = ts.trim().replace(",", ".");
  const parts = clean.split(":").map(Number);
  if (parts.length === 3) {
    return Number((parts[0] * 3600 + parts[1] * 60 + parts[2]).toFixed(2));
  }
  if (parts.length === 2) {
    return Number((parts[0] * 60 + parts[1]).toFixed(2));
  }
  return 0;
}

function pickHighlightWord(text) {
  const words = text
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 4);
  if (words.length > 0) return words[words.length - 1];
  const fallback = text.trim().split(/\s+/).filter(Boolean);
  return fallback[0] || "";
}

function parseSrt(srtText) {
  const blocks = srtText
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  const items = [];
  let idx = 1;

  for (const block of blocks) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    const timeLine = lines.find((l) => l.includes("-->"));
    if (!timeLine) continue;

    const [startRaw, endRaw] = timeLine.split("-->");
    const startSec = parseTimestamp(startRaw);
    const endSec = Math.max(startSec + 0.5, parseTimestamp(endRaw));
    const textLines = lines.slice(lines.indexOf(timeLine) + 1);
    const text = textLines.join(" ").replace(/\s+/g, " ").trim();

    if (!text) continue;

    items.push({
      id: `sub-${idx++}`,
      startSec,
      endSec,
      text,
      highlightWord: pickHighlightWord(text),
    });
  }

  return items;
}

try {
  execSync(`ffmpeg -y -i "${videoPath}" -vn -ac 1 -ar 16000 "${wavPath}"`, {
    stdio: "pipe",
  });

  execSync(
    `whisper "${wavPath}" --model base --output_format srt --output_dir "${tmpDir}"`,
    { stdio: "pipe" }
  );

  const srtPath = path.join(tmpDir, "audio.srt");
  if (fs.existsSync(srtPath)) {
    const srtContent = fs.readFileSync(srtPath, "utf8");
    const subtitles = parseSrt(srtContent);
    fs.writeFileSync(outJsonPath, JSON.stringify(subtitles, null, 2) + "\n", "utf8");
    console.log(`Berhasil generate ${subtitles.length} subtitle dari ${videoFile}`);
  } else {
    fs.writeFileSync(outJsonPath, "[]\n", "utf8");
    console.log("SRT tidak terbentuk, subtitles.json di-set ke []");
  }
} catch (err) {
  console.warn("Auto-transkripsi dilewati/gagal, fallback ke [] :", err?.message || err);
  fs.writeFileSync(outJsonPath, "[]\n", "utf8");
}

