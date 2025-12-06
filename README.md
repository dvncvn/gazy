# Gazy - Shoegaze Generative Visuals Editor

A web application for creating and performing generative visuals for shoegaze and noisy guitar music. Build dreamy, hazy, drifting visuals with real-time parameter control and keyboard shortcuts for live performance.

## Features

- **Real-time Generative Canvas**: Powered by p5.js (with Three.js support planned)
- **Interactive Control Panel**: Adjust noise, grain, gradients, pixelation, colors, and motion in real-time
- **Keyboard Shortcuts**: Full keyboard control for live performance
- **Preset System**: Save and recall visual configurations
- **Multiple Scenes**: Switch between different visual styles
- **Presentation Mode**: Hide UI for clean, distraction-free visuals

## Tech Stack

- **React** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **p5.js** (2D canvas rendering)
- **Three.js** (planned for 3D scenes)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/dvncvn/gazy.git
cd gazy

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173` (or the port Vite assigns).

### Build for Production

```bash
npm run build
```

## Keyboard Shortcuts

- `H` - Toggle UI visibility
- `Space` - Pause/resume animation
- `1`, `2`, `3` - Switch between scenes
- `[` / `]` - Cycle through presets
- `R` - Randomize current scene parameters
- `G` - Toggle grain on/off
- `P` - Toggle pixelation on/off
- `F` - Toggle fullscreen

## Project Structure

```
src/
  components/     # React components (TopBar, ControlPanel, CanvasShell)
  scenes/         # Visual scene implementations (p5.js, Three.js)
  state/          # TypeScript types and state management
  utils/          # Utilities (presets, color palettes, keyboard shortcuts)
```

## Development Status

🚧 **In Development** - This project is currently being built. See `plan.md` for implementation roadmap.

## License

MIT

