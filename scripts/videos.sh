#!/bin/sh
# 1200 px copies of every video for grid tiles and phones: public/vid/w/<name>-1200.mp4
# Run after adding a video: npm run videos
cd "$(dirname "$0")/../public/vid" || exit 1
for f in *.mp4; do
  out="w/${f%.mp4}-1200.mp4"
  [ -f "$out" ] && [ "$out" -nt "$f" ] && continue
  ffmpeg -loglevel error -y -i "$f" -vf "scale=1200:-2,format=yuv420p" -c:v libx264 -crf 27 -preset slow -movflags +faststart -an "$out" && echo "made $out"
done
