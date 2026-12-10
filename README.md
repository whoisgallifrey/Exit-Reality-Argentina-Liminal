# Exit Reality: Argentina Liminal

An interactive web experience combining a **2D glitching pixel-door landing page** with a **3D liminal space Backrooms art gallery** showcasing 37 nostalgic & liminal Argentine images, ambient trip-hop audio, and a central portal frame.

## Features

1. **2D Landing Page (`index.html` / `style.css`)**
   - Minimal white void centered on a 2D pixel-art door with stepped neon **green**, **purple**, and **blue** glitch animations.
   - Animated **`EXIT REALITY`** pixel sign and surrounding glitching sigils in neon **green**, **red**, and **purple**.
   - Clicking the door triggers an opening animation that transitions into the 3D gallery and starts the ambient soundtrack.

2. **3D Liminal Backrooms Gallery (`script.js`)**
   - Built with **Three.js**, featuring procedural mono-yellow Backrooms wallpaper, damp carpet, acoustic ceiling tiles, fluorescent lighting, and wall collisions.
   - **37 wall frames** automatically sized to preserve the exact aspect ratio of each image in the archive, with click-to-inspect lightbox viewing.
   - **Central Main Frame** in the middle of the room containing an interactive **`ENTER MIRO BOARD ->`** button.
   - **Ambient Music Controls** (`Music/09_ambient_minimal_british_trip_hop_Tmp1-00_Tk250_Tp0-90_Cfg7-9.wav`) with an on-screen **ON / OFF** toggle and volume slider.

## Controls

- `W A S D` or `Arrow Keys` — Move around the gallery
- `Click + Drag` or `FPS Look (Lock Mouse)` — Look around
- `Click` any frame — Inspect artwork in full resolution
- `Click` the button inside the central Main Frame (or press `E` near it) — Open the Miro board

## Running Locally

Because WebGL texture loading requires an HTTP origin in most browsers, serve the folder with any static server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.
