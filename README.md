<p align="center">
  <img src="assets/banner.svg" alt="AURUM – Luxury Block Stacker" width="100%">
</p>

<p align="center">
  <img alt="three.js" src="https://img.shields.io/badge/three.js-r128-d8b46a?style=for-the-badge&logo=threedotjs&logoColor=white&labelColor=07070b">
  <img alt="Mobile" src="https://img.shields.io/badge/mobile-touch%20ready-d8b46a?style=for-the-badge&labelColor=07070b">
  <img alt="Controller" src="https://img.shields.io/badge/controller-Xbox-d8b46a?style=for-the-badge&logo=xbox&logoColor=white&labelColor=07070b">
  <img alt="No build" src="https://img.shields.io/badge/build-none-d8b46a?style=for-the-badge&labelColor=07070b">
</p>

<p align="center">
  <b>A luxury 3D falling-block puzzle that runs from a single HTML file.</b><br>
  Glossy jewel blocks, bloom lighting, a reactive backdrop, and a leaderboard for every difficulty.
</p>

<p align="center">
  <a href="https://<your-username>.github.io/<your-repo>/"><b>▶ Play now</b></a>
  &nbsp;·&nbsp; <a href="#controls">Controls</a>
  &nbsp;·&nbsp; <a href="#scoring">Scoring</a>
  &nbsp;·&nbsp; <a href="#run-it-yourself">Run it yourself</a>
</p>

<!-- Add a screenshot or GIF here once you have one:
<p align="center"><img src="assets/screenshot.gif" width="720" alt="AURUM gameplay"></p>
-->

<p align="center"><img src="assets/divider.svg" width="640" alt=""></p>

## ✨ Features

- **Jewel blocks:** seven glossy gem colors (diamond, gold, amethyst, emerald, ruby, sapphire, rose copper) with real-time reflections.
- **Reactive scene:** a bloom-lit backdrop that shifts color and intensity as you clear lines.
- **Four difficulties:** Easy, Normal, Hard and Insane, each with its own gravity, lock delay, start level and score multiplier.
- **Leaderboard:** top 10 scores per difficulty with name entry, stored in your browser.
- **Plays anywhere:** keyboard, Xbox controller (with rumble), or touch on phones and tablets in portrait or landscape.
- **Modern rules:** 7-bag randomizer, hold piece, ghost piece, wall kicks, lock delay, back-to-back bonuses, combos and perfect clears.
- **Installable app:** add it to your desktop or phone home screen and play offline after the first visit.
- **No build step:** the game is one `index.html`; three.js and the font load from a CDN and are cached for offline play.

<p align="center"><img src="assets/divider.svg" width="640" alt=""></p>

## 🎮 Controls

<a id="controls"></a>

<table>
<tr><th align="left">Action</th><th align="left">⌨️ Keyboard</th><th align="left">🎮 Xbox controller</th><th align="left">📱 Touch</th></tr>
<tr><td>Move</td><td><kbd>←</kbd> <kbd>→</kbd> or <kbd>A</kbd> <kbd>D</kbd></td><td>D-pad / left stick</td><td>◀ ▶ (hold to repeat)</td></tr>
<tr><td>Soft drop</td><td><kbd>↓</kbd> or <kbd>S</kbd></td><td>D-pad down / stick down</td><td>▼</td></tr>
<tr><td>Hard drop</td><td><kbd>Space</kbd></td><td>RT, D-pad up, or stick up</td><td>DROP</td></tr>
<tr><td>Rotate right</td><td><kbd>↑</kbd> <kbd>W</kbd> <kbd>X</kbd></td><td>A / RB</td><td>↻</td></tr>
<tr><td>Rotate left</td><td><kbd>Z</kbd> or <kbd>Ctrl</kbd></td><td>B / X</td><td>↺</td></tr>
<tr><td>Hold piece</td><td><kbd>C</kbd> or <kbd>Shift</kbd></td><td>Y / LB / LT</td><td>HOLD</td></tr>
<tr><td>Pause / start</td><td><kbd>P</kbd> <kbd>Esc</kbd> <kbd>Enter</kbd></td><td>Menu / View</td><td>II, or tap the screen</td></tr>
<tr><td>Ghost on/off · Mute</td><td><kbd>G</kbd> · <kbd>M</kbd></td><td>n/a</td><td>n/a</td></tr>
<tr><td>Pick difficulty</td><td><kbd>←</kbd> <kbd>→</kbd> or <kbd>1</kbd>–<kbd>4</kbd></td><td>D-pad left / right</td><td>tap ◀ ▶ on the start screen</td></tr>
</table>

