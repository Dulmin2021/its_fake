# Fake OS Update Screen

Fake OS Update Screen is a browser extension that launches a fullscreen fake operating system update experience. It includes three themed screens that simulate Windows, Linux, and macOS updates, with animated progress and system-style messages.

## Overview

The extension is designed as a harmless prank or demo tool. From the popup, you choose an OS theme and the extension opens a new tab that displays the corresponding fake update screen.

## Features

- Windows update screen with a progress percentage and restart-style messages
- Linux update screen with terminal-style package output and a progress bar
- macOS update screen with Apple-style progress messaging
- Fullscreen button for a more convincing presentation
- Lightweight Chrome Extension Manifest V3 setup

## Installation

### Install in Chrome, Edge, or another Chromium browser

1. Download or clone this folder to your computer.
2. Open your browser and go to the extensions page.
3. Enable Developer mode.
4. Click Load unpacked.
5. Select the project folder: `fake-update-extension`.
6. Pin the extension if you want quick access from the toolbar.

### Reload after making changes

If you edit any files, return to the extensions page and reload the extension so the new code is picked up.

## How to Use

1. Click the extension icon in the browser toolbar.
2. Choose one of the available themes:
	- Windows 10
	- Linux
	- macOS
3. A new tab opens with the selected fake update screen.
4. Use the fullscreen button on the update page to hide browser UI.

## How It Works

- `popup.html` provides the launcher UI.
- `popup.js` sends a message when you choose an OS theme.
- `background.js` receives that message and opens `update.html` with the selected theme in the query string.
- `update.js` reads the selected theme and drives the fake progress animation.

## File Guide

- `manifest.json` defines the extension metadata, popup, icons, and permissions.
- `background.js` opens the update tab.
- `popup.html` is the small launcher menu.
- `popup.js` connects the popup buttons to the background script.
- `update.html` contains the fullscreen fake update layouts.
- `update.js` handles progress animation and screen-specific behavior.

## Customization

You can adjust the extension by editing these parts of the code:

- Change the text shown on each update screen in `update.html`.
- Adjust progress timing and messages in `update.js`.
- Update colors, fonts, and spacing in the inline styles inside `popup.html` and `update.html`.
- Update the extension name and description in `manifest.json`.

## Troubleshooting

### The extension does not open a tab

- Make sure the extension is loaded as an unpacked extension.
- Check that Developer mode is enabled.
- Reload the extension after any code change.

### Fullscreen does not start automatically

- Browsers often require a user gesture before fullscreen can open.
- Click the fullscreen button on the update page if automatic fullscreen is blocked.

### Images or icons do not appear

- Confirm that the icon files referenced by the extension exist in the project folder.
- Reload the extension after adding or replacing assets.

## Browser Support

This project is intended for Chromium-based browsers such as Google Chrome and Microsoft Edge.

## Safety Note

This extension is meant for jokes, demonstrations, or testing visual effects only. Do not use it to mislead, harass, or frighten people.
