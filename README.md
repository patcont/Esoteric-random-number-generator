# 🔮 What is your lucky number today?

A tiny esoteric random number generator: ask the fortune teller and the gods pick your lucky number (0–99)
together with an omen. One of my first JavaScript projects (2022), refreshed in 2026 keeping its original look.

![Screenshot](docs/screenshot.png)

**Live demo:** https://patcont.github.io/Esoteric-random-number-generator

## Features

- The original fortune teller, torches and esoteric font from 2022
- The number appears glowing **inside the crystal ball** of the photo, which pulses while the gods decide
- Random omen with every number; uses `crypto.getRandomValues`
- The original crackling fire and ritual music, loaded the modern way: nothing downloads until the first click,
  Opus files (half the size) with MP3 fallback, streamed through the Web Audio API with smooth fades,
  paused while the tab is hidden, and the mute button remembers your choice
- Responsive layout, keyboard accessible, *reduced-motion* friendly

## Run it

No build step: open `index.html` or serve the folder (`npx serve .`).
(The page uses ES modules, so some browsers need it served over `http://` instead of `file://`.)

## 2026 refresh

Same look and sound as the 2022 version, with modern code: the number now lives inside the crystal ball, the layout
works on phones, and the audio no longer tries to autoplay with hidden `<audio>` tags (blocked by modern browsers):
it starts on the first click, weighs half as much and fades in and out. The original code is in the git history.
