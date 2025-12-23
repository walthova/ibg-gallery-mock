#!/bin/bash

# Create placeholder SVG images for all relics

RELICS_DIR="public/images/relics"

# Ensure directory exists
mkdir -p "$RELICS_DIR"

# Array of relics and their colors
declare -A relic_colors=(
  ["geometry-of-motion"]="#78716c #a8a29e #d6d3d1"
  ["ocean-archive"]="#94a3b8 #cbd5e1 #e2e8f0"
  ["stone-and-shadow"]="#57534e #78716c #a8a29e"
  ["gold-hour-archive"]="#d4a574 #e7c896 #f5e6d3"
  ["unity-vest"]="#7c3aed #a78bfa #c4b5fd"
  ["threshold-study-002"]="#d6d3d1 #e7e5e4 #f5f5f4"
  ["relic-of-velocity"]="#dc2626 #ef4444 #f87171"
)

# Generate images for each relic
for relic in "${!relic_colors[@]}"; do
  colors=(${relic_colors[$relic]})

  # Image 1 - Triangle
  cat > "$RELICS_DIR/${relic}-1.jpg" << EOF
<svg width="1200" height="1600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${relic}-grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${colors[0]};stop-opacity:1" />
      <stop offset="50%" style="stop-color:${colors[1]};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${colors[2]};stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1600" fill="url(#${relic}-grad1)"/>
  <polygon points="600,400 800,800 400,800" fill="#000000" opacity="0.08"/>
</svg>
EOF

  # Image 2 - Circle
  cat > "$RELICS_DIR/${relic}-2.jpg" << EOF
<svg width="1200" height="1600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${relic}-grad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${colors[1]};stop-opacity:1" />
      <stop offset="50%" style="stop-color:${colors[2]};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${colors[0]};stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1600" fill="url(#${relic}-grad2)"/>
  <circle cx="600" cy="800" r="300" fill="#000000" opacity="0.08"/>
</svg>
EOF

  # Image 3 - Square
  cat > "$RELICS_DIR/${relic}-3.jpg" << EOF
<svg width="1200" height="1600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="${relic}-grad3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${colors[2]};stop-opacity:1" />
      <stop offset="50%" style="stop-color:${colors[0]};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${colors[1]};stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="1200" height="1600" fill="url(#${relic}-grad3)"/>
  <rect x="400" y="500" width="400" height="400" fill="#000000" opacity="0.08"/>
</svg>
EOF

  echo "Generated images for ${relic}"
done

echo "All placeholder images generated successfully"