<p align="center"><img src="assets/divider.svg" width="640" alt=""></p>

## 🏆 Difficulty & Leaderboard

| Mode | Start level | Gravity | Lock delay | Score multiplier |
|:--|:--:|:--:|:--:|:--:|
| Easy | 1 | slower | 650 ms | ×0.8 |
| Normal | 1 | standard | 480 ms | ×1 |
| Hard | 5 | faster | 380 ms | ×1.5 |
| Insane | 10 | fastest | 260 ms | ×2 |

Finish in the top 10 of a difficulty and you can enter a name (up to 10 characters). Scores are kept in your browser's `localStorage`, so each device has its own board.

<a id="scoring"></a>

## 🧮 Scoring

| Clear | Base points |
|:--|:--:|
| Single | 100 |
| Double | 300 |
| Triple | 500 |
| Quad | 800 |

Base points are multiplied by your **level** and the **difficulty multiplier**. Extras:

- **Soft drop:** +1 per row. **Hard drop:** +2 per row.
- **Back-to-back quads:** ×1.5.
- **Combo:** +50 × combo count × level for each consecutive clear.
- **Perfect clear:** +2000 × level.
- **Level up:** every 10 lines, and gravity gets faster each level.

<p align="center"><img src="assets/divider.svg" width="640" alt=""></p>

## 📲 Install as an app

AURUM is a Progressive Web App, so it installs like a native app and opens in its own window.

| Device | How to install |
|:--|:--|
| Windows, macOS, Linux (Chrome, Edge) | Click **INSTALL APP** on the title screen, or the install icon in the address bar |
| Android (Chrome) | Tap **INSTALL APP** on the title screen, or menu → *Install app* |
| iPhone / iPad (Safari) | Tap *Share* → *Add to Home Screen* |

Installing needs the game served over **HTTPS** (GitHub Pages works) or from `localhost`; it won't install when opened straight from a file. After the first visit it works offline. When you update the game, bump the `V` version in `sw.js` so installed copies refresh.

<p align="center"><img src="assets/divider.svg" width="640" alt=""></p>

## 🚀 Run it yourself

<a id="run-it-yourself"></a>

Open `index.html` in a modern browser. The first load needs an internet connection for three.js and the font (the installed app caches them). Installing and offline play only work from `https://` or `localhost`.

For a local server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

**Host it free on GitHub Pages:** push this repo, then go to *Settings → Pages*, choose your branch and the `/ (root)` folder, and save. Your game will be live at `https://<your-username>.github.io/<your-repo>/`.

## 🗂 Project layout

```
.
├── index.html               # the whole game
├── manifest.webmanifest     # app name, colors, icons
├── sw.js                    # service worker (offline cache)
├── icons/                   # app icons (192, 512, maskable, Apple touch)
├── README.md
└── assets/
    ├── banner.svg    # animated header
    └── divider.svg   # animated section divider
```

## 🛠 Built with

[three.js](https://threejs.org/) r128 (WebGL, PBR materials, bloom post-processing), the Web Audio API for sound, the Gamepad API for controllers, and plain JavaScript.

## 📄 License

Add your license here (for example, an MIT `LICENSE` file).

<p align="center"><sub>Stack gold. Clear lines. Chase the top of the board.</sub></p>
