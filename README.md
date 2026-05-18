# GhostDeck

A retro hardware-style media control surface for macOS. Control your system volume and playback from any phone or device on your local network — no app install required.

![GhostDeck Control Surface](https://img.shields.io/badge/platform-macOS-lightgrey) ![Node](https://img.shields.io/badge/node-%3E%3D14-green)

---

## Features

- **Fader-style volume control** — channel strip fader with live VU meter
- **Mute toggle** with LED indicator
- **Transport controls** — Play/Pause, Previous, Next track
- **Quick-set presets** — one-tap volume levels
- **Live server status** LEDs — know instantly if the connection is alive
- Works with **Spotify, Apple Music, YouTube** — anything that responds to macOS media keys

---

## Requirements

- macOS (uses `osascript` for system control)
- [Node.js](https://nodejs.org/) v14 or higher
- Both your Mac and phone on the **same Wi-Fi network**

---

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/ghostdeck.git
cd ghostdeck
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
npm start
```

You should see:

```
GhostDeck running → http://localhost:3000
On your network  → http://<your-mac-ip>:3000
```

### 4. Find your Mac's local IP address

Open **System Settings → Wi-Fi → Details** (next to your network name) and look for the IP Address field. It will look something like `192.168.1.42`.

### 5. Open on your phone

On your phone's browser, go to:

```
http://192.168.1.42:3000
```

Replace `192.168.1.42` with your Mac's actual IP. Bookmark it for easy access.

---

## Permissions

The first time you run GhostDeck, macOS may ask for **Accessibility permissions** for Terminal (or whichever app runs Node). This is required for the media key controls (play/pause/skip) to work.

To grant access:
1. Go to **System Settings → Privacy & Security → Accessibility**
2. Add **Terminal** (or your terminal app) to the list
3. Restart the server

Volume control works without this permission. Only transport controls (play/pause/skip) require it.

---

## Project Structure

```
ghostdeck/
├── public/
│   └── index.html    # The control surface UI
├── server.js         # Express server + osascript bridge
├── package.json
└── README.md
```

---

## API

The server exposes two endpoints:

### `POST /volume`
Set system output volume.

```json
{ "volume": 75 }
```

### `POST /media`
Send a media action.

```json
{ "action": "play" }
```

Available actions: `play`, `pause`, `next`, `prev`, `mute`, `unmute`

### `GET /status`
Health check — returns `{ "running": true }`.

---

## Customising Presets

Open `public/index.html` and find the presets section. Each button has a `data-vol` attribute you can change to any value 0–100:

```html
<button class="preset-btn" data-vol="40">40%</button>
```

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Page won't load on phone | Check both devices are on the same Wi-Fi. Confirm the IP address in System Settings. |
| Volume changes but play/pause doesn't work | Grant Accessibility permissions to Terminal (see above). |
| Server error LED lights up | Restart the server with `npm start`. |
| Port 3000 already in use | Change `const PORT = 3000` in `server.js` to another port e.g. `3001`. |

---

## License

MIT — do whatever you like with it.
