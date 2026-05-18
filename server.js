const express = require('express');
const { exec } = require('child_process');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.send('GhostDeck server running');
});

// ── Volume ────────────────────────────────────────────
app.post('/volume', (req, res) => {
  const volume = parseInt(req.body.volume);

  if (isNaN(volume) || volume < 0 || volume > 100) {
    return res.status(400).json({ success: false, error: 'Volume must be 0–100' });
  }

  exec(`osascript -e "set volume output volume ${volume}"`, (err) => {
    if (err) {
      console.error('[volume] osascript error:', err.message);
      return res.status(500).json({ success: false, error: err.message });
    }
    console.log(`[volume] → ${volume}`);
    res.json({ success: true, volume });
  });
});

// ── Media Controls ────────────────────────────────────
const MEDIA_COMMANDS = {
  play:   `osascript -e 'tell application "System Events" to key code 100 using {}'`,   // F8 play/pause
  pause:  `osascript -e 'tell application "System Events" to key code 100 using {}'`,   // F8 play/pause (same key)
  next:   `osascript -e 'tell application "System Events" to key code 101 using {}'`,   // F9 next track
  prev:   `osascript -e 'tell application "System Events" to key code 98  using {}'`,   // F7 previous track
  mute:   `osascript -e 'set volume output muted true'`,
  unmute: `osascript -e 'set volume output muted false'`,
};

app.post('/media', (req, res) => {
  const { action } = req.body;

  if (!MEDIA_COMMANDS[action]) {
    return res.status(400).json({ success: false, error: `Unknown action: ${action}` });
  }

  exec(MEDIA_COMMANDS[action], (err) => {
    if (err) {
      console.error(`[media:${action}] osascript error:`, err.message);
      return res.status(500).json({ success: false, error: err.message });
    }
    console.log(`[media] → ${action}`);
    res.json({ success: true, action });
  });
});

// ── Status ────────────────────────────────────────────
app.get('/status', (req, res) => {
  res.json({ running: true, port: PORT });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`GhostDeck running → http://localhost:${PORT}`);
  console.log(`On your network  → http://<your-mac-ip>:${PORT}`);
});
