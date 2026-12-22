#!/usr/bin/env bash
# Phone cuts of the product recordings: public/videos/<slug>.mp4 -> <slug>-phone.{webm,mp4}.
#
# A desktop page squeezed into a phone is unreadable, so each cut keeps 960 of
# the 1280 columns, at about a third of the download. Which columns has to match
# `demoFocus` in lib/demo-video.ts, or the poster will jump when playback starts.
#
# Run from the repo root after scripts/record-demos.mjs. Needs ffmpeg.
set -euo pipefail

cut() {
  local slug=$1 x=$2 in="public/videos/$1.mp4" out="public/videos/$1-phone"
  local vf="crop=960:800:${x}:0,scale=720:600:flags=lanczos,fps=24"
  ffmpeg -v error -y -i "$in" -an -vf "$vf" -c:v libvpx-vp9 -crf 40 -b:v 0 -row-mt 1 -cpu-used 3 "$out.webm"
  ffmpeg -v error -y -i "$in" -an -vf "$vf" -c:v libx264 -crf 29 -preset slow -pix_fmt yuv420p -movflags +faststart "$out.mp4"
}

for slug in onramp engineeros archmind-ai lattice sentinel-cli; do cut "$slug" 0 & done
wait
for slug in estate360 learnai offerguard-ai smartflow-ai; do cut "$slug" 160 & done
wait
