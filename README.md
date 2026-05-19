# Haptic Vest Dashboard

A production-ready Vue 3 dashboard for controlling a Skinetic haptic vest.

## Features

- **5 Intensity Sliders** — Global, Upper Front, Lower Front, Upper Back, Lower Back
- **Interactive Vest SVG** — Click individual actuators on Front & Back views
- **PQ Toggle** — Switch between Standard and High Fidelity processing modes
- **🔥 Fire Button** — Trigger haptic playback with visual flash feedback
- **Live Activity Log** — Timestamped event stream
- **Device Info Panel** — Real-time actuator counts and firmware info

## Tech Stack

- [Vue 3](https://vuejs.org/) with Composition API (`<script setup>`)
- [Vite](https://vitejs.dev/) for fast dev server and builds
- Scoped CSS with CSS custom properties (no CSS framework)

## Project Structure

```
src/
├── assets/
│   └── main.css              # Global CSS variables & base styles
├── components/
│   ├── TopBar.vue            # Header with tabs and device status
│   ├── IntensitySlider.vue   # Reusable range slider
│   ├── PQToggle.vue          # Processing Quality toggle switch
│   ├── FireButton.vue        # Trigger button with flash animation
│   ├── VestSvg.vue           # SVG vest with clickable actuators
│   ├── ActivityLog.vue       # Scrollable event log
│   └── BottomBar.vue         # Status bar with playback controls
├── composables/
│   ├── useActuators.js       # Actuator state & toggle logic
│   └── useActivityLog.js     # Event log helper
├── App.vue                   # Root component — wires everything together
└── main.js                   # App entry point
```

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Install & Run

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/haptic-vest-dashboard.git
cd haptic-vest-dashboard

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder — ready to deploy to any static host (Netlify, Vercel, GitHub Pages, etc.).

## License

MIT
