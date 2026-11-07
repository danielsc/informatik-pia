#!/usr/bin/env bash
set -eu

if [ "$#" -lt 1 ] || [ "$#" -gt 2 ]; then
  echo "Usage: bash render-preview.sh DIAGRAM.html [OUTPUT.png|OUTPUT_DIRECTORY]" >&2
  exit 2
fi

input=$1
destination=${2:-"${input%.html}.png"}

if [ ! -f "$input" ]; then
  echo "Diagram not found: $input" >&2
  exit 1
fi

case "$destination" in
  *.png)
    output=$destination
    output_dir=$(dirname "$output")
    ;;
  *)
    output_dir=$destination
    output="$output_dir/$(basename "$input" .html).png"
    ;;
esac

mkdir -p "$output_dir"

preview="$output_dir/.$(basename "$input" .html).svg-preview.$$.html"
trap 'rm -f "$preview"' EXIT
dimensions=$(python3 - "$input" "$preview" <<'PY'
import math
import re
import sys
from pathlib import Path
from xml.etree import ElementTree

source = Path(sys.argv[1]).read_text(encoding="utf-8")
svgs = re.findall(r"<svg\b.*?</svg>", source, flags=re.S | re.I)
if len(svgs) != 1:
    raise SystemExit("Preview requires exactly one inline SVG.")
svg = ElementTree.fromstring(svgs[0])
values = [float(value) for value in svg.attrib["viewBox"].split()]
if len(values) != 4 or values[2] <= 0 or values[3] <= 0:
    raise SystemExit("Preview requires a positive SVG viewBox.")
width, height = math.ceil(values[2]), math.ceil(values[3])
head_styles = "".join(re.findall(r"<style\b[^>]*>.*?</style>", source.split("</head>")[0], re.S | re.I))
wrapper = (
    "<!doctype html><html><head><meta charset='utf-8'>"
    + head_styles
    + f"<style>html,body{{margin:0;padding:0;background:white;overflow:hidden}}"
      f"svg{{display:block;width:{width}px;height:{height}px;"
      "margin:0;border:0;border-radius:0;box-shadow:none}</style>"
    + "</head><body>" + svgs[0] + "</body></html>"
)
Path(sys.argv[2]).write_text(wrapper, encoding="utf-8")
print(width, height)
PY
)
read -r width height <<< "$dimensions"

for browser in \
  chromium \
  chromium-browser \
  google-chrome \
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"
do
  if command -v "$browser" >/dev/null 2>&1 || [ -x "$browser" ]; then
    screenshot_output="$(cd "$output_dir" && pwd)/$(basename "$output")"
    if "$browser" \
      --headless=new \
      --disable-gpu \
      --hide-scrollbars \
      --window-size="$width,$height" \
      --run-all-compositor-stages-before-draw \
      --virtual-time-budget=1000 \
      --force-device-scale-factor=1 \
      --screenshot="$screenshot_output" \
      "file://$(cd "$output_dir" && pwd)/$(basename "$preview")" \
      >/dev/null 2>&1
    then
      echo "$output"
      exit 0
    fi
  fi
done

echo "No supported Chromium renderer found. Install Chrome, Chromium, or Edge." >&2
exit 1
