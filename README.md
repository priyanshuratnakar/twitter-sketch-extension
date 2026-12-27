# sketch mode

**makes your x timeline look hand-drawn.** paper background, handwriting, and every post is a slightly crooked index card.

![x before and after sketch mode](docs/before-after.jpg)

## install

1. [download this repo](https://github.com/priyanshuratnakar/twitter-sketch-extension/archive/refs/heads/main.zip) and unzip it
2. open `chrome://extensions` and turn on **Developer mode** (top right)
3. click **Load unpacked** and pick the unzipped folder
4. open [x.com](https://x.com)

click the extension icon to switch it on or off. works whether x is in light or dark mode.

## how it works

x paints itself from theme variables, so sketch mode mostly swaps those: paper for black, ink for white, [Caveat](https://github.com/googlefonts/caveat) for Chirp. the rest is borders, shadows and a quarter of a degree of rotation.

no tracking, no network requests. the only permission is storage, to remember if it's on.

## if it breaks

x redesigns itself often. [open an issue](https://github.com/priyanshuratnakar/twitter-sketch-extension/issues) with a screenshot. all the styles live in `content.css`.

<sub>Caveat is licensed under the [SIL Open Font License](fonts/OFL.txt). not affiliated with X.</sub>
