# AniWatchTV Utility

A small Chromium extension for AniWatchTV that lets users configure playback behavior on supported pages.

## Features

- Disable captions automatically
- Auto-skip intros
- Auto-skip outros
- Autoplay next episode after video ends

## Installation

1. Open Edge or Chrome.
2. Go to `chrome://extensions` or `edge://extensions`.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select this repository folder.

## Usage

1. Open `https://aniwatchtv.com.ro` and start playback.
2. Click the extension icon to open the popup.
3. Toggle the settings you want.

## Supported domains

- `*.aniwatchtv.com.ro`
- `*.as-cdn21.top`

## Files

- `manifest.json` - Extension manifest and required permissions.
- `background.js` - Service worker handling runtime logic and injection.
- `content.js` - Content script for the video iframe and autoplay behavior.
- `popup.html` / `popup.js` - Configuration UI.

## Contributing

Contributions are welcome. Open an issue or submit a pull request for improvements and bug fixes.

## License

This project is licensed under the MIT License. See `LICENSE` for details.
